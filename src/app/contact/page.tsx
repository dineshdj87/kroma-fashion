'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, CheckCircle2 } from 'lucide-react';
import { BRAND_NAME } from '@/data/products';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    orderNumber: '',
    subject: 'General Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Header */}
      <div className="space-y-3 border-b border-white/10 pb-10">
        <span className="text-[10px] font-mono tracking-widest-xl uppercase text-metallic font-semibold">
          DIRECT MAISON CONCIERGE
        </span>
        <h1 className="font-display font-black text-3xl sm:text-5xl uppercase text-white tracking-tight">
          CLIENT <span className="text-chrome">CONCIERGE</span>
        </h1>
        <p className="text-xs sm:text-sm text-metallic-light max-w-xl font-light leading-relaxed">
          Our client desk is at your service for sizing consultation, Cash on Delivery inquiries, live tracking updates, and custom atelier requests.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left: Contact Info */}
        <div className="lg:col-span-5 space-y-8 font-mono text-xs">
          
          <div className="p-6 bg-obsidian-900 border border-white/10 space-y-4">
            <h3 className="font-display font-bold uppercase text-sm tracking-wider text-white">
              Direct Contact Channels
            </h3>

            <div className="space-y-4 text-metallic-light">
              <div className="flex items-start space-x-3">
                <Mail className="w-4 h-4 text-metallic shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-bold block">Email Desk</span>
                  <span>concierge@kroma.in</span>
                  <p className="text-[10px] text-metallic-dark">Average response time: &lt; 2 hours</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="w-4 h-4 text-metallic shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-bold block">Telephone Assistance</span>
                  <span>+91 (011) 4920-8800</span>
                  <p className="text-[10px] text-metallic-dark">Monday – Saturday: 10:00 AM – 7:00 PM IST</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-bold block">WhatsApp Concierge</span>
                  <span>+91 98765 43210</span>
                  <p className="text-[10px] text-emerald-400">Available for instant sizing & COD queries</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-metallic shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-bold block">Atelier Suite</span>
                  <p>Tower B, DLF Cyber City, Phase 5, Gurugram, NCR 122002</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 bg-obsidian-950 border border-white/10 space-y-2 text-[11px] text-metallic-dark">
            <h4 className="text-white font-bold uppercase">Cash on Delivery Support</h4>
            <p>Need to update your delivery address or contact number before dispatch? Message our WhatsApp concierge with your Order ID for instant amendments.</p>
          </div>

        </div>

        {/* Right: Message Form */}
        <div className="lg:col-span-7 bg-obsidian-900 border border-white/15 p-8 shadow-2xl">
          {submitted ? (
            <div className="py-16 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="font-display font-bold text-xl uppercase text-white">
                Message Transmitted
              </h3>
              <p className="text-xs font-mono text-metallic-light max-w-md mx-auto">
                Thank you, {formData.name}. Your inquiry has been routed to our New Delhi concierge desk. A representative will contact you via {formData.email} shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-6 py-2.5 bg-white text-obsidian font-mono text-xs uppercase font-bold tracking-wider"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
              <h3 className="font-display font-bold uppercase text-sm tracking-wider text-white border-b border-white/10 pb-3">
                Send an Atelier Inquiry
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-metallic-dark uppercase text-[11px] block">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Kabir Mehra"
                    className="w-full bg-obsidian-950 border border-white/20 p-3 text-white focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-metallic-dark uppercase text-[11px] block">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="client@example.com"
                    className="w-full bg-obsidian-950 border border-white/20 p-3 text-white focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-metallic-dark uppercase text-[11px] block">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    placeholder="9876543210"
                    className="w-full bg-obsidian-950 border border-white/20 p-3 text-white focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-metallic-dark uppercase text-[11px] block">Order ID (If applicable)</label>
                  <input
                    type="text"
                    value={formData.orderNumber}
                    onChange={(e) => setFormData({ ...formData, orderNumber: e.target.value })}
                    placeholder="e.g. KROMA-COD-849201"
                    className="w-full bg-obsidian-950 border border-white/20 p-3 text-white focus:outline-none focus:border-white uppercase"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-metallic-dark uppercase text-[11px] block">Subject</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-obsidian-950 border border-white/20 p-3 text-white focus:outline-none focus:border-white"
                >
                  <option value="General Inquiry">General Atelier Inquiry</option>
                  <option value="Cash on Delivery Query">Cash on Delivery Status / Address Change</option>
                  <option value="Size Consultation">Architectural Size Consultation</option>
                  <option value="Returns and Exchanges">14-Day Return or Exchange</option>
                  <option value="Custom Bespoke Commission">Custom Bespoke Atelier Commission</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-metallic-dark uppercase text-[11px] block">Message *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How may our concierge assist your acquisition today?"
                  className="w-full bg-obsidian-950 border border-white/20 p-3 text-white focus:outline-none focus:border-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-white text-obsidian font-mono text-xs font-bold uppercase tracking-widest-xl hover:bg-metallic-light transition-all shadow-xl"
              >
                DISPATCH TO CONCIERGE
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
}
