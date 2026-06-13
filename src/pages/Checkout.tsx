import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowLeft, CreditCard, Smartphone, Building2, Banknote, ChevronDown, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';

type Step = 'address' | 'payment' | 'review' | 'success';

interface Address {
  name: string; phone: string; email: string;
  address: string; city: string; state: string; pin: string;
}

const defaultAddress: Address = {
  name: '', phone: '', email: '', address: '', city: '', state: '', pin: ''
};

const STATES = ['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Delhi (NCT)','Chandigarh','Puducherry'];

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState<Step>('address');
  const [address, setAddress] = useState<Address>(defaultAddress);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('');
  const [errors, setErrors] = useState<Partial<Address>>({});
  const [orderId] = useState(() => 'MM' + Date.now().toString().slice(-8));

  const deliveryCharge = totalPrice >= 499 ? 0 : 49;
  const finalTotal = totalPrice + deliveryCharge;

  const validateAddress = () => {
    const errs: Partial<Address> = {};
    if (!address.name.trim()) errs.name = 'Full name required';
    if (!address.phone.match(/^[6-9]\d{9}$/)) errs.phone = 'Valid 10-digit Indian mobile number required';
    if (!address.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) errs.email = 'Valid email required';
    if (!address.address.trim()) errs.address = 'Street address required';
    if (!address.city.trim()) errs.city = 'City required';
    if (!address.state) errs.state = 'State required';
    if (!address.pin.match(/^\d{6}$/)) errs.pin = 'Valid 6-digit PIN code required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePlaceOrder = () => {
    setStep('success');
    clearCart();
  };

  if (items.length === 0 && step !== 'success') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4">
        <span className="text-6xl">🛒</span>
        <h2 className="text-xl font-bold text-gray-700">Your cart is empty</h2>
        <Link to="/shop" className="bg-green-700 text-white px-6 py-3 rounded-xl text-sm font-medium hover:bg-green-800 transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  const steps = [
    { id: 'address', label: 'Address', icon: '📍' },
    { id: 'payment', label: 'Payment', icon: '💳' },
    { id: 'review', label: 'Review', icon: '📋' },
  ];

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-white flex flex-col items-center justify-center px-4 py-20 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-green-500">
            <Check size={40} className="text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-3 font-['Playfair_Display']">Order Placed! 🎉</h1>
          <p className="text-gray-500 mb-2">Thank you for choosing MilletMart!</p>
          <p className="text-sm text-gray-400 mb-6">Your order <span className="font-bold text-green-700">#{orderId}</span> has been confirmed. You'll receive a confirmation email and SMS shortly.</p>
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6 text-left">
            <h3 className="font-bold text-gray-700 mb-4 text-sm">Order Summary</h3>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500">Estimated Delivery</span>
              <span className="font-semibold text-green-700">3–5 Business Days</span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-500">Delivery to</span>
              <span className="font-semibold">{address.city || 'Your Address'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Amount Paid</span>
              <span className="font-bold text-green-700">₹{finalTotal.toLocaleString()}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Link to="/" className="bg-gray-100 text-gray-700 py-3 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors">
              Back to Home
            </Link>
            <Link to="/shop" className="bg-green-700 text-white py-3 rounded-xl text-sm font-bold hover:bg-green-800 transition-colors">
              Shop More
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-4 px-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link to="/cart" className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-700 transition-colors">
            <ArrowLeft size={15} /> Back to Cart
          </Link>
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <Lock size={12} className="text-green-600" /> Secure Checkout
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white border-b border-gray-100 py-4 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-center gap-2 md:gap-8">
            {steps.map((s, i) => {
              const isActive = s.id === step;
              const isDone = ['address', 'payment', 'review'].indexOf(step) > i;
              return (
                <div key={s.id} className="flex items-center gap-2">
                  <div className={`flex items-center gap-2 ${isActive ? 'text-green-700' : isDone ? 'text-green-600' : 'text-gray-400'}`}>
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${isActive ? 'bg-green-700 text-white' : isDone ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
                      {isDone ? <Check size={13} /> : i + 1}
                    </div>
                    <span className="hidden md:block text-sm font-medium">{s.label}</span>
                  </div>
                  {i < 2 && <div className={`w-12 md:w-20 h-0.5 ${isDone ? 'bg-green-500' : 'bg-gray-200'}`} />}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* ADDRESS STEP */}
            {step === 'address' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">📍 Delivery Address</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { key: 'name', label: 'Full Name', placeholder: 'Priya Sharma', type: 'text' },
                    { key: 'phone', label: 'Mobile Number', placeholder: '9876543210', type: 'tel' },
                    { key: 'email', label: 'Email Address', placeholder: 'priya@example.com', type: 'email', full: true },
                    { key: 'address', label: 'Street Address / Flat / Block', placeholder: 'Flat 302, Green Valley Apartments, MG Road', type: 'text', full: true },
                    { key: 'city', label: 'City', placeholder: 'Gurugram', type: 'text' },
                    { key: 'pin', label: 'PIN Code', placeholder: '122001', type: 'text' },
                  ].map(field => (
                    <div key={field.key} className={field.full ? 'sm:col-span-2' : ''}>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">{field.label}</label>
                      <input
                        type={field.type}
                        value={address[field.key as keyof Address]}
                        onChange={e => setAddress(prev => ({ ...prev, [field.key]: e.target.value }))}
                        placeholder={field.placeholder}
                        className={`w-full px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors ${errors[field.key as keyof Address] ? 'border-red-400 bg-red-50' : 'border-gray-200'}`}
                      />
                      {errors[field.key as keyof Address] && (
                        <p className="text-red-500 text-xs mt-1">{errors[field.key as keyof Address]}</p>
                      )}
                    </div>
                  ))}
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">State</label>
                    <div className="relative">
                      <select
                        value={address.state}
                        onChange={e => setAddress(prev => ({ ...prev, state: e.target.value }))}
                        className={`w-full appearance-none px-4 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 ${errors.state ? 'border-red-400 bg-red-50' : 'border-gray-200'}`}
                      >
                        <option value="">Select State</option>
                        {STATES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                    {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                  </div>
                </div>
                <button
                  onClick={() => { if (validateAddress()) setStep('payment'); }}
                  className="mt-6 w-full bg-green-700 hover:bg-green-800 text-white font-bold py-3.5 rounded-2xl text-sm transition-colors"
                >
                  Continue to Payment →
                </button>
              </div>
            )}

            {/* PAYMENT STEP */}
            {step === 'payment' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-gray-800 mb-6">💳 Payment Method</h2>
                <div className="space-y-3">
                  {[
                    { id: 'upi', icon: <Smartphone size={20} className="text-purple-600" />, label: 'UPI Payment', sub: 'GPay, PhonePe, Paytm, BHIM' },
                    { id: 'card', icon: <CreditCard size={20} className="text-blue-600" />, label: 'Credit / Debit Card', sub: 'Visa, Mastercard, Rupay' },
                    { id: 'netbanking', icon: <Building2 size={20} className="text-orange-600" />, label: 'Net Banking', sub: 'All major Indian banks supported' },
                    { id: 'cod', icon: <Banknote size={20} className="text-green-600" />, label: 'Cash on Delivery', sub: 'Pay when you receive your order (₹20 extra)' },
                  ].map(method => (
                    <label key={method.id} className={`flex items-center gap-4 p-4 border-2 rounded-2xl cursor-pointer transition-all ${paymentMethod === method.id ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}>
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={paymentMethod === method.id}
                        onChange={() => setPaymentMethod(method.id)}
                        className="accent-green-600"
                      />
                      {method.icon}
                      <div>
                        <p className="font-semibold text-sm text-gray-800">{method.label}</p>
                        <p className="text-xs text-gray-400">{method.sub}</p>
                      </div>
                    </label>
                  ))}
                </div>

                {paymentMethod === 'upi' && (
                  <div className="mt-4 p-4 bg-purple-50 rounded-2xl border border-purple-200">
                    <label className="block text-xs font-semibold text-purple-700 mb-2">Enter UPI ID</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={e => setUpiId(e.target.value)}
                      placeholder="yourname@upi"
                      className="w-full px-4 py-2.5 border border-purple-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <div className="mt-4 p-4 bg-blue-50 rounded-2xl border border-blue-200 space-y-3">
                    <input type="text" placeholder="Card Number" className="w-full px-4 py-2.5 border border-blue-300 rounded-xl text-sm focus:outline-none" />
                    <div className="grid grid-cols-2 gap-3">
                      <input type="text" placeholder="MM/YY" className="px-4 py-2.5 border border-blue-300 rounded-xl text-sm focus:outline-none" />
                      <input type="text" placeholder="CVV" className="px-4 py-2.5 border border-blue-300 rounded-xl text-sm focus:outline-none" />
                    </div>
                    <input type="text" placeholder="Cardholder Name" className="w-full px-4 py-2.5 border border-blue-300 rounded-xl text-sm focus:outline-none" />
                  </div>
                )}

                <div className="flex items-center gap-2 mt-4 p-3 bg-gray-50 rounded-xl">
                  <Lock size={14} className="text-green-600" />
                  <p className="text-xs text-gray-500">Your payment information is encrypted with 256-bit SSL security. We never store your card details.</p>
                </div>

                <div className="flex gap-3 mt-5">
                  <button onClick={() => setStep('address')} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3.5 rounded-2xl text-sm transition-colors">
                    ← Back
                  </button>
                  <button onClick={() => setStep('review')} className="flex-2 flex-1 bg-green-700 hover:bg-green-800 text-white font-bold py-3.5 rounded-2xl text-sm transition-colors">
                    Review Order →
                  </button>
                </div>
              </div>
            )}

            {/* REVIEW STEP */}
            {step === 'review' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-lg font-bold text-gray-800 mb-5">📋 Review Your Order</h2>
                <div className="space-y-3 mb-6">
                  {items.map(item => (
                    <div key={item.product.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <div className="w-12 h-12 bg-green-50 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-700 truncate">{item.product.name}</p>
                        <p className="text-[10px] text-gray-400">{item.product.weight} × {item.quantity}</p>
                      </div>
                      <p className="font-bold text-sm text-green-700 flex-shrink-0">₹{(item.product.price * item.quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                    <p className="text-xs font-bold text-blue-700 mb-2">📍 Delivery Address</p>
                    <p className="text-xs text-gray-600">{address.name}</p>
                    <p className="text-xs text-gray-500">{address.address}</p>
                    <p className="text-xs text-gray-500">{address.city}, {address.state} - {address.pin}</p>
                    <p className="text-xs text-gray-500">{address.phone}</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
                    <p className="text-xs font-bold text-purple-700 mb-2">💳 Payment Method</p>
                    <p className="text-xs text-gray-600 capitalize">{paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod === 'upi' ? `UPI: ${upiId || 'Not specified'}` : paymentMethod === 'netbanking' ? 'Net Banking' : 'Credit/Debit Card'}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep('payment')} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3.5 rounded-2xl text-sm transition-colors">
                    ← Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    className="flex-1 bg-green-700 hover:bg-green-800 text-white font-bold py-3.5 rounded-2xl text-sm transition-colors flex items-center justify-center gap-2"
                  >
                    <Check size={16} /> Place Order (₹{finalTotal.toLocaleString()})
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Summary */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <h3 className="font-bold text-gray-800 text-sm mb-4">Order Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span><span>₹{totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span className={deliveryCharge === 0 ? 'text-green-600 font-medium' : ''}>
                    {deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}
                  </span>
                </div>
                <div className="border-t border-gray-100 pt-2 flex justify-between font-bold">
                  <span>Total</span>
                  <span className="text-green-700">₹{finalTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-xs text-green-800">
              <p className="font-bold mb-1">🌿 MilletMart Promise</p>
              <p>100% satisfaction guaranteed. If you're not happy, we'll make it right — no questions asked.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
