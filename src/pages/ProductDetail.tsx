import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart, Minus, Plus, Check, ArrowLeft, Share2, Shield, Truck, RotateCcw, ChevronDown } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { reviews } from '../data/reviews';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === Number(id));
  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState('description');
  const [imgError, setImgError] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4">
        <span className="text-6xl">😔</span>
        <h2 className="text-2xl font-bold text-gray-700">Product not found</h2>
        <Link to="/shop" className="bg-green-700 text-white px-6 py-2.5 rounded-xl text-sm hover:bg-green-800 transition-colors">
          Back to Shop
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const productReviews = reviews.filter(r => r.productId === product.id);

  const faqs = [
    { q: `Is ${product.name} suitable for ${product.ageGroup}?`, a: `Yes! ${product.name} is specifically formulated for ${product.ageGroup}. Always consult your pediatrician or nutritionist for personalized advice.` },
    { q: 'Are there any allergens I should know about?', a: `Please check the full ingredient list carefully. This product may contain: ${product.ingredients.includes('Milk') ? 'Milk, ' : ''}${product.ingredients.includes('Wheat') ? 'Wheat/Gluten, ' : ''}${product.ingredients.includes('Oat') ? 'Oats, ' : ''}Soy. Made in a facility that processes tree nuts.` },
    { q: 'How should I store this product?', a: 'Store in a cool, dry place away from direct sunlight. Once opened, transfer to an airtight container. Consume within 30 days of opening for best freshness.' },
    { q: 'Is this product FSSAI certified?', a: 'Yes, all MilletMart products are manufactured in FSSAI-licensed facilities (License No. 10019022003754) and comply with all Indian food safety regulations.' },
  ];

  const badgeColors: Record<string, string> = {
    green: 'bg-green-500 text-white', blue: 'bg-blue-500 text-white',
    orange: 'bg-orange-500 text-white', purple: 'bg-purple-500 text-white',
    yellow: 'bg-amber-400 text-amber-900', pink: 'bg-pink-500 text-white',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-gray-500">
          <Link to="/" className="hover:text-green-700">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-green-700">Shop</Link>
          <span>/</span>
          <Link to={`/shop?cat=${product.category}`} className="hover:text-green-700 capitalize">
            {product.category.replace(/-/g, ' ')}
          </Link>
          <span>/</span>
          <span className="text-gray-800 font-medium truncate max-w-[200px]">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-green-700 mb-6 transition-colors">
          <ArrowLeft size={15} /> Back to Shop
        </Link>

        {/* Product Main Section */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-12">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-green-50 to-amber-50 rounded-3xl overflow-hidden shadow-sm">
              {!imgError ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-9xl">🌾</span>
                </div>
              )}
            </div>
            {product.badge && (
              <span className={`absolute top-4 left-4 text-xs font-bold px-3 py-1.5 rounded-full ${badgeColors[product.badgeColor || 'green']}`}>
                {product.badge}
              </span>
            )}
            {product.discount > 0 && (
              <span className="absolute top-4 right-4 text-xs font-bold px-3 py-1.5 rounded-full bg-red-500 text-white">
                -{product.discount}% OFF
              </span>
            )}
          </div>

          {/* Product Info */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold text-green-600 uppercase tracking-widest">{product.brand}</span>
              {product.bestseller && <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-bold">🏆 Bestseller</span>}
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 font-['Playfair_Display'] leading-tight">{product.name}</h1>
            <p className="text-sm text-gray-400 mb-4">{product.weight} · For {product.ageGroup}</p>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={16} className={s <= Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'} />
                ))}
              </div>
              <span className="text-sm text-gray-700 font-medium">{product.rating}/5</span>
              <span className="text-sm text-gray-400">({product.reviews.toLocaleString()} verified reviews)</span>
            </div>

            {/* Short Description */}
            <p className="text-gray-600 text-sm leading-relaxed mb-5">{product.description}</p>

            {/* Nutrition Highlights */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              {product.nutritionHighlights.map(hl => (
                <div key={hl} className="bg-green-50 border border-green-100 rounded-xl p-2.5 text-center">
                  <span className="text-[10px] font-semibold text-green-700">{hl}</span>
                </div>
              ))}
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-black text-green-700">₹{product.price.toLocaleString()}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-base text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                  <span className="bg-red-100 text-red-600 text-sm font-bold px-3 py-1 rounded-full">Save ₹{product.originalPrice - product.price}</span>
                </>
              )}
            </div>
            <p className="text-xs text-gray-400 -mt-4 mb-5">Inclusive of all taxes | Free delivery on orders above ₹499</p>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-5">
              <span className="text-sm font-medium text-gray-700">Quantity:</span>
              <div className="flex items-center border border-gray-200 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="px-4 py-3 hover:bg-gray-100 transition-colors"
                >
                  <Minus size={15} />
                </button>
                <span className="px-5 py-3 text-sm font-bold border-x border-gray-200 min-w-[50px] text-center">{qty}</span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  className="px-4 py-3 hover:bg-gray-100 transition-colors"
                >
                  <Plus size={15} />
                </button>
              </div>
              <span className="text-xs text-green-600 font-medium">✅ In Stock</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm transition-all duration-200 ${
                  added ? 'bg-green-600 text-white' : 'bg-green-700 hover:bg-green-800 text-white hover:shadow-lg active:scale-[0.98]'
                }`}
              >
                {added ? <><Check size={17} /> Added to Cart!</> : <><ShoppingCart size={17} /> Add to Cart</>}
              </button>
              <button
                onClick={() => { addItem(product, qty); }}
                className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm bg-amber-400 hover:bg-amber-500 text-green-900 transition-all hover:shadow-lg active:scale-[0.98]"
              >
                Buy Now
              </button>
              <button
                onClick={() => toggleWishlist(product)}
                className={`p-3.5 rounded-2xl border-2 transition-all ${
                  isWishlisted(product.id) ? 'border-red-300 bg-red-50 text-red-500' : 'border-gray-200 text-gray-400 hover:border-red-300 hover:text-red-400'
                }`}
                aria-label="Wishlist"
              >
                <Heart size={20} fill={isWishlisted(product.id) ? 'currentColor' : 'none'} />
              </button>
              <button className="p-3.5 rounded-2xl border-2 border-gray-200 text-gray-400 hover:border-gray-300 transition-all" aria-label="Share">
                <Share2 size={20} />
              </button>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: <Shield size={16} className="text-green-600" />, label: '100% Safe', sub: 'FSSAI Certified' },
                { icon: <Truck size={16} className="text-blue-600" />, label: 'Fast Delivery', sub: 'Free on ₹499+' },
                { icon: <RotateCcw size={16} className="text-orange-500" />, label: 'Easy Returns', sub: '7-day policy' },
              ].map(item => (
                <div key={item.label} className="bg-gray-50 rounded-xl p-3 text-center">
                  <div className="flex justify-center mb-1">{item.icon}</div>
                  <p className="text-xs font-semibold text-gray-700">{item.label}</p>
                  <p className="text-[10px] text-gray-400">{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 mb-12 overflow-hidden">
          <div className="flex border-b border-gray-100 overflow-x-auto">
            {['description', 'ingredients', 'nutrition', 'reviews', 'faqs'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-shrink-0 px-6 py-4 text-sm font-semibold capitalize transition-colors ${
                  activeTab === tab
                    ? 'border-b-2 border-green-600 text-green-700 bg-green-50/50'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab === 'faqs' ? 'FAQs' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                {tab === 'reviews' && ` (${productReviews.length})`}
              </button>
            ))}
          </div>

          <div className="p-6 md:p-8">
            {activeTab === 'description' && (
              <div>
                <div className="prose prose-sm max-w-none text-gray-600 leading-relaxed mb-6 whitespace-pre-line text-sm">
                  {product.longDescription}
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <h4 className="font-bold text-gray-800 mb-3 text-sm">Key Benefits</h4>
                    <div className="space-y-2">
                      {product.benefits.map(b => (
                        <div key={b} className="flex items-center gap-2 text-sm text-gray-600">
                          <Check size={14} className="text-green-500 flex-shrink-0" /> {b}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 mb-3 text-sm">Nutrition Highlights</h4>
                    <div className="space-y-2">
                      {product.nutritionHighlights.map(nh => (
                        <div key={nh} className="flex items-center gap-2 text-sm text-gray-600">
                          <span className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></span> {nh}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'ingredients' && (
              <div>
                <h4 className="font-bold text-gray-800 mb-3 text-sm">Full Ingredient List</h4>
                <p className="text-sm text-gray-600 leading-relaxed p-4 bg-gray-50 rounded-2xl border border-gray-100">{product.ingredients}</p>
                <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-2xl">
                  <p className="text-xs text-amber-800 font-medium">⚠️ Allergen Information: Please read the ingredient list carefully if you have food allergies. Manufactured in a facility that may process nuts, dairy, and gluten.</p>
                </div>
              </div>
            )}

            {activeTab === 'nutrition' && (
              <div>
                <h4 className="font-bold text-gray-800 mb-4 text-sm">Directions for Use</h4>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">{product.directions}</p>
                <div className="bg-green-50 border border-green-100 rounded-2xl p-5">
                  <h5 className="font-bold text-green-800 text-sm mb-3">Nutritional Highlights per Serving</h5>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {product.nutritionHighlights.map((nh, i) => (
                      <div key={i} className="bg-white rounded-xl p-3 text-center shadow-sm">
                        <p className="text-[11px] font-semibold text-green-700">{nh}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div className="flex items-center gap-6 mb-8">
                  <div className="text-center">
                    <div className="text-5xl font-black text-green-700">{product.rating}</div>
                    <div className="flex justify-center my-2">
                      {[1,2,3,4,5].map(s => <Star key={s} size={16} className={s <= Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'} />)}
                    </div>
                    <p className="text-xs text-gray-400">{product.reviews.toLocaleString()} reviews</p>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5,4,3,2,1].map(star => {
                      const pct = star === 5 ? 72 : star === 4 ? 18 : star === 3 ? 6 : star === 2 ? 3 : 1;
                      return (
                        <div key={star} className="flex items-center gap-3 text-xs">
                          <span className="w-4 text-right text-gray-500">{star}</span>
                          <Star size={11} className="text-amber-400 fill-amber-400 flex-shrink-0" />
                          <div className="flex-1 bg-gray-100 rounded-full h-2">
                            <div className="bg-amber-400 h-2 rounded-full" style={{ width: `${pct}%` }}></div>
                          </div>
                          <span className="text-gray-400 w-8">{pct}%</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {productReviews.length > 0 ? (
                  <div className="space-y-5">
                    {productReviews.map(review => (
                      <div key={review.id} className="border-b border-gray-100 pb-5 last:border-0">
                        <div className="flex items-start gap-3 mb-2">
                          <div className="w-9 h-9 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                            {review.avatar}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <p className="font-semibold text-sm text-gray-800">{review.author}</p>
                              {review.verified && <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full">✅ Verified</span>}
                              <span className="text-[11px] text-gray-400">{review.date}</span>
                            </div>
                            <div className="flex mt-0.5">
                              {[1,2,3,4,5].map(s => <Star key={s} size={11} className={s <= review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'} />)}
                            </div>
                          </div>
                        </div>
                        <h5 className="font-semibold text-gray-700 text-sm mb-1">"{review.title}"</h5>
                        <p className="text-gray-500 text-xs leading-relaxed">{review.content}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-10 text-gray-400 text-sm">No specific reviews for this product yet. <Link to="/shop" className="text-green-600 hover:underline">Back to shop</Link></div>
                )}
              </div>
            )}

            {activeTab === 'faqs' && (
              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <div key={i} className="border border-gray-100 rounded-2xl overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between px-5 py-4 text-left text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      {faq.q}
                      <ChevronDown size={16} className={`text-gray-400 flex-shrink-0 ml-2 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                    </button>
                    {openFaq === i && (
                      <div className="px-5 pb-4 text-sm text-gray-500 leading-relaxed border-t border-gray-100 pt-3 bg-gray-50">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6 font-['Playfair_Display']">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
