import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Search } from 'lucide-react';
import { blogPosts } from '../data/reviews';

const blogCategories = ['All', 'Nutrition Science', 'Baby Nutrition', 'Food Science', 'Health Management', 'Recipes', 'Farmer Stories'];

const allPosts = [
  ...blogPosts,
  {
    id: 5,
    title: 'Top 15 Millet Recipes for Busy Families',
    slug: 'millet-recipes-families',
    excerpt: 'Quick, nutritious, and family-approved! From millet dosas to foxtail millet biryani, these recipes make healthy eating effortless even on the most hectic weekdays.',
    content: '',
    author: 'Rekha Krishnan, Home Chef & Food Blogger',
    authorAvatar: 'RK',
    date: 'January 18, 2025',
    readTime: '18 min read',
    category: 'Recipes',
    image: '/images/product-1.jpg',
    tags: ['recipes', 'family cooking', 'millet meals', 'quick recipes']
  },
  {
    id: 6,
    title: 'Meet the Farmers Behind MilletMart',
    slug: 'farmer-stories-milletmart',
    excerpt: 'From drought-hit Rajasthan to thriving organic farms — discover how MilletMart\'s farmer partnership program transformed the lives of 1,200+ farming families across India.',
    content: '',
    author: 'Suresh Nambiar, Head of Farmer Relations',
    authorAvatar: 'SN',
    date: 'December 15, 2024',
    readTime: '11 min read',
    category: 'Farmer Stories',
    image: '/images/about-farm.jpg',
    tags: ['farmers', 'sustainability', 'organic farming', 'empowerment']
  },
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = allPosts.filter(post => {
    const matchesCat = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch = !search.trim() || post.title.toLowerCase().includes(search.toLowerCase()) || post.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const featured = allPosts[0];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-green-800 to-green-700 py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-3">MilletMart Nutrition Hub</span>
          <h1 className="text-4xl md:text-5xl font-bold text-white font-['Playfair_Display'] mb-4">
            Your Guide to<br />Millet Nutrition & Wellness
          </h1>
          <p className="text-green-200 text-sm max-w-xl mx-auto mb-8">Expert articles, recipes, and research from nutritionists, pediatricians, and food scientists — helping you make the healthiest choices for your family.</p>
          <div className="relative max-w-md mx-auto">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search articles, topics, recipes..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {/* Featured Article */}
        {!search && activeCategory === 'All' && (
          <div className="mb-12">
            <h2 className="text-lg font-bold text-gray-700 mb-4">📌 Featured Article</h2>
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="grid md:grid-cols-2">
                <div className="relative h-64 md:h-auto">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="w-full h-full object-cover"
                    onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  <span className="absolute bottom-4 left-4 text-xs bg-green-600 text-white px-3 py-1 rounded-full font-medium">
                    {featured.category}
                  </span>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Clock size={11} /> {featured.readTime}</span>
                    <span>·</span>
                    <span>{featured.date}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3 font-['Playfair_Display'] leading-tight">{featured.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">{featured.excerpt}</p>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold">{featured.authorAvatar}</div>
                    <span className="text-xs text-gray-600 font-medium">{featured.author}</span>
                  </div>
                  <Link
                    to={`/blog/${featured.slug}`}
                    className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-bold px-5 py-2.5 rounded-xl text-sm transition-colors"
                  >
                    Read Full Article <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-8 scrollbar-hide">
          {blogCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-green-700 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-green-50 hover:text-green-700 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <span className="text-5xl block mb-4">📄</span>
            <p className="text-sm">No articles found. Try a different search or category.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(post => (
              <article key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    onError={e => {
                      const t = e.target as HTMLImageElement;
                      t.style.display = 'none';
                      t.parentElement!.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center text-5xl">🌾</div>';
                    }}
                  />
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] bg-green-600/90 text-white px-2.5 py-1 rounded-full font-medium backdrop-blur-sm">{post.category}</span>
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Clock size={10} /> {post.readTime}</span>
                    <span>·</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="font-bold text-gray-800 text-sm mb-2 leading-snug line-clamp-2 group-hover:text-green-700">{post.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed line-clamp-3 mb-4 flex-1">{post.excerpt}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 bg-green-600 rounded-full flex items-center justify-center text-white text-[10px] font-bold">{post.authorAvatar}</div>
                      <span className="text-[11px] text-gray-500 font-medium truncate max-w-[100px]">{post.author.split(',')[0]}</span>
                    </div>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="text-xs text-green-600 hover:text-green-800 font-bold flex items-center gap-1 hover:gap-2 transition-all"
                    >
                      Read <ArrowRight size={11} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Newsletter CTA */}
        <div className="mt-16 bg-gradient-to-r from-green-700 to-green-800 rounded-3xl p-8 md:p-12 text-center text-white">
          <span className="text-4xl mb-4 block">📬</span>
          <h3 className="text-2xl font-bold mb-2 font-['Playfair_Display']">Get Weekly Nutrition Insights</h3>
          <p className="text-green-200 text-sm mb-6">Join 50,000+ readers who receive our curated nutrition tips, millet recipes, and health research every Friday.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-xl text-gray-800 text-sm focus:outline-none"
            />
            <button className="bg-amber-400 hover:bg-amber-500 text-green-900 font-bold px-6 py-3 rounded-xl text-sm transition-colors flex-shrink-0">
              Subscribe Free
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
