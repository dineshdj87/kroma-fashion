import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/server';
import { PRODUCTS, VALID_COUPONS } from '@/data/products';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      customerName,
      customerEmail,
      customerMobile,
      shippingAddress,
      cartItems,
      couponCode,
      notes
    } = body;

    // 1. Validate customer information
    if (!customerName || !customerName.trim()) {
      return NextResponse.json({ error: 'Full customer name is required.' }, { status: 400 });
    }
    if (!customerEmail || !customerEmail.includes('@')) {
      return NextResponse.json({ error: 'A valid email address is required.' }, { status: 400 });
    }
    const cleanMobile = (customerMobile || '').replace(/\D/g, '');
    if (cleanMobile.length < 10) {
      return NextResponse.json({ error: 'A valid 10-digit Indian mobile number is required for Cash on Delivery.' }, { status: 400 });
    }

    // 2. Validate delivery address
    if (!shippingAddress || !shippingAddress.houseNumber || !shippingAddress.street || !shippingAddress.city || !shippingAddress.state) {
      return NextResponse.json({ error: 'Complete delivery address (house number, street, city, state) is required.' }, { status: 400 });
    }
    const cleanPincode = (shippingAddress.pincode || '').replace(/\D/g, '');
    if (cleanPincode.length !== 6) {
      return NextResponse.json({ error: 'A valid 6-digit Indian PIN code is required.' }, { status: 400 });
    }

    // 3. Verify cart items and product availability
    if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
      return NextResponse.json({ error: 'Shopping bag is empty.' }, { status: 400 });
    }

    let calculatedSubtotal = 0;
    const validatedOrderItems = [];

    for (const item of cartItems) {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) {
        return NextResponse.json({ error: `Product ID "${item.productId}" was not found in catalog.` }, { status: 400 });
      }
      if (!product.inStock) {
        return NextResponse.json({ error: `Product "${product.name}" is currently out of stock.` }, { status: 400 });
      }

      const qty = Math.max(1, parseInt(item.quantity, 10) || 1);
      const itemTotal = product.price * qty;
      calculatedSubtotal += itemTotal;

      validatedOrderItems.push({
        productId: product.id,
        name: product.name,
        image: product.images[0],
        size: item.size || 'M',
        color: item.color || 'Standard',
        unitPrice: product.price,
        quantity: qty,
        totalPrice: itemTotal,
      });
    }

    // 4. Calculate discounts on server
    let discountAmount = 0;
    if (couponCode) {
      const coupon = VALID_COUPONS.find((c) => c.code.toUpperCase() === couponCode.toUpperCase());
      if (coupon && calculatedSubtotal >= coupon.minPurchase) {
        discountAmount = Math.round((calculatedSubtotal * coupon.discountPercent) / 100);
      }
    }

    // Free delivery over ₹999, else ₹99
    const deliveryFee = calculatedSubtotal >= 999 ? 0 : 99;
    const finalTotal = Math.max(0, calculatedSubtotal - discountAmount + deliveryFee);

    // 5. Generate unique Order ID
    const randomDigits = Math.floor(100000 + Math.random() * 900000);
    const orderNumber = `KROMA-COD-${randomDigits}`;
    const trackingNumber = `BLUEDART-KRM-${randomDigits}`;

    // Estimated delivery: 4-5 business days
    const delivDate = new Date();
    delivDate.setDate(delivDate.getDate() + 4);
    const expectedDelivery = delivDate.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    // 6. Save in Supabase if configured
    let dbOrderId = null;
    if (supabaseAdmin) {
      try {
        const { data: dbOrder, error: orderErr } = await supabaseAdmin
          .from('orders')
          .insert({
            order_number: orderNumber,
            customer_name: customerName.trim(),
            customer_email: customerEmail.trim().toLowerCase(),
            customer_mobile: cleanMobile,
            shipping_house_no: shippingAddress.houseNumber.trim(),
            shipping_street: shippingAddress.street.trim(),
            shipping_city: shippingAddress.city.trim(),
            shipping_state: shippingAddress.state.trim(),
            shipping_pincode: cleanPincode,
            subtotal: calculatedSubtotal,
            discount_amount: discountAmount,
            delivery_fee: deliveryFee,
            total_amount: finalTotal,
            coupon_code: couponCode || null,
            payment_method: 'CASH_ON_DELIVERY',
            payment_status: 'Payment Pending',
            order_status: 'Confirmed',
            tracking_number: trackingNumber,
            notes: notes || 'Cash on Delivery. Please collect cash upon doorstep delivery.',
          })
          .select()
          .single();

        if (orderErr) {
          console.warn('Supabase DB Insert notice:', orderErr.message);
        } else if (dbOrder) {
          dbOrderId = dbOrder.id;

          const dbItems = validatedOrderItems.map((item) => ({
            order_id: dbOrder.id,
            product_id: item.productId,
            product_name: item.name,
            product_image: item.image,
            size: item.size,
            color: item.color,
            unit_price: item.unitPrice,
            quantity: item.quantity,
            total_price: item.totalPrice,
          }));

          await supabaseAdmin.from('order_items').insert(dbItems);
        }
      } catch (dbEx) {
        console.warn('Supabase DB execution notice:', dbEx);
      }
    }

    const orderPayload = {
      id: dbOrderId || `ord-${Date.now()}`,
      orderNumber,
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim().toLowerCase(),
      customerMobile: cleanMobile,
      shippingAddress: {
        houseNumber: shippingAddress.houseNumber.trim(),
        street: shippingAddress.street.trim(),
        city: shippingAddress.city.trim(),
        state: shippingAddress.state.trim(),
        pincode: cleanPincode,
      },
      items: validatedOrderItems,
      subtotal: calculatedSubtotal,
      discountAmount,
      couponCode: couponCode || undefined,
      deliveryFee,
      totalAmount: finalTotal,
      paymentMethod: 'CASH_ON_DELIVERY' as const,
      paymentStatus: 'Payment Pending' as const,
      orderStatus: 'Confirmed' as const,
      trackingNumber,
      expectedDelivery,
      notes: notes || 'Cash on Delivery. Please collect cash upon doorstep delivery.',
    };

    return NextResponse.json({
      success: true,
      message: 'Cash on Delivery order successfully verified and created.',
      order: orderPayload,
    });
  } catch (error: any) {
    console.error('COD Checkout API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error while processing Cash on Delivery order.' },
      { status: 500 }
    );
  }
}
