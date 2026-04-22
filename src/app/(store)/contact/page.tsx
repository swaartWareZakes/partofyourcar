"use client";

import { MapPin, Phone, Mail, Send, Clock, CheckCircle } from "lucide-react"; // <--- ADDED CheckCircle HERE
import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="bg-[#F2F4F7] min-h-screen py-12 md:py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter text-zinc-900">
            Get In <span className="text-red-600">Touch</span>
          </h1>
          <p className="text-zinc-500 mt-4 text-sm leading-relaxed">
            Whether you need technical advice on a part fitment or have a question about your order, our dedicated team of auto specialists is here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <div className="bg-white p-8 border border-zinc-200 rounded-sm shadow-sm flex items-start gap-4">
              <div className="bg-red-50 text-red-600 p-3 rounded-full shrink-0"><MapPin size={24} /></div>
              <div>
                <h3 className="font-black uppercase italic tracking-tighter text-lg mb-2">Our Garage</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">123 Performance Ave<br/>Sandton, Johannesburg<br/>2196, South Africa</p>
              </div>
            </div>

            <div className="bg-white p-8 border border-zinc-200 rounded-sm shadow-sm flex items-start gap-4">
              <div className="bg-red-50 text-red-600 p-3 rounded-full shrink-0"><Phone size={24} /></div>
              <div>
                <h3 className="font-black uppercase italic tracking-tighter text-lg mb-2">Call Us</h3>
                <p className="text-zinc-500 text-sm mb-1">+27 (0) 11 456 7890</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Mon-Fri, 8am - 5pm</p>
              </div>
            </div>

            <div className="bg-white p-8 border border-zinc-200 rounded-sm shadow-sm flex items-start gap-4">
              <div className="bg-red-50 text-red-600 p-3 rounded-full shrink-0"><Mail size={24} /></div>
              <div>
                <h3 className="font-black uppercase italic tracking-tighter text-lg mb-2">Email Us</h3>
                <p className="text-zinc-500 text-sm">support@partofyourcar.co.za</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white border border-zinc-200 rounded-sm shadow-sm p-8 md:p-12">
            <h2 className="text-2xl font-black uppercase italic tracking-tighter mb-8 border-b border-zinc-100 pb-4">
              Send us a message
            </h2>
            
            {sent ? (
              <div className="bg-green-50 border border-green-200 text-green-700 p-8 rounded-sm text-center">
                <CheckCircle size={40} className="mx-auto mb-4" />
                <h3 className="text-xl font-black uppercase italic tracking-tighter mb-2">Message Sent!</h3>
                <p className="text-sm">We've received your inquiry and will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Your Name *</label>
                    <input required className="w-full bg-zinc-50 border border-zinc-200 p-4 text-sm outline-none focus:border-red-600 transition-colors rounded-sm" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Email Address *</label>
                    <input required type="email" className="w-full bg-zinc-50 border border-zinc-200 p-4 text-sm outline-none focus:border-red-600 transition-colors rounded-sm" placeholder="john@example.com" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Subject</label>
                  <select className="w-full bg-zinc-50 border border-zinc-200 p-4 text-sm outline-none focus:border-red-600 transition-colors rounded-sm appearance-none cursor-pointer">
                    <option>Part Fitment Inquiry</option>
                    <option>Order Tracking</option>
                    <option>Returns & Refunds</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Message *</label>
                  <textarea required rows={6} className="w-full bg-zinc-50 border border-zinc-200 p-4 text-sm outline-none focus:border-red-600 transition-colors rounded-sm resize-none" placeholder="How can we help you today?"></textarea>
                </div>

                <button type="submit" className="w-full md:w-auto bg-red-600 text-white px-10 py-4 font-black uppercase italic tracking-widest hover:bg-black transition-colors rounded-sm flex items-center justify-center gap-2 group">
                  <Send size={16} className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}