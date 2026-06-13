import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  ShoppingCart, Heart, Search, Menu, X, ChevronDown,
  User, Phone, MapPin
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [megaMenu, setMegaMenu] = useState<string | null>(null);
  const { totalItems } = useCart();
  const { items: wishlistItems } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setMegaMenu(null);
  }, [location]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navLinks = [
    {
      label: 'Shop', href: '/shop', hasMenu: true,
      submenu: [
        { label: 'All Products', href: '/shop', icon: '🌾' },
        { label: 'Baby & Toddler Foods', href: '/shop?cat=baby-foods', icon: '👶' },
        { label: "Kids' Nutrition", href: '/shop?cat=kids-nutrition', icon: '🧒' },
        { label: 'Multigrain Foods', href: '/shop?cat=multigrain', icon: '🌿' },
        { label: 'Health Drinks', href: '/shop?cat=health-drinks', icon: '💪' },
        { label: 'Healthy Snacks', href: '/shop?cat=snacks', icon: '🍫' },
        { label: 'Flours & Grains', href: '/shop?cat=flours-grains', icon: '🌾' },
        { label: 'Ready to Cook', href: '/shop?cat=ready-to-cook', icon: '🥘' },
      ]
    },
    { label: 'Our Story', href: '/about', hasMenu: false },
    { label: 'Nutrition Hub', href: '/blog', hasMenu: false },
    { label: 'Contact', href: '/contact', hasMenu: false },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-green-800 text-white text-xs py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5"><Phone size={11} /> +91 98765 43210</span>
            <span className="flex items-center gap-1.5"><MapPin size={11} /> Free delivery across India on orders above ₹499</span>
          </div>
          <div className="flex items-center gap-4">
            <span>🌱 100% Natural & Organic</span>
            <div className="flex items-center gap-3 ml-2 text-xs">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-green-300 transition-colors">📘 FB</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-green-300 transition-colors">📸 IG</a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-green-300 transition-colors">▶ YT</a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-md shadow-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-green-600 to-green-800 rounded-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <span className="text-xl md:text-2xl">🌾</span>
              </div>
              <div>
                <div className="font-bold text-lg md:text-xl text-green-800 leading-tight font-['Playfair_Display']">MilletMart</div>
                <div className="text-[9px] md:text-[10px] text-amber-600 font-semibold tracking-widest uppercase">Eat Smart. Live Well.</div>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-1 ml-8">
              {navLinks.map((link) => (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => link.hasMenu && setMegaMenu(link.label)}
                  onMouseLeave={() => setMegaMenu(null)}
                >
                  <Link
                    to={link.href}
                    className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      location.pathname === link.href
                        ? 'bg-green-100 text-green-700'
                        : 'text-gray-700 hover:bg-green-50 hover:text-green-700'
                    }`}
                  >
                    {link.label}
                    {link.hasMenu && <ChevronDown size={14} className={`transition-transform ${megaMenu === link.label ? 'rotate-180' : ''}`} />}
                  </Link>

                  {/* Dropdown */}
                  {link.hasMenu && megaMenu === link.label && (
                    <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 p-2 z-50">
                      {link.submenu?.map((item) => (
                        <Link
                          key={item.href}
                          to={item.href}
                          className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 transition-colors"
                        >
                          <span className="text-lg">{item.icon}</span>
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right Icons */}
            <div className="flex items-center gap-1 md:gap-2">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 rounded-xl text-gray-600 hover:bg-green-50 hover:text-green-700 transition-colors"
                aria-label="Search"
              >
                <Search size={20} />
              </button>

              {/* Account */}
              <Link
                to="/account"
                className="hidden md:flex p-2 rounded-xl text-gray-600 hover:bg-green-50 hover:text-green-700 transition-colors"
                aria-label="Account"
              >
                <User size={20} />
              </Link>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="relative p-2 rounded-xl text-gray-600 hover:bg-green-50 hover:text-green-700 transition-colors"
                aria-label="Wishlist"
              >
                <Heart size={20} />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold text-[10px]">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="relative flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-3 md:px-4 py-2 rounded-xl text-sm font-medium transition-colors"
                aria-label="Cart"
              >
                <ShoppingCart size={18} />
                <span className="hidden md:inline">Cart</span>
                {totalItems > 0 && (
                  <span className="bg-amber-400 text-green-900 text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 rounded-xl text-gray-600 hover:bg-green-50 transition-colors ml-1"
                aria-label="Menu"
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        {searchOpen && (
          <div className="border-t border-gray-100 bg-white px-4 py-3">
            <div className="max-w-2xl mx-auto">
              <form onSubmit={handleSearch} className="flex gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search for millet products, cereals, health drinks..."
                  className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  autoFocus
                />
                <button
                  type="submit"
                  className="bg-green-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-green-800 transition-colors"
                >
                  Search
                </button>
              </form>
              <div className="flex flex-wrap gap-2 mt-2">
                {['Ragi Cereal', 'Millet Porridge', 'Energy Bars', 'Baby Food', 'Jowar Flour'].map(term => (
                  <button
                    key={term}
                    onClick={() => { setSearchQuery(term); }}
                    className="text-xs bg-gray-100 hover:bg-green-100 text-gray-600 hover:text-green-700 px-3 py-1 rounded-full transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="px-4 py-4 space-y-1">
              {navLinks.map(link => (
                <div key={link.label}>
                  <Link
                    to={link.href}
                    className="flex items-center justify-between px-3 py-3 rounded-xl text-gray-700 hover:bg-green-50 hover:text-green-700 font-medium text-sm"
                  >
                    {link.label}
                  </Link>
                  {link.hasMenu && link.submenu && (
                    <div className="pl-4 space-y-1 mt-1">
                      {link.submenu.map(item => (
                        <Link
                          key={item.href}
                          to={item.href}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-600 hover:text-green-700 hover:bg-green-50"
                        >
                          <span>{item.icon}</span> {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-3 border-t border-gray-100 flex gap-2">
                <Link to="/account" className="flex-1 flex items-center justify-center gap-2 bg-gray-100 text-gray-700 py-2.5 rounded-xl text-sm font-medium">
                  <User size={16} /> Account
                </Link>
                <Link to="/wishlist" className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-600 py-2.5 rounded-xl text-sm font-medium">
                  <Heart size={16} /> Wishlist ({wishlistItems.length})
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
