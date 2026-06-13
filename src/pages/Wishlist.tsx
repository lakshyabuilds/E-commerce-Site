import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { items, removeItem, toggleWishlist } = useWishlist();
  const { addItem } = useCart();

  const suggestions = products.filter(p => !items.some(i => i.id === p.id)).slice(0, 4);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-red-600 to-pink-600 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-white font-['Playfair_Display'] flex items-center gap-3">
            <Heart size={28} fill="white" /> My Wishlist
          </h1>
          <p className="text-pink-200 text-sm mt-1">{items.length} saved product{items.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <Heart size={64} className="text-gray-200 mx-auto mb-6" />
            <h2 className="text-xl font-bold text-gray-600 mb-3 font-['Playfair_Display']">Your wishlist is empty</h2>
            <p className="text-gray-400 text-sm mb-8">Discover our healthy millet products and save your favorites!</p>
            <Link to="/shop" className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-bold px-8 py-3 rounded-2xl text-sm transition-colors">
              Browse Products <ArrowRight size={15} />
            </Link>
          </div>
        ) : (
          <div>
            {/* Wishlist Header Actions */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-500">{items.length} item{items.length !== 1 ? 's' : ''} in wishlist</p>
              <div className="flex gap-3">
                <button
                  onClick={() => { items.forEach(p => addItem(p)); }}
                  className="flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white text-sm font-bold px-4 py-2 rounded-xl transition-colors"
                >
                  <ShoppingCart size={14} /> Add All to Cart
                </button>
                <button
                  onClick={() => { items.forEach(p => removeItem(p.id)); }}
                  className="flex items-center gap-2 text-red-400 hover:text-red-600 text-sm font-medium px-3 py-2 rounded-xl hover:bg-red-50 transition-colors"
                >
                  <Trash2 size={14} /> Clear All
                </button>
              </div>
            </div>

            {/* Wishlist Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
              {items.map(product => (
                <div key={product.id} className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow relative">
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="absolute top-2 right-2 z-10 w-8 h-8 bg-red-500 text-white rounded-xl flex items-center justify-center hover:bg-red-600 transition-colors shadow-sm"
                  >
                    <Heart size={14} fill="white" />
                  </button>
                  <Link to={`/product/${product.id}`} className="block">
                    <div className="h-40 bg-gradient-to-br from-green-50 to-amber-50 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={e => {
                          const t = e.target as HTMLImageElement;
                          t.style.display = 'none';
                          t.parentElement!.innerHTML = '<div class="w-full h-full flex items-center justify-center text-5xl">🌾</div>';
                        }}
                      />
                    </div>
                  </Link>
                  <div className="p-3">
                    <Link to={`/product/${product.id}`}>
                      <h3 className="font-semibold text-xs text-gray-800 line-clamp-2 hover:text-green-700 transition-colors mb-1">{product.name}</h3>
                    </Link>
                    <p className="text-[11px] text-gray-400 mb-2">{product.weight}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-sm text-green-700">₹{product.price}</span>
                      <button
                        onClick={() => addItem(product)}
                        className="flex items-center gap-1 bg-green-700 text-white text-[11px] font-bold px-2.5 py-1.5 rounded-lg hover:bg-green-800 transition-colors"
                      >
                        <ShoppingCart size={11} /> Add
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Suggestions */}
            {suggestions.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-5 font-['Playfair_Display']">You Might Also Like</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {suggestions.map(p => <ProductCard key={p.id} product={p} />)}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
