import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, ChevronDown, Grid3X3, List } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import { products, categories } from '../data/products';
import { Product } from '../types';

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Best Rated' },
  { value: 'reviews', label: 'Most Reviewed' },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [selectedCat, setSelectedCat] = useState(searchParams.get('cat') || 'all');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 999]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    const cat = searchParams.get('cat');
    const q = searchParams.get('q');
    if (cat) setSelectedCat(cat);
    if (q) setSearch(q);
  }, [searchParams]);

  const handleCatChange = (catId: string) => {
    setSelectedCat(catId);
    const params = new URLSearchParams(searchParams);
    if (catId === 'all') params.delete('cat');
    else params.set('cat', catId);
    setSearchParams(params);
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (selectedCat !== 'all') result = result.filter(p => p.category === selectedCat);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q))
      );
    }
    result = result.filter(p => p.price >= priceRange[0] * 100 && p.price <= priceRange[1] * 100);
    switch (sortBy) {
      case 'price-asc': return result.sort((a, b) => a.price - b.price);
      case 'price-desc': return result.sort((a, b) => b.price - a.price);
      case 'rating': return result.sort((a, b) => b.rating - a.rating);
      case 'reviews': return result.sort((a, b) => b.reviews - a.reviews);
      default: return result;
    }
  }, [selectedCat, search, sortBy, priceRange]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-800 to-green-700 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-white font-['Playfair_Display'] mb-2">Our Product Range</h1>
          <p className="text-green-200 text-sm">Premium millet products crafted for your health and happiness</p>
          <div className="mt-6 max-w-xl">
            <div className="relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search products, ingredients, benefits..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl text-sm bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => handleCatChange(cat.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedCat === cat.id
                  ? 'bg-green-700 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-green-50 hover:text-green-700 border border-gray-200'
              }`}
            >
              <span>{cat.icon}</span>
              {cat.name}
              <span className={`text-xs px-1.5 py-0.5 rounded-full ${selectedCat === cat.id ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                {cat.id === 'all' ? products.length : products.filter(p => p.category === cat.id).length}
              </span>
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
          <p className="text-sm text-gray-500">
            Showing <span className="font-semibold text-gray-800">{filteredProducts.length}</span> products
            {search && <> for "<span className="font-semibold text-green-700">{search}</span>"</>}
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 bg-white transition-colors"
            >
              <SlidersHorizontal size={15} /> Filters
            </button>
            <div className="relative">
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-8 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 cursor-pointer"
              >
                {sortOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
            <div className="flex border border-gray-200 rounded-xl overflow-hidden bg-white">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-green-700 text-white' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <Grid3X3 size={16} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-green-700 text-white' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-white rounded-2xl border border-gray-200 p-5 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800 text-sm">Price Range</h3>
              <button onClick={() => setPriceRange([0, 999])} className="text-xs text-green-600 hover:text-green-800">Reset</button>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">₹{priceRange[0]}</span>
              <input
                type="range"
                min={0}
                max={999}
                value={priceRange[1]}
                onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                className="flex-1 accent-green-600"
              />
              <span className="text-sm text-gray-500">₹{priceRange[1] === 999 ? '999+' : priceRange[1]}</span>
            </div>
          </div>
        )}

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-24">
            <span className="text-6xl block mb-4">🔍</span>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No products found</h3>
            <p className="text-gray-400 text-sm mb-6">Try adjusting your search or filters</p>
            <button
              onClick={() => { setSearch(''); setSelectedCat('all'); setPriceRange([0, 999]); }}
              className="bg-green-700 text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-green-800 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className={viewMode === 'grid'
            ? 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6'
            : 'flex flex-col gap-4'
          }>
            {filteredProducts.map(product => (
              viewMode === 'grid' ? (
                <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
              ) : (
                <div key={product.id} className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-5 hover:shadow-md transition-shadow">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-32 h-32 object-cover rounded-xl flex-shrink-0 bg-green-50"
                    onError={e => { (e.target as HTMLImageElement).src = ''; }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs text-green-600 font-bold uppercase mb-1">{product.brand}</p>
                        <h3 className="font-semibold text-gray-800 text-sm mb-1">{product.name}</h3>
                        <p className="text-xs text-gray-400 mb-2">{product.weight} · {product.ageGroup}</p>
                        <p className="text-xs text-gray-500 line-clamp-2 mb-3">{product.description}</p>
                        <div className="flex flex-wrap gap-1">
                          {product.nutritionHighlights.slice(0, 3).map(h => (
                            <span key={h} className="text-[9px] bg-green-50 text-green-700 px-1.5 py-0.5 rounded-full">{h}</span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-lg font-black text-green-700">₹{product.price}</p>
                        {product.originalPrice > product.price && (
                          <p className="text-xs text-gray-400 line-through">₹{product.originalPrice}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            ))}
          </div>
        )}
      </div>

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </div>
  );
}
