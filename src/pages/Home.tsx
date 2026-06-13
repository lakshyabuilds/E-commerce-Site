import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, Truck, Award, Leaf, ChevronLeft, ChevronRight, Play, Check } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { reviews } from '../data/reviews';
import { Product } from '../types';
import QuickViewModal from '../components/QuickViewModal';

const heroSlides = [
  {
    headline: 'Ancient Grains,\nModern Nutrition',
    subheadline: 'Premium Millet Products for Every Stage of Life',
    description: "From baby's first cereal to senior vitality formulas — we craft nutrition from India's most powerful supergrains.",
    cta: 'Shop Now',
    ctaLink: '/shop',
    badge: '🏆 Award-Winning Nutrition',
    bg: 'from-green-900 via-green-800 to-emerald-900',
    img: '/images/hero-bg.jpg',
    accent: 'amber',
  },
  {
    headline: 'Fuel Your\nFamily\'s Growth',
    subheadline: 'Trusted by 5,00,000+ Indian Families',
    description: 'KidGrow Multigrain Cereal: 16 vitamins & minerals, real milk & fruit extracts. The breakfast your kids will love and you can trust.',
    cta: 'Shop Kids Nutrition',
    ctaLink: '/shop?cat=kids-nutrition',
    badge: '👶 Pediatrician Recommended',
    bg: 'from-blue-900 via-blue-800 to-indigo-900',
    img: '/images/product-5.jpg',
    accent: 'yellow',
  },
  {
    headline: 'Power Your\nActive Lifestyle',
    subheadline: 'Plant-Based Energy from Ancient Grains',
    description: 'Millet Power Energy Bars & Bajra Vitality Drink Mix — clean fuel without compromise. No refined sugar, no artificial additives.',
    cta: 'Shop Health Products',
    ctaLink: '/shop?cat=health-drinks',
    badge: '💪 Sports Nutrition',
    bg: 'from-purple-900 via-purple-800 to-violet-900',
    img: '/images/product-3.jpg',
    accent: 'amber',
  }
];

const stats = [
  { number: '5L+', label: 'Happy Families', icon: '👨‍👩‍👧‍👦' },
  { number: '50+', label: 'Nutritional Products', icon: '🌾' },
  { number: '16', label: 'Vitamins & Minerals', icon: '💊' },
  { number: '100%', label: 'Natural Ingredients', icon: '🌿' },
];

const whyUs = [
  {
    icon: '🌿',
    title: 'Farm-to-Table Freshness',
    description: 'We partner directly with 1,200+ certified organic farmers across India — ensuring the freshest, most nutritious millets with full traceability.',
    color: 'from-green-50 to-emerald-50 border-green-200',
    iconBg: 'bg-green-100'
  },
  {
    icon: '🔬',
    title: 'Science-Backed Nutrition',
    description: 'Our products are developed by a team of nutritionists, food scientists, and pediatricians — every formulation is clinically reviewed for safety and efficacy.',
    color: 'from-blue-50 to-indigo-50 border-blue-200',
    iconBg: 'bg-blue-100'
  },
  {
    icon: '🏆',
    title: 'Award-Winning Quality',
    description: 'Winner of multiple national nutrition awards including the Economic Times Nutrition & Wellness Award 2024. FSSAI certified, ISO 22000:2018 compliant.',
    color: 'from-amber-50 to-yellow-50 border-amber-200',
    iconBg: 'bg-amber-100'
  },
  {
    icon: '♻️',
    title: 'Sustainable & Ethical',
    description: 'Millets use 70% less water than rice and wheat. Our packaging is 90% recyclable. We\'re carbon-neutral in all our manufacturing facilities.',
    color: 'from-purple-50 to-pink-50 border-purple-200',
    iconBg: 'bg-purple-100'
  },
];

