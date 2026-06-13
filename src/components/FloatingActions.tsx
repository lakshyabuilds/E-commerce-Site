import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function FloatingActions() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScroll(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="fixed bottom-6 right-4 z-50 flex flex-col gap-3">
      {/* WhatsApp */}
      <a
        href="https://wa.me/919876543210?text=Hi%20MilletMart!%20I%20have%20a%20question%20about%20your%20products."
        target="_blank"
        rel="noreferrer"
        className="w-12 h-12 bg-green-500 hover:bg-green-600 text-white rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 group"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <span className="text-xl group-hover:scale-110 transition-transform">💬</span>
      </a>

      {/* Scroll To Top */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="w-12 h-12 bg-green-700 hover:bg-green-800 text-white rounded-2xl flex items-center justify-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
          aria-label="Scroll to top"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </div>
  );
}
