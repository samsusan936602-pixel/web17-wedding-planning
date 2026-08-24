'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Check } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // API-ready: POST /api/contact
    setSubmitted(true);
  };

  return (
    <div className="container mx-auto px-4 max-w-5xl py-10">
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl font-bold text-primary-dark mb-3">Get in Touch</h1>
        <div className="gold-divider w-32 mx-auto" />
        <p className="text-charcoal/60 mt-4 max-w-xl mx-auto">We'd love to hear from you. Send us a message and we'll respond within 24 hours.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <MapPin size={24} className="text-primary mb-2" />
            <h3 className="font-serif text-sm font-semibold text-primary-dark mb-1">Visit Us</h3>
            <p className="text-sm text-charcoal/70">333 W San Carlos St<br />Suite 339<br />San Jose, CA 95110</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <Mail size={24} className="text-primary mb-2" />
            <h3 className="font-serif text-sm font-semibold text-primary-dark mb-1">Email Us</h3>
            <p className="text-sm text-charcoal/70">support@dustinvelora.com</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <Phone size={24} className="text-primary mb-2" />
            <h3 className="font-serif text-sm font-semibold text-primary-dark mb-1">Call Us</h3>
            <p className="text-sm text-charcoal/70">(646) 535-8603<br />Mon-Fri, 9am-5pm MST</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <Clock size={24} className="text-primary mb-2" />
            <h3 className="font-serif text-sm font-semibold text-primary-dark mb-1">Business Hours</h3>
            <p className="text-sm text-charcoal/70">Monday - Friday: 9am - 5pm<br />Saturday: 10am - 3pm<br />Sunday: Closed</p>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-sage/20 flex items-center justify-center mx-auto mb-4">
                  <Check size={32} className="text-sage" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-primary-dark mb-2">Message Sent!</h2>
                <p className="text-charcoal/60">Thank you for reaching out. We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-serif text-xl font-semibold text-primary-dark mb-4">Send a Message</h2>
                <div className="grid grid-cols-2 gap-4">
                  <input required placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="px-4 py-2.5 border border-copper/30 rounded-lg text-sm" />
                  <input required type="email" placeholder="Your Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="px-4 py-2.5 border border-copper/30 rounded-lg text-sm" />
                </div>
                <input required placeholder="Subject" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} className="w-full px-4 py-2.5 border border-copper/30 rounded-lg text-sm" />
                <textarea required placeholder="Your Message" rows={6} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-2.5 border border-copper/30 rounded-lg text-sm resize-none" />
                <button type="submit" className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors text-sm font-medium">
                  <Send size={16} /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