const milletGuide = [
  { name: 'Pearl Millet (Bajra)', benefits: 'Iron, Magnesium, Prebiotic Fiber', bestFor: 'Anemia, Heart Health', icon: '🟤', color: 'bg-amber-50 border-amber-200' },
  { name: 'Finger Millet (Ragi)', benefits: 'Highest Natural Calcium, Methionine', bestFor: 'Babies, Bone Health', icon: '🤎', color: 'bg-orange-50 border-orange-200' },
  { name: 'Sorghum (Jowar)', benefits: 'Antioxidants, Gluten-Free, B Vitamins', bestFor: 'Celiac, Gut Health', icon: '🌾', color: 'bg-yellow-50 border-yellow-200' },
  { name: 'Foxtail Millet', benefits: 'Blood Sugar Control, Protein', bestFor: 'Diabetes, Weight Loss', icon: '🟡', color: 'bg-green-50 border-green-200' },
  { name: 'Little Millet (Samai)', benefits: 'Zinc, B Vitamins, Easy Digestion', bestFor: 'Toddlers, Detox', icon: '⚪', color: 'bg-blue-50 border-blue-200' },
  { name: 'Barnyard Millet', benefits: 'Highest Fiber, Iron, Low GI', bestFor: 'Fasting, Diabetics', icon: '🟢', color: 'bg-teal-50 border-teal-200' },
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const featuredProducts = products.filter(p => p.featured);
  const bestsellerProducts = products.filter(p => p.bestseller);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(s => (s + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[currentSlide];

  return (
    <div className="min-h-screen">
      {/* ══════════════════ HERO SECTION ══════════════════ */}
      <section className={`relative min-h-[70vh] md:min-h-[85vh] bg-gradient-to-br ${slide.bg} overflow-hidden transition-all duration-700`}>
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={slide.img}
            alt="Hero"
            className="w-full h-full object-cover opacity-20 transition-opacity duration-700"
          />
          <div className={`absolute inset-0 bg-gradient-to-br ${slide.bg} opacity-80`}></div>
        </div>

        {/* Decorative Circles */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/5 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-white/5 rounded-full blur-2xl"></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1 text-center md:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium mb-6 border border-white/20">
              <span>{slide.badge}</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4 font-['Playfair_Display'] whitespace-pre-line">
              {slide.headline}
            </h1>
            <p className="text-lg md:text-xl text-amber-300 font-medium mb-3">{slide.subheadline}</p>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl mb-8">{slide.description}</p>

            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <Link
                to={slide.ctaLink}
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-green-900 font-bold px-7 py-3.5 rounded-2xl text-base transition-all duration-200 hover:shadow-lg hover:shadow-amber-500/30 hover:-translate-y-0.5"
              >
                {slide.cta} <ArrowRight size={18} />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 border-2 border-white/30 hover:border-white/60 text-white font-medium px-7 py-3.5 rounded-2xl text-base transition-all duration-200 hover:bg-white/10"
              >
                <Play size={16} /> Our Story
              </Link>
            </div>

            {/* Quick Trust Badges */}
            <div className="flex flex-wrap gap-4 mt-8 justify-center md:justify-start">
              {['✅ FSSAI Certified', '🌿 100% Natural', '🚚 Free Delivery ₹499+', '🔒 Secure Payment'].map(b => (
                <span key={b} className="text-xs text-gray-300 flex items-center gap-1">{b}</span>
              ))}
            </div>
          </div>

          {/* Hero Image Side */}
          <div className="flex-shrink-0 hidden md:block">
            <div className="relative w-80 h-80 lg:w-96 lg:h-96">
              <div className="absolute inset-0 bg-white/10 rounded-3xl backdrop-blur-sm border border-white/20"></div>
              <img
                src={slide.img}
                alt={slide.headline}
                className="w-full h-full object-cover rounded-3xl opacity-80"
              />
            </div>
          </div>
        </div>

        {/* Slide Controls */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 z-10">
          <button
            onClick={() => setCurrentSlide(s => (s - 1 + heroSlides.length) % heroSlides.length)}
            className="w-8 h-8 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors border border-white/20"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="flex gap-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`transition-all duration-300 rounded-full ${i === currentSlide ? 'w-8 h-2.5 bg-amber-400' : 'w-2.5 h-2.5 bg-white/40'}`}
              />
            ))}
          </div>
          <button
            onClick={() => setCurrentSlide(s => (s + 1) % heroSlides.length)}
            className="w-8 h-8 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors border border-white/20"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </section>

      {/* ══════════════════ TRUST BAR ══════════════════ */}
      <section className="bg-green-700 py-4 overflow-hidden">
        <div className="flex animate-[marquee_30s_linear_infinite] whitespace-nowrap gap-8 px-8">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 flex-shrink-0">
              {['🌾 100% Whole Grain', '✅ FSSAI Certified', '🚚 Free Delivery on ₹499+', '🔒 100% Secure Payment', '♻️ Eco-Friendly Packaging', '🏆 Award-Winning Quality', '🌿 No Preservatives', '💯 No Artificial Colors', '👨‍⚕️ Nutritionist Approved'].map(item => (
                <span key={item} className="text-white text-sm font-medium px-4 border-r border-green-600 last:border-0">{item}</span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════ STATS ══════════════════ */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-black text-green-700 font-['Playfair_Display']">{stat.number}</div>
                <div className="text-sm text-gray-500 font-medium mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ CATEGORIES ══════════════════ */}
      <section className="py-16 px-4 bg-gradient-to-b from-white to-green-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-green-600 uppercase tracking-widest">Shop by Category</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 font-['Playfair_Display']">Find Your Perfect Nutrition</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm">From baby's first food to senior wellness — we have millet-powered nutrition for every member of your family.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
            {categories.filter(c => c.id !== 'all').map((cat) => (
              <Link
                key={cat.id}
                to={`/shop?cat=${cat.id}`}
                className="group bg-white rounded-2xl p-5 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-gray-100 hover:border-green-200"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">{cat.icon}</div>
                <h3 className="font-semibold text-sm text-gray-800 group-hover:text-green-700 transition-colors">{cat.name}</h3>
                <p className="text-[11px] text-gray-400 mt-1">{cat.count} Products</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ FEATURED PRODUCTS ══════════════════ */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold text-green-600 uppercase tracking-widest">Handpicked for You</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 font-['Playfair_Display']">Featured Products</h2>
            </div>
            <Link to="/shop" className="inline-flex items-center gap-1.5 text-green-600 hover:text-green-800 font-semibold text-sm group">
              View All Products <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.slice(0, 8).map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ PROMO BANNER ══════════════════ */}
      <section className="py-10 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">
          <div className="relative overflow-hidden bg-gradient-to-br from-green-600 to-green-800 rounded-3xl p-8 text-white">
            <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>
            <span className="text-4xl mb-4 block">👶</span>
            <h3 className="text-2xl font-bold mb-2 font-['Playfair_Display']">Baby & Toddler Range</h3>
            <p className="text-green-100 text-sm mb-5 leading-relaxed">Specially formulated for tiny tummies. No salt, no sugar, no preservatives — just pure millet nutrition crafted by pediatric dietitians.</p>
            <div className="flex flex-col gap-2 mb-5">
              {['Ragi Bliss Baby Cereal (6m+)', 'Little Millet Toddler Puffs', 'Multigrain Stage 2 Mix'].map(item => (
                <div key={item} className="flex items-center gap-2 text-green-100 text-sm">
                  <Check size={14} className="text-amber-400 flex-shrink-0" /> {item}
                </div>
              ))}
            </div>
            <Link to="/shop?cat=baby-foods" className="inline-flex items-center gap-2 bg-white text-green-700 font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-green-50 transition-colors">
              Shop Baby Foods <ArrowRight size={15} />
            </Link>
          </div>

          <div className="relative overflow-hidden bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl p-8 text-white">
            <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>
            <span className="text-4xl mb-4 block">🏃‍♂️</span>
            <h3 className="text-2xl font-bold mb-2 font-['Playfair_Display']">Active & Sports Nutrition</h3>
            <p className="text-orange-100 text-sm mb-5 leading-relaxed">Power your performance with plant-based millet nutrition. 20g protein per serving, no artificial sweeteners, vegan certified.</p>
            <div className="flex flex-col gap-2 mb-5">
              {['Foxtail Millet Protein Blend', 'Millet Power Energy Bars (12-pack)', 'Bajra Vitality Drink Mix'].map(item => (
                <div key={item} className="flex items-center gap-2 text-orange-100 text-sm">
                  <Check size={14} className="text-white flex-shrink-0" /> {item}
                </div>
              ))}
            </div>
            <Link to="/shop?cat=health-drinks" className="inline-flex items-center gap-2 bg-white text-orange-700 font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-orange-50 transition-colors">
              Shop Sports Nutrition <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════ BESTSELLERS ══════════════════ */}
      <section className="py-16 px-4 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">Community Favorites</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 font-['Playfair_Display']">🏆 Bestsellers</h2>
            </div>
            <Link to="/shop" className="inline-flex items-center gap-1.5 text-green-600 hover:text-green-800 font-semibold text-sm group">
              View All <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {bestsellerProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ MILLET GUIDE ══════════════════ */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-green-600 uppercase tracking-widest">Know Your Supergrains</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 font-['Playfair_Display']">The Millet Family</h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto text-sm">India has been cultivating millets for over 5,000 years. Each variety offers a unique nutritional profile — learn which one works best for you.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {milletGuide.map((millet) => (
              <div key={millet.name} className={`p-5 rounded-2xl border ${millet.color} hover:shadow-md transition-shadow`}>
                <div className="flex items-start gap-4">
                  <span className="text-4xl">{millet.icon}</span>
                  <div>
                    <h3 className="font-bold text-gray-800 text-sm mb-1">{millet.name}</h3>
                    <p className="text-xs text-gray-600 mb-2"><span className="font-semibold">Nutrients:</span> {millet.benefits}</p>
                    <span className="inline-flex items-center gap-1 text-xs bg-white/70 text-gray-600 px-2.5 py-1 rounded-full font-medium">
                      Best for: {millet.bestFor}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/blog" className="inline-flex items-center gap-2 text-green-600 hover:text-green-800 font-semibold text-sm underline underline-offset-4">
              Read our full Millet Guide in the Nutrition Hub →
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════ WHY US ══════════════════ */}
      <section className="py-16 px-4 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-green-600 uppercase tracking-widest">Why Choose MilletMart</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 font-['Playfair_Display']">The MilletMart Difference</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item) => (
              <div key={item.title} className={`p-6 rounded-2xl border bg-gradient-to-b ${item.color} hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}>
                <div className={`w-14 h-14 ${item.iconBg} rounded-2xl flex items-center justify-center text-3xl mb-4`}>
                  {item.icon}
                </div>
                <h3 className="font-bold text-gray-800 mb-2 text-sm">{item.title}</h3>
                <p className="text-gray-600 text-xs leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ TRUST ICONS ══════════════════ */}
      <section className="py-10 px-4 bg-white border-y border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: <Shield size={28} className="text-green-600" />, title: 'Safe & Secure', desc: '256-bit SSL encrypted checkout' },
              { icon: <Truck size={28} className="text-blue-600" />, title: 'Fast Delivery', desc: 'Free on orders above ₹499' },
              { icon: <Award size={28} className="text-amber-500" />, title: 'Quality Guaranteed', desc: 'FSSAI & ISO certified products' },
              { icon: <Leaf size={28} className="text-green-500" />, title: '100% Natural', desc: 'No artificial preservatives' },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center">{item.icon}</div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{item.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ REVIEWS ══════════════════ */}
      <section className="py-16 px-4 bg-gradient-to-b from-white to-green-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-green-600 uppercase tracking-widest">Customer Stories</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 font-['Playfair_Display']">What Our Family Says</h2>
            <div className="flex items-center justify-center gap-2 mt-3">
              <div className="flex">
                {[1,2,3,4,5].map(s => <Star key={s} size={18} className="text-amber-400 fill-amber-400" />)}
              </div>
              <span className="text-gray-600 text-sm font-medium">4.8/5 from 12,000+ verified reviews</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                      {review.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{review.author}</p>
                      <p className="text-[10px] text-gray-400">{review.date}</p>
                    </div>
                  </div>
                  {review.verified && (
                    <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium flex-shrink-0">✅ Verified</span>
                  )}
                </div>
                <div className="flex mb-2">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} size={13} className={s <= review.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'} />
                  ))}
                </div>
                <h4 className="font-bold text-gray-800 text-sm mb-2">"{review.title}"</h4>
                <p className="text-gray-500 text-xs leading-relaxed line-clamp-4">{review.content}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/shop" className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-bold px-8 py-3 rounded-2xl text-sm transition-colors">
              Shop Now <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════ CTA BANNER ══════════════════ */}
      <section className="py-20 px-4 bg-gradient-to-br from-green-800 via-green-700 to-emerald-800 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/about-farm.jpg" alt="Farm" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="relative max-w-3xl mx-auto text-center">
          <span className="text-4xl block mb-4">🌱</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 font-['Playfair_Display']">Start Your Millet Journey Today</h2>
          <p className="text-green-100 text-base mb-8 leading-relaxed">
            Join 5,00,000+ Indian families who've made the switch to ancient grain nutrition. Your body will thank you — and so will the planet.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/shop" className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-green-900 font-bold px-8 py-4 rounded-2xl text-base transition-all hover:shadow-xl hover:shadow-amber-500/30 hover:-translate-y-0.5">
              Explore All Products <ArrowRight size={18} />
            </Link>
            <Link to="/about" className="inline-flex items-center gap-2 border-2 border-white/40 hover:border-white/70 text-white font-medium px-8 py-4 rounded-2xl text-base transition-all hover:bg-white/10">
              Learn Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
}
