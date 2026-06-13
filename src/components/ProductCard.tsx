import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Star, Eye, Zap } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addItem, isInCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [imgError, setImgError] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    onQuickView?.(product);
  };

  const badgeColors: Record<string, string> = {
    green: 'bg-green-500 text-white',
    blue: 'bg-blue-500 text-white',
    orange: 'bg-orange-500 text-white',
    purple: 'bg-purple-500 text-white',
    yellow: 'bg-amber-400 text-amber-900',
    pink: 'bg-pink-500 text-white',
  };

  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-green-200 flex flex-col">
      {/* Image Container */}
      <Link to={`/product/${product.id}`} className="relative overflow-hidden block flex-shrink-0">
        <div className="aspect-square bg-gradient-to-br from-green-50 to-amber-50 relative">
          {!imgError ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              onError={() => setImgError(true)}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <span className="text-7xl block mb-2">🌾</span>
                <span className="text-xs text-gray-400">{product.name}</span>
              </div>
            </div>
          )}

          {/* Overlay Buttons */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
            <button
              onClick={handleQuickView}
              className="bg-white text-gray-700 hover:bg-green-600 hover:text-white p-2.5 rounded-xl shadow-lg transition-all duration-200 translate-y-2 group-hover:translate-y-0"
              aria-label="Quick view"
            >
              <Eye size={16} />
            </button>
            <button
              onClick={handleWishlist}
              className={`p-2.5 rounded-xl shadow-lg transition-all duration-200 translate-y-2 group-hover:translate-y-0 delay-75 ${
                isWishlisted(product.id)
                  ? 'bg-red-500 text-white'
                  : 'bg-white text-gray-700 hover:bg-red-500 hover:text-white'
              }`}
              aria-label="Add to wishlist"
            >
              <Heart size={16} fill={isWishlisted(product.id) ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
            {product.badge && (
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${badgeColors[product.badgeColor || 'green'] || badgeColors.green}`}>
                {product.badge}
              </span>
            )}
            {product.discount > 0 && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-500 text-white">
                -{product.discount}%
              </span>
            )}
          </div>

          {/* Wishlist Corner Button (mobile-visible) */}
          <button
            onClick={handleWishlist}
            className={`absolute top-2.5 right-2.5 p-1.5 rounded-xl shadow-md transition-all duration-200 md:hidden ${
              isWishlisted(product.id) ? 'bg-red-500 text-white' : 'bg-white text-gray-500'
            }`}
            aria-label="Wishlist"
          >
            <Heart size={14} fill={isWishlisted(product.id) ? 'currentColor' : 'none'} />
          </button>
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-[10px] text-green-600 font-semibold uppercase tracking-wider mb-1">{product.brand}</p>

        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-semibold text-gray-800 hover:text-green-700 transition-colors leading-snug mb-1 line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <p className="text-[11px] text-gray-400 mb-2">{product.weight} · {product.ageGroup}</p>

        {/* Stars */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[1, 2, 3, 4, 5].map(star => (
              <Star
                key={star}
                size={11}
                className={star <= Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}
              />
            ))}
          </div>
          <span className="text-[11px] text-gray-500 font-medium">{product.rating}</span>
          <span className="text-[11px] text-gray-400">({product.reviews.toLocaleString()})</span>
        </div>

        {/* Highlights */}
        <div className="flex flex-wrap gap-1 mb-3">
          {product.nutritionHighlights.slice(0, 3).map(hl => (
            <span key={hl} className="text-[9px] bg-green-50 text-green-700 px-1.5 py-0.5 rounded-full border border-green-100">
              {hl}
            </span>
          ))}
        </div>

        {/* Price & Cart */}
        <div className="mt-auto flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-bold text-green-700">₹{product.price.toLocaleString()}</span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
              )}
            </div>
            <p className="text-[10px] text-gray-400">incl. all taxes</p>
          </div>

          <button
            onClick={handleAddToCart}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 flex-shrink-0 ${
              added
                ? 'bg-green-600 text-white scale-95'
                : isInCart(product.id)
                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                : 'bg-green-700 text-white hover:bg-green-800 active:scale-95'
            }`}
          >
            {added ? (
              <><Zap size={13} /> Added!</>
            ) : isInCart(product.id) ? (
              <><ShoppingCart size={13} /> In Cart</>
            ) : (
              <><ShoppingCart size={13} /> Add</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
