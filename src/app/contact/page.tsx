'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, CheckCircle2 } from 'lucide-react';
import { BRAND_NAME } from '@/data/products';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    orderNumber: '',
    subject: 'General Question',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Header */}
      <div className="space-y-3 border-b border-gray-200 pb-10">
        <span className="text-[11px] font-mono tracking-widest uppercase text-gray-500 font-semibold">
          Customer Support
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-gray-900 tracking-tight">
          Get in Touch
        </h1>
        <p className="text-sm text-gray-600 max-w-xl leading-relaxed">
          Need sizing advice, order updates, or details about your Cash on Delivery parcel? Our team in Delhi is here to assist you Monday through Saturday.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left: Contact Info */}
        <div className="lg:col-span-5 space-y-6 text-xs text-gray-700">
          
          <div className="p-6 bg-gray-50 border border-gray-200 rounded-lg space-y-5">
            <h3 className="font-display font-bold uppercase text-sm tracking-wider text-gray-900">
              Support Channels
            </h3>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Mail className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-gray-900 font-bold block">Email Us</span>
                  <span className="text-gray-700">support@kroma.in</span>
                  <p className="text-[11px] text-gray-500">We respond within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-gray-900 font-bold block">Phone Call</span>
                  <span className="text-gray-700">+91 (011) 4920-8800</span>
                  <p className="text-[11px] text-gray-500">Mon–Sat: 10:00 AM – 7:00 PM IST</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MessageSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-gray-900 font-bold block">WhatsApp Chat</span>
                  <span className="text-gray-700">+91 98765 43210</span>
                  <p className="text-[11px] text-emerald-600 font-medium">Quick replies for size & COD questions</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                <div>
                  <span className="text-gray-900 font-bold block">Headquarters</span>
                  <p className="text-gray-600">Tower B, DLF Cyber City, Phase 5, Gurugram, Haryana 122002</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-lg space-y-1.5 text-xs text-emerald-900">
            <h4 className="font-bold">Need to update your delivery address?</h4>
            <p>If you just placed an order and want to change your phone number or house address before dispatch, WhatsApp us your Order ID directly.</p>
          </div>

        </div>

        {/* Right: Message Form */}
        <div className="lg:col-span-7 bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
          {submitted ? (
            <div className="py-16 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <h3 className="font-display font-bold text-xl text-gray-900">
                Message Received!
              </h3>
              <p className="text-xs text-gray-600 max-w-sm mx-auto">
                Thank you for reaching out, {formData.name}. Our support team will review your note and get back to you within 24 hours.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({ name: '', email: '', mobile: '', orderNumber: '', subject: 'General Question', message: '' });
                }}
                className="px-6 py-2.5 bg-black text-white text-xs font-mono uppercase font-bold rounded-md hover:bg-gray-800 transition-colors"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-display font-bold text-lg text-gray-900 mb-2">
                Send Us a Message
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-700">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full bg-white border border-gray-300 rounded-md px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-700">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="rahul@example.com"
                    className="w-full bg-white border border-gray-300 rounded-md px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-700">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    placeholder="98765 43210"
                    className="w-full bg-white border border-gray-300 rounded-md px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-700">Order ID (if applicable)</label>
                  <input
                    type="text"
                    value={formData.orderNumber}
                    onChange={(e) => setFormData({ ...formData, orderNumber: e.target.value })}
                    placeholder="e.g. KROMA-COD-849201"
                    className="w-full bg-white border border-gray-300 rounded-md px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-black"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700">Topic</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-white border border-gray-300 rounded-md px-3.5 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-black"
                >
                  <option value="General Question">General Question</option>
                  <option value="Order Tracking">Order & Delivery Status</option>
                  <option value="Cash on Delivery Query">Cash on Delivery Query</option>
                  <option value="Size Exchange & Returns">Size Exchange & Returns</option>
                  <option value="Bulk Order">Bulk & Wholesale Inquiry</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-700">Message *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we help you today?"
                  className="w-full bg-white border border-gray-300 rounded-md px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-black"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-black text-white text-xs font-mono font-bold uppercase tracking-wider rounded-md hover:bg-gray-800 transition-colors shadow-sm"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
}
