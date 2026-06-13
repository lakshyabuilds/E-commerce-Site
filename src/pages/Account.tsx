import { useState } from 'react';
import { User, Package, Heart, MapPin, Settings, LogOut, Edit2, Check, Eye, EyeOff, ChevronRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const MOCK_ORDERS = [
  {
    id: 'MM20241215001',
    date: 'December 15, 2024',
    status: 'Delivered',
    total: 1248,
    items: ['Multigrain Millet Porridge (500g)', 'KidGrow Multigrain Cereal (600g)'],
    tracking: 'DL123456789'
  },
  {
    id: 'MM20241128003',
    date: 'November 28, 2024',
    status: 'Delivered',
    total: 899,
    items: ['Millet Power Energy Bars (12-Pack)', 'Ragi Bliss Baby Cereal (400g)'],
    tracking: 'DL987654321'
  },
  {
    id: 'MM20250110007',
    date: 'January 10, 2025',
    status: 'In Transit',
    total: 598,
    items: ['Bajra Vitality Drink Mix (400g)', 'Pure Jowar Flour (1kg)'],
    tracking: 'DL567891234'
  },
];

const statusColors: Record<string, string> = {
  'Delivered': 'bg-green-100 text-green-700',
  'In Transit': 'bg-blue-100 text-blue-700',
  'Processing': 'bg-amber-100 text-amber-700',
  'Cancelled': 'bg-red-100 text-red-700',
};

export default function Account() {
  const [activeTab, setActiveTab] = useState('profile');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [signupForm, setSignupForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [profile, setProfile] = useState({ name: 'Priya Sharma', email: 'priya@example.com', phone: '+91 98765 43210', dob: '1990-05-15' });
  const [editProfile, setEditProfile] = useState(false);
  const { items: wishlist, removeItem: removeWishlist } = useWishlist();
  const { addItem } = useCart();

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-800 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="text-3xl">🌾</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 font-['Playfair_Display']">Welcome to MilletMart</h1>
            <p className="text-gray-400 text-sm mt-1">Sign in to manage your orders and health journey</p>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
            {/* Tab Toggle */}
            <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
              <button onClick={() => setShowLogin(true)} className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${showLogin ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500'}`}>Sign In</button>
              <button onClick={() => setShowLogin(false)} className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${!showLogin ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500'}`}>Create Account</button>
            </div>

            {showLogin ? (
              <form onSubmit={e => { e.preventDefault(); setIsLoggedIn(true); }} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Email Address</label>
                  <input type="email" value={loginForm.email} onChange={e => setLoginForm(p => ({ ...p, email: e.target.value }))} placeholder="priya@example.com" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Password</label>
                  <div className="relative">
                    <input type={showPassword ? 'text' : 'password'} value={loginForm.password} onChange={e => setLoginForm(p => ({ ...p, password: e.target.value }))} placeholder="••••••••" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 pr-10" required />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  <a href="#" className="text-xs text-green-600 hover:text-green-800 mt-1 block text-right">Forgot password?</a>
                </div>
                <button type="submit" className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-3 rounded-2xl text-sm transition-colors">
                  Sign In
                </button>
                <div className="relative my-4">
                  <div className="border-t border-gray-200"></div>
                  <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-3 text-xs text-gray-400">or continue with</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button type="button" onClick={() => setIsLoggedIn(true)} className="flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-2.5 text-sm text-gray-600 hover:bg-gray-50 transition-colors">
                    <span>📱</span> Google
                  </button>
                  <button type="button" onClick={() => setIsLoggedIn(true)} className="flex items-center justify-center gap-2 border border-gray-200 rounded-xl py-2.5 text-sm text-gray-600 hover:bg-gray-50 transition-colors">
                    <span>💬</span> Phone OTP
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setIsLoggedIn(true); }} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Full Name</label>
                  <input type="text" value={signupForm.name} onChange={e => setSignupForm(p => ({ ...p, name: e.target.value }))} placeholder="Priya Sharma" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Email Address</label>
                  <input type="email" value={signupForm.email} onChange={e => setSignupForm(p => ({ ...p, email: e.target.value }))} placeholder="priya@example.com" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Mobile Number</label>
                  <input type="tel" value={signupForm.phone} onChange={e => setSignupForm(p => ({ ...p, phone: e.target.value }))} placeholder="9876543210" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Password</label>
                  <div className="relative">
                    <input type={showPassword ? 'text' : 'password'} value={signupForm.password} onChange={e => setSignupForm(p => ({ ...p, password: e.target.value }))} placeholder="••••••••" className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 pr-10" required />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <p className="text-[10px] text-gray-400">By creating an account, you agree to our <a href="#" className="text-green-600 hover:underline">Terms of Service</a> and <a href="#" className="text-green-600 hover:underline">Privacy Policy</a>.</p>
                <button type="submit" className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-3 rounded-2xl text-sm transition-colors">
                  Create Account
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'profile', label: 'My Profile', icon: <User size={16} /> },
    { id: 'orders', label: 'My Orders', icon: <Package size={16} /> },
    { id: 'wishlist', label: 'Wishlist', icon: <Heart size={16} /> },
    { id: 'addresses', label: 'Addresses', icon: <MapPin size={16} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={16} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-800 to-green-700 py-10 px-4">
        <div className="max-w-6xl mx-auto flex items-center gap-5">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white text-2xl font-black border border-white/30">
            {profile.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white font-['Playfair_Display']">Hello, {profile.name.split(' ')[0]}! 👋</h1>
            <p className="text-green-200 text-sm">{profile.email}</p>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-xs text-amber-400 font-medium">🌟 Green Member</span>
              <span className="text-xs text-green-300">·</span>
              <span className="text-xs text-green-300">Member since Jan 2024</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium transition-colors text-left ${
                    activeTab === tab.id
                      ? 'bg-green-50 text-green-700 border-l-2 border-green-600'
                      : 'text-gray-600 hover:bg-gray-50 border-l-2 border-transparent'
                  }`}
                >
                  {tab.icon} {tab.label}
                  <ChevronRight size={13} className="ml-auto text-gray-300" />
                </button>
              ))}
              <button
                onClick={() => setIsLoggedIn(false)}
                className="w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors border-t border-gray-100"
              >
                <LogOut size={16} /> Sign Out
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-bold text-gray-800">My Profile</h2>
                  <button
                    onClick={() => setEditProfile(!editProfile)}
                    className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl transition-colors ${editProfile ? 'bg-green-700 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                  >
                    {editProfile ? <><Check size={12} /> Save</> : <><Edit2 size={12} /> Edit</>}
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  {[
                    { key: 'name', label: 'Full Name', type: 'text' },
                    { key: 'email', label: 'Email Address', type: 'email' },
                    { key: 'phone', label: 'Mobile Number', type: 'tel' },
                    { key: 'dob', label: 'Date of Birth', type: 'date' },
                  ].map(field => (
                    <div key={field.key}>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">{field.label}</label>
                      {editProfile ? (
                        <input
                          type={field.type}
                          value={profile[field.key as keyof typeof profile]}
                          onChange={e => setProfile(p => ({ ...p, [field.key]: e.target.value }))}
                          className="w-full px-4 py-2.5 border border-green-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      ) : (
                        <p className="text-sm text-gray-700 font-medium">{profile[field.key as keyof typeof profile]}</p>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-6 p-4 bg-green-50 rounded-2xl border border-green-100">
                  <p className="text-xs text-green-700 font-medium">🌟 Loyalty Points: <span className="font-black text-green-800">1,240 pts</span></p>
                  <p className="text-[10px] text-green-600 mt-1">Redeem 500 pts for ₹50 discount. You have enough for 2 redemptions!</p>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="space-y-4" id="orders">
                <h2 className="text-lg font-bold text-gray-800">My Orders</h2>
                {MOCK_ORDERS.map(order => (
                  <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                    <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                      <div>
                        <p className="font-bold text-sm text-gray-800">Order #{order.id}</p>
                        <p className="text-xs text-gray-400">{order.date}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${statusColors[order.status]}`}>{order.status}</span>
                        <span className="text-sm font-bold text-green-700">₹{order.total.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 mb-3">
                      {order.items.map((item, i) => <span key={i}>{i > 0 && ', '}{item}</span>)}
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      <span className="text-xs bg-gray-100 text-gray-500 px-3 py-1.5 rounded-lg font-mono">Tracking: {order.tracking}</span>
                      <button className="text-xs text-green-600 hover:text-green-800 font-semibold flex items-center gap-1">
                        <Star size={11} /> Write Review
                      </button>
                      <button className="text-xs text-blue-600 hover:text-blue-800 font-semibold">
                        Reorder
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <div>
                <h2 className="text-lg font-bold text-gray-800 mb-4">My Wishlist ({wishlist.length})</h2>
                {wishlist.length === 0 ? (
                  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
                    <span className="text-5xl block mb-4">💚</span>
                    <p className="text-gray-500 text-sm">Your wishlist is empty. Browse products and add favorites!</p>
                    <Link to="/shop" className="mt-4 inline-block bg-green-700 text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-green-800 transition-colors">
                      Browse Products
                    </Link>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {wishlist.map(product => (
                      <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex gap-4">
                        <img src={product.image} alt={product.name} className="w-20 h-20 object-cover rounded-xl bg-green-50 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-sm text-gray-800 line-clamp-2">{product.name}</p>
                          <p className="text-xs text-gray-400 mb-2">{product.weight}</p>
                          <p className="text-base font-bold text-green-700 mb-2">₹{product.price}</p>
                          <div className="flex gap-2">
                            <button onClick={() => addItem(product)} className="flex-1 bg-green-700 text-white text-xs font-bold py-1.5 rounded-lg hover:bg-green-800 transition-colors">Add to Cart</button>
                            <button onClick={() => removeWishlist(product.id)} className="text-red-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 transition-colors"><Heart size={14} /></button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-gray-800">Saved Addresses</h2>
                  <button className="text-xs bg-green-700 text-white px-4 py-2 rounded-xl font-bold hover:bg-green-800 transition-colors">+ Add New</button>
                </div>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-0.5 rounded-full">🏠 Home</span>
                        <span className="text-xs text-green-600 font-medium">Default</span>
                      </div>
                      <p className="font-semibold text-sm text-gray-800">{profile.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">Flat 302, Green Valley Apartments, MG Road</p>
                      <p className="text-xs text-gray-500">Gurugram, Haryana - 122001</p>
                      <p className="text-xs text-gray-500">{profile.phone}</p>
                    </div>
                    <button className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1">
                      <Edit2 size={11} /> Edit
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-gray-800">Account Settings</h2>
                {[
                  { title: 'Email Notifications', desc: 'Order updates, offers, and newsletter', enabled: true },
                  { title: 'SMS Notifications', desc: 'Order tracking and delivery updates', enabled: true },
                  { title: 'WhatsApp Updates', desc: 'Order confirmations via WhatsApp', enabled: false },
                  { title: 'Marketing Emails', desc: 'Recipes, tips, and exclusive promotions', enabled: true },
                ].map((setting, i) => (
                  <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm text-gray-800">{setting.title}</p>
                      <p className="text-xs text-gray-400">{setting.desc}</p>
                    </div>
                    <div className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${setting.enabled ? 'bg-green-600' : 'bg-gray-200'}`}>
                      <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${setting.enabled ? 'translate-x-5' : 'translate-x-0.5'}`}></div>
                    </div>
                  </div>
                ))}
                <div className="bg-red-50 border border-red-200 rounded-2xl p-4">
                  <p className="font-semibold text-sm text-red-700 mb-1">Danger Zone</p>
                  <p className="text-xs text-red-500 mb-3">Deleting your account is permanent and cannot be undone.</p>
                  <button className="text-xs text-red-600 font-bold border border-red-300 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors">Delete Account</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
