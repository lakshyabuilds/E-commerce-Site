import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-green-950 text-gray-300">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-green-700 to-green-800 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white font-['Playfair_Display']">Stay Updated on Millet Nutrition</h3>
            <p className="text-green-200 mt-1 text-sm">Get recipes, health tips, and exclusive offers straight to your inbox.</p>
          </div>
          {subscribed ? (
            <div className="bg-white/20 text-white font-medium px-6 py-3 rounded-xl text-sm text-center">
              ✅ You're subscribed! Thank you for joining our health community.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2 w-full md:w-auto min-w-0 md:min-w-[400px]">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-xl text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white min-w-0"
                required
              />
              <button
                type="submit"
                className="bg-amber-400 hover:bg-amber-500 text-green-900 font-bold px-5 py-3 rounded-xl text-sm transition-colors flex items-center gap-1.5 flex-shrink-0"
              >
                Subscribe <ArrowRight size={15} />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-700 rounded-xl flex items-center justify-center">
                <span className="text-2xl">🌾</span>
              </div>
              <div>
                <div className="font-bold text-xl text-white font-['Playfair_Display']">MilletMart</div>
                <div className="text-xs text-amber-400 font-semibold tracking-widest uppercase">Eat Smart. Live Well.</div>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              India's premier destination for premium millet products, multigrain foods, and nutritional health supplements. We believe in the power of ancient grains to transform modern health — sourced ethically, crafted with care, delivered fresh to your doorstep.
            </p>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5 text-gray-400">
                <MapPin size={15} className="text-green-400 mt-0.5 flex-shrink-0" />
                <span>MilletMart Foods Pvt. Ltd., Sector 62, Gurugram, Haryana 122003, India</span>
              </div>
              <div className="flex items-center gap-2.5 text-gray-400">
                <Phone size={15} className="text-green-400 flex-shrink-0" />
                <span>+91 98765 43210 (Mon-Sat, 9am–6pm)</span>
              </div>
              <div className="flex items-center gap-2.5 text-gray-400">
                <Mail size={15} className="text-green-400 flex-shrink-0" />
                <span>hello@milletmart.in</span>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { icon: '📘', label: 'Facebook', href: 'https://facebook.com' },
                { icon: '📸', label: 'Instagram', href: 'https://instagram.com' },
                { icon: '▶', label: 'YouTube', href: 'https://youtube.com' },
                { icon: '🐦', label: 'Twitter', href: 'https://twitter.com' },
                { icon: '📌', label: 'Pinterest', href: 'https://pinterest.com' },
              ].map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 bg-green-900 hover:bg-green-700 rounded-lg flex items-center justify-center text-base transition-colors"
                  aria-label={social.label}
                  title={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Our Products</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'All Products', href: '/shop' },
                { label: 'Baby & Toddler Foods', href: '/shop?cat=baby-foods' },
                { label: "Kids' Nutrition", href: '/shop?cat=kids-nutrition' },
                { label: 'Multigrain Foods', href: '/shop?cat=multigrain' },
                { label: 'Health Drinks', href: '/shop?cat=health-drinks' },
                { label: 'Flours & Grains', href: '/shop?cat=flours-grains' },
                { label: 'Healthy Snacks', href: '/shop?cat=snacks' },
                { label: 'Ready to Cook', href: '/shop?cat=ready-to-cook' },
              ].map(link => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-gray-400 hover:text-green-400 transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 bg-green-600 rounded-full group-hover:bg-green-400 transition-colors"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Our Story', href: '/about' },
                { label: 'Why Millets?', href: '/about#why-millets' },
                { label: 'Nutrition Hub', href: '/blog' },
                { label: 'Careers', href: '/careers' },
                { label: 'Press & Media', href: '/press' },
                { label: 'Sustainability', href: '/about#sustainability' },
                { label: 'B2B / Bulk Orders', href: '/contact#bulk' },
                { label: 'Contact Us', href: '/contact' },
              ].map(link => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-gray-400 hover:text-green-400 transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 bg-green-600 rounded-full group-hover:bg-green-400 transition-colors"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help & Policies */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Help & Support</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'My Account', href: '/account' },
                { label: 'Order Tracking', href: '/account#orders' },
                { label: 'FAQs', href: '/faq' },
                { label: 'Shipping Policy', href: '/shipping' },
                { label: 'Return & Refund', href: '/returns' },
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Terms of Service', href: '/terms' },
                { label: 'Cookie Policy', href: '/cookies' },
              ].map(link => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-gray-400 hover:text-green-400 transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 bg-green-600 rounded-full group-hover:bg-green-400 transition-colors"></span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Payment Methods */}
            <div className="mt-6">
              <h4 className="text-white font-semibold mb-3 text-xs uppercase tracking-wider">Secure Payments</h4>
              <div className="flex flex-wrap gap-1.5">
                {['💳 Visa', '💳 Mastercard', '📱 UPI', '🏦 Net Banking', '💵 COD', '📲 Paytm'].map(method => (
                  <span key={method} className="text-[10px] bg-green-900 text-gray-300 px-2 py-1 rounded-md">{method}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="border-t border-green-900 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-4">
            {[
              { icon: '✅', label: 'FSSAI Certified', num: 'Lic. 10019022003754' },
              { icon: '🌿', label: 'NPOP Organic', num: '' },
              { icon: '🏆', label: 'ISO 22000:2018', num: '' },
              { icon: '🔒', label: 'SSL Secured', num: '' },
            ].map(cert => (
              <div key={cert.label} className="flex items-center gap-2 bg-green-900/50 px-3 py-1.5 rounded-lg">
                <span className="text-base">{cert.icon}</span>
                <div>
                  <div className="text-xs text-white font-medium">{cert.label}</div>
                  {cert.num && <div className="text-[9px] text-gray-400">{cert.num}</div>}
                </div>
              </div>
            ))}
          </div>
          <div className="text-xs text-gray-500 text-center md:text-right">
            <p>© {new Date().getFullYear()} MilletMart Foods Pvt. Ltd. All rights reserved.</p>
            <p className="mt-0.5">Made with 💚 in India | GST: 06AADCM1234K1Z5</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
