import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag, Shield, Truck, RotateCcw, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const PROMO_CODES: Record<string, number> = {
  'MILLET10': 10,
  'HEALTH20': 20,
  'FIRST15': 15,
  'WELCOME5': 5,
};

export default function Cart() {
  const { items, totalPrice, updateQuantity, removeItem, clearCart } = useCart();
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  const discount = appliedPromo ? PROMO_CODES[appliedPromo] : 0;
  const deliveryCharge = totalPrice >= 499 ? 0 : 49;
  const discountAmount = Math.round((totalPrice * discount) / 100);
  const finalTotal = totalPrice - discountAmount + deliveryCharge;

  const applyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    const code = promoCode.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoSuccess(`🎉 "${code}" applied! You save ${PROMO_CODES[code]}%`);
    } else {
      setPromoError('Invalid promo code. Try MILLET10, HEALTH20, or FIRST15');
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 py-20 text-center">
        <div className="text-8xl mb-6">🛒</div>
        <h2 className="text-2xl font-bold text-gray-700 mb-3 font-['Playfair_Display']">Your cart is empty</h2>
        <p className="text-gray-400 mb-8 max-w-sm text-sm">Looks like you haven't added any products yet. Discover our range of premium millet products!</p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-bold px-8 py-3.5 rounded-2xl text-sm transition-colors"
        >
          <ShoppingBag size={16} /> Start Shopping
        </Link>
        <div className="mt-10 grid grid-cols-3 gap-6 max-w-sm">
          {['🌾 Multigrain Foods', '👶 Baby Foods', '💪 Health Drinks'].map(cat => (
            <div key={cat} className="text-center text-xs text-gray-400">{cat}</div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-gray-800 font-['Playfair_Display']">Shopping Cart</h1>
            <p className="text-sm text-gray-400 mt-0.5">{items.length} item{items.length !== 1 ? 's' : ''} in your cart</p>
          </div>
          <button
            onClick={clearCart}
            className="text-xs text-red-400 hover:text-red-600 flex items-center gap-1.5 transition-colors"
          >
            <Trash2 size={13} /> Clear All
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <div key={item.product.id} className="bg-white rounded-2xl p-4 md:p-5 shadow-sm border border-gray-100 flex gap-4">
                {/* Image */}
                <Link to={`/product/${item.product.id}`} className="flex-shrink-0">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden bg-green-50">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                      onError={e => {
                        const t = e.target as HTMLImageElement;
                        t.style.display = 'none';
                        t.parentElement!.innerHTML = '<div class="w-full h-full flex items-center justify-center text-3xl">🌾</div>';
                      }}
                    />
                  </div>
                </Link>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] text-green-600 font-bold uppercase mb-0.5">{item.product.brand}</p>
                      <Link to={`/product/${item.product.id}`}>
                        <h3 className="font-semibold text-sm text-gray-800 hover:text-green-700 transition-colors line-clamp-2 leading-snug">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-xs text-gray-400 mt-0.5">{item.product.weight}</p>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0"
                      aria-label="Remove"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3 gap-2 flex-wrap">
                    {/* Qty Control */}
                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="px-2.5 py-1.5 hover:bg-gray-100 transition-colors"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="px-3 py-1.5 text-sm font-bold border-x border-gray-200 min-w-[36px] text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="px-2.5 py-1.5 hover:bg-gray-100 transition-colors"
                      >
                        <Plus size={13} />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="font-bold text-green-700 text-base">₹{(item.product.price * item.quantity).toLocaleString()}</p>
                      {item.quantity > 1 && (
                        <p className="text-[11px] text-gray-400">₹{item.product.price} × {item.quantity}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Continue Shopping */}
            <div className="mt-4">
              <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-green-600 hover:text-green-800 font-medium transition-colors">
                ← Continue Shopping
              </Link>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-3 gap-3 mt-6">
              {[
                { icon: <Truck size={18} className="text-blue-600" />, text: totalPrice >= 499 ? 'Free Delivery Applied! 🎉' : `Add ₹${499 - totalPrice} more for free delivery` },
                { icon: <Shield size={18} className="text-green-600" />, text: 'Secure Checkout' },
                { icon: <RotateCcw size={18} className="text-orange-500" />, text: '7-Day Easy Returns' },
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-3 flex flex-col items-center text-center gap-2 border border-gray-100 shadow-sm">
                  {item.icon}
                  <p className="text-[10px] text-gray-500 font-medium leading-tight">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-4">
            {/* Promo Code */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 text-sm mb-3 flex items-center gap-2">
                <Tag size={15} className="text-green-600" /> Promo Code
              </h3>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={e => setPromoCode(e.target.value.toUpperCase())}
                  placeholder="Enter code..."
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 uppercase"
                />
                <button
                  onClick={applyPromo}
                  className="bg-green-700 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-green-800 transition-colors"
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-red-500 text-xs mt-2">{promoError}</p>}
              {promoSuccess && <p className="text-green-600 text-xs mt-2">{promoSuccess}</p>}
              <div className="flex flex-wrap gap-2 mt-3">
                {['MILLET10', 'FIRST15', 'HEALTH20'].map(code => (
                  <button
                    key={code}
                    onClick={() => { setPromoCode(code); }}
                    className="text-[10px] bg-green-50 text-green-700 px-2 py-1 rounded-lg border border-green-200 hover:bg-green-100 transition-colors font-mono"
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Summary */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-800 text-sm mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
                  <span className="font-medium">₹{totalPrice.toLocaleString()}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Promo Discount ({discount}%)</span>
                    <span className="font-medium">-₹{discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span className={`font-medium ${deliveryCharge === 0 ? 'text-green-600' : ''}`}>
                    {deliveryCharge === 0 ? 'FREE 🎉' : `₹${deliveryCharge}`}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>GST (included)</span>
                  <span className="font-medium text-gray-400 text-xs">Incl. in price</span>
                </div>
                <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-base">
                  <span>Total</span>
                  <span className="text-green-700">₹{finalTotal.toLocaleString()}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-2.5 text-center text-xs text-green-700 font-medium">
                    🎉 You're saving ₹{discountAmount.toLocaleString()} on this order!
                  </div>
                )}
              </div>

              <Link
                to="/checkout"
                className="mt-5 w-full flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white font-bold py-3.5 rounded-2xl text-sm transition-all hover:shadow-lg active:scale-[0.98]"
              >
                Proceed to Checkout <ArrowRight size={16} />
              </Link>

              {/* Payment Icons */}
              <div className="mt-4 text-center">
                <p className="text-[10px] text-gray-400 mb-2">Secure payment powered by</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {['💳 Visa', '💳 Mastercard', '📱 UPI', '🏦 Net Banking', '💵 COD'].map(m => (
                    <span key={m} className="text-[10px] bg-gray-100 text-gray-500 px-2 py-1 rounded-md">{m}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* You Save Banner */}
            {totalPrice >= 499 ? (
              <div className="bg-green-600 text-white rounded-2xl p-4 text-center text-sm font-medium">
                ✅ You qualify for free delivery!
              </div>
            ) : (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-center">
                <p className="text-amber-800 text-xs font-medium">
                  Add ₹{(499 - totalPrice).toLocaleString()} more to get <strong>FREE delivery!</strong>
                </p>
                <Link to="/shop" className="mt-2 text-xs text-amber-700 hover:text-amber-900 font-semibold flex items-center justify-center gap-1">
                  Add More Items <ChevronRight size={12} />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
