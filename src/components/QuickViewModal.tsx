import { useState } from 'react';
import { X, Star, ShoppingCart, Heart, Minus, Plus, Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

interface Props {
  product: Product;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: Props) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const handleAddToCart = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-gray-500 transition-colors"
        >
          <X size={18} />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Image */}
          <div className="relative bg-gradient-to-br from-green-50 to-amber-50 rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none overflow-hidden aspect-square">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={e => {
                const t = e.target as HTMLImageElement;
                t.style.display = 'none';
                const p = t.parentElement!;
                p.innerHTML = '<div class="w-full h-full flex items-center justify-center text-8xl">🌾</div>';
              }}
            />
            {product.badge && (
              <span className={`absolute top-3 left-3 text-xs font-bold px-3 py-1 rounded-full ${
                { green: 'bg-green-500 text-white', blue: 'bg-blue-500 text-white', orange: 'bg-orange-500 text-white',
                  purple: 'bg-purple-500 text-white', yellow: 'bg-amber-400 text-amber-900', pink: 'bg-pink-500 text-white' }[product.badgeColor || 'green']
              }`}>
                {product.badge}
              </span>
            )}
          </div>

          {/* Info */}
          <div className="p-6 md:p-8 flex flex-col">
            <p className="text-xs text-green-600 font-bold uppercase tracking-widest mb-1">{product.brand}</p>
            <h2 className="text-xl font-bold text-gray-800 mb-1 font-['Playfair_Display']">{product.name}</h2>
            <p className="text-xs text-gray-400 mb-3">{product.weight} · {product.ageGroup}</p>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={13} className={s <= Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'} />
                ))}
              </div>
              <span className="text-xs text-gray-600">{product.rating} ({product.reviews.toLocaleString()} reviews)</span>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed mb-4">{product.description}</p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-2 mb-5">
              {product.nutritionHighlights.slice(0, 4).map(hl => (
                <div key={hl} className="flex items-center gap-1.5 text-xs text-green-700">
                  <Check size={12} className="text-green-500 flex-shrink-0" /> {hl}
                </div>
              ))}
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-2 mb-5">
              <span className="text-2xl font-black text-green-700">₹{product.price.toLocaleString()}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-sm text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                  <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-bold">{product.discount}% OFF</span>
                </>
              )}
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-3 mb-5">
              <span className="text-sm text-gray-600 font-medium">Qty:</span>
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-2 hover:bg-gray-100 transition-colors">
                  <Minus size={14} />
                </button>
                <span className="px-4 py-2 text-sm font-semibold min-w-[40px] text-center border-x border-gray-200">{qty}</span>
                <button onClick={() => setQty(q => q + 1)} className="px-3 py-2 hover:bg-gray-100 transition-colors">
                  <Plus size={14} />
                </button>
              </div>
              <span className="text-xs text-gray-400">In Stock ✅</span>
            </div>

            {/* Buttons */}
            <div className="flex gap-2 mb-4">
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
                  added ? 'bg-green-600 text-white' : 'bg-green-700 hover:bg-green-800 text-white'
                }`}
              >
                {added ? <><Check size={16} /> Added to Cart!</> : <><ShoppingCart size={16} /> Add to Cart</>}
              </button>
              <button
                onClick={() => toggleWishlist(product)}
                className={`p-3 rounded-xl border transition-colors ${
                  isWishlisted(product.id) ? 'border-red-300 bg-red-50 text-red-500' : 'border-gray-200 text-gray-500 hover:border-red-300 hover:text-red-500'
                }`}
              >
                <Heart size={18} fill={isWishlisted(product.id) ? 'currentColor' : 'none'} />
              </button>
            </div>

            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="flex items-center justify-center gap-1.5 text-green-600 hover:text-green-800 text-sm font-semibold underline underline-offset-4"
            >
              View Full Details <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
