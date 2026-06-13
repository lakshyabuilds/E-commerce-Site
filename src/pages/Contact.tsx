import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, Check, MessageSquare, Package, HelpCircle } from 'lucide-react';

const reasons = [
  { value: 'order', label: 'Order Enquiry' },
  { value: 'product', label: 'Product Information' },
  { value: 'return', label: 'Returns & Refunds' },
  { value: 'wholesale', label: 'Wholesale / B2B' },
  { value: 'feedback', label: 'Feedback & Suggestions' },
  { value: 'other', label: 'Other' },
];

const faqs = [
  { q: 'How long does delivery take?', a: 'Standard delivery takes 3-5 business days across India. Express delivery (1-2 days) is available in select metro cities for an additional ₹50. You\'ll receive tracking information via SMS and email once your order is shipped.' },
  { q: 'What is your return policy?', a: 'We offer a 7-day hassle-free return policy. If you\'re not satisfied with your product for any reason, contact us and we\'ll arrange a pickup and full refund. No questions asked.' },
  { q: 'Are your products suitable for people with allergies?', a: 'Our products are clearly labeled with all allergens. Most of our products contain milk and/or wheat. Our jowar flour and barnyard millet are processed in a dedicated gluten-free facility. Always check the ingredient list and consult your doctor if you have specific allergies.' },
  { q: 'Do you offer bulk/wholesale pricing?', a: 'Yes! We offer special pricing for orders above ₹10,000, institutions (hospitals, schools, corporates), and subscription models. Contact our B2B team at b2b@milletmart.in or call +91 98765 43211.' },
  { q: 'How are MilletMart products different from supermarket brands?', a: 'MilletMart products use 100% whole grain millets with no fillers or artificial additives. We source directly from certified organic farmers, stone-grind our flours to preserve maximum nutrition, and have every batch tested by third-party labs. The difference is in the quality you can taste.' },
  { q: 'Can I get a sample before ordering?', a: 'We offer trial packs/starter kits for most product categories at a discounted price. Visit our shop and look for "Trial Pack" options, or subscribe to our newsletter for exclusive first-order discounts.' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', reason: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Valid email required';
    if (!form.reason) errs.reason = 'Please select a reason';
    if (!form.message.trim() || form.message.length < 20) errs.message = 'Please describe your query in at least 20 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-green-800 to-green-700 py-16 px-4 text-center">
        <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-3">We're Here for You</span>
        <h1 className="text-4xl md:text-5xl font-bold text-white font-['Playfair_Display'] mb-4">Contact MilletMart</h1>
        <p className="text-green-200 text-sm max-w-lg mx-auto">Have a question, feedback, or just want to talk millets? Our team of nutrition experts and customer care specialists are ready to help.</p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Contact Info Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            {
              icon: <Phone size={22} className="text-green-600" />,
              title: 'Phone Support',
              lines: ['+91 98765 43210 (General)', '+91 98765 43211 (B2B)'],
              sub: 'Mon-Sat, 9:00 AM – 6:00 PM IST'
            },
            {
              icon: <Mail size={22} className="text-blue-600" />,
              title: 'Email',
              lines: ['hello@milletmart.in', 'b2b@milletmart.in'],
              sub: 'Response within 24 hours'
            },
            {
              icon: <MapPin size={22} className="text-red-500" />,
              title: 'Head Office',
              lines: ['MilletMart Foods Pvt. Ltd.', 'Sector 62, Gurugram, HR 122003'],
              sub: 'Registered & Manufacturing'
            },
            {
              icon: <Clock size={22} className="text-amber-500" />,
              title: 'Business Hours',
              lines: ['Monday – Saturday', '9:00 AM – 6:00 PM IST'],
              sub: 'Closed on national holidays'
            },
          ].map(card => (
            <div key={card.title} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center mx-auto mb-3">{card.icon}</div>
              <h3 className="font-bold text-gray-800 text-sm mb-2">{card.title}</h3>
              {card.lines.map((line, i) => <p key={i} className="text-xs text-gray-600">{line}</p>)}
              <p className="text-[10px] text-gray-400 mt-1">{card.sub}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid sm:grid-cols-3 gap-4 mb-12">
          {[
            { icon: <Package size={20} className="text-blue-600" />, title: 'Track Your Order', desc: 'Enter your order ID to get real-time delivery updates', action: 'Track Order', link: '/account#orders' },
            { icon: <MessageSquare size={20} className="text-green-600" />, title: 'Live Chat', desc: 'Chat with our nutrition experts and customer care team instantly', action: 'Start Chat', link: '#chat' },
            { icon: <HelpCircle size={20} className="text-amber-600" />, title: 'Help Center', desc: 'Browse our comprehensive FAQ and support documentation', action: 'Visit FAQs', link: '#faqs' },
          ].map(item => (
            <div key={item.title} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center mb-3">{item.icon}</div>
              <h3 className="font-bold text-gray-800 text-sm mb-1">{item.title}</h3>
              <p className="text-xs text-gray-400 mb-3">{item.desc}</p>
              <a href={item.link} className="text-xs font-bold text-green-600 hover:text-green-800 transition-colors">{item.action} →</a>
            </div>
          ))}
        </div>

        {/* Contact Form + Map */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Form */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-7">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check size={28} className="text-green-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2 font-['Playfair_Display']">Message Sent! 🎉</h3>
                <p className="text-gray-500 text-sm">Thank you, {form.name}! Our team will respond to your query within 24 hours at {form.email}.</p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', reason: '', message: '' }); }}
                  className="mt-6 text-sm text-green-600 hover:text-green-800 font-medium underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold text-gray-800 mb-6 font-['Playfair_Display']">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                        placeholder="Priya Sharma"
                        className={`w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 ${errors.name ? 'border-red-400' : 'border-gray-200'}`}
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">Mobile Number</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Email Address *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                      placeholder="priya@example.com"
                      className={`w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 ${errors.email ? 'border-red-400' : 'border-gray-200'}`}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Reason for Contact *</label>
                    <select
                      value={form.reason}
                      onChange={e => setForm(p => ({ ...p, reason: e.target.value }))}
                      className={`w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 ${errors.reason ? 'border-red-400' : 'border-gray-200'}`}
                    >
                      <option value="">Select a reason...</option>
                      {reasons.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
                    </select>
                    {errors.reason && <p className="text-red-500 text-xs mt-1">{errors.reason}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Your Message *</label>
                    <textarea
                      value={form.message}
                      onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                      placeholder="Tell us how we can help you..."
                      rows={4}
                      className={`w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none ${errors.message ? 'border-red-400' : 'border-gray-200'}`}
                    />
                    <div className="flex justify-between">
                      {errors.message ? <p className="text-red-500 text-xs mt-1">{errors.message}</p> : <span />}
                      <p className="text-[10px] text-gray-400 mt-1">{form.message.length}/500</p>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white font-bold py-3.5 rounded-2xl text-sm transition-colors"
                  >
                    <Send size={15} /> Send Message
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Map Placeholder + Social */}
          <div className="space-y-4">
            <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl h-64 flex items-center justify-center border border-green-200">
              <div className="text-center">
                <span className="text-5xl block mb-3">📍</span>
                <p className="font-semibold text-green-800 text-sm">MilletMart Foods Pvt. Ltd.</p>
                <p className="text-green-600 text-xs">Sector 62, Gurugram, Haryana 122003</p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-xs text-green-700 font-bold underline hover:text-green-900"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>

            {/* Social */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 text-sm mb-4">Connect on Social Media</h3>
              <div className="space-y-3">
                {[
                  { platform: 'Instagram', handle: '@milletmart_india', url: 'https://instagram.com', emoji: '📸', followers: '85K followers', color: 'bg-pink-50 text-pink-700' },
                  { platform: 'Facebook', handle: 'MilletMart India', url: 'https://facebook.com', emoji: '📘', followers: '1.2L followers', color: 'bg-blue-50 text-blue-700' },
                  { platform: 'YouTube', handle: 'MilletMart', url: 'https://youtube.com', emoji: '▶', followers: '45K subscribers', color: 'bg-red-50 text-red-700' },
                  { platform: 'WhatsApp', handle: '+91 98765 43210', url: 'https://wa.me/919876543210', emoji: '💬', followers: 'Quick support', color: 'bg-green-50 text-green-700' },
                ].map(s => (
                  <a
                    key={s.platform}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center justify-between p-3 rounded-xl ${s.color} hover:opacity-80 transition-opacity`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{s.emoji}</span>
                      <div>
                        <p className="text-xs font-bold">{s.platform}</p>
                        <p className="text-[10px] opacity-70">{s.handle}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-medium">{s.followers}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div id="faqs" className="bg-white rounded-3xl shadow-sm border border-gray-100 p-7 md:p-10">
          <div className="text-center mb-8">
            <span className="text-xs font-bold text-green-600 uppercase tracking-widest">Common Questions</span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mt-2 font-['Playfair_Display']">Frequently Asked Questions</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gray-100 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <span className={`text-gray-400 text-xl font-light transition-transform ${openFaq === i ? 'rotate-45' : ''} flex-shrink-0 ml-2`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 pt-1 text-sm text-gray-500 leading-relaxed border-t border-gray-100 bg-gray-50">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
