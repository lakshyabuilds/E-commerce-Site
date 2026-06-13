import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, User, Calendar, Tag, ArrowRight } from 'lucide-react';
import { blogPosts } from '../data/reviews';

const fullContent: Record<string, string> = {
  'millets-superfood-21st-century': `
Millets are having a moment — and it's well deserved.

For thousands of years, these small but mighty grains sustained civilizations from sub-Saharan Africa to the Indus Valley. They powered warriors, nourished children, and fed entire empires. Then, in the 20th century, they were gradually displaced by wheat and rice — crops that required more water and more inputs but offered the uniformity and ease of large-scale agriculture.

Today, the pendulum is swinging back. And this time, millets aren't just a food — they're a movement.

## What Makes Millets Superfoods?

The term "superfood" is often overused, but millets genuinely earn the title across multiple dimensions:

**Nutritional Density**
Millets pack more protein per gram than rice, higher fiber than wheat, and mineral profiles that rival many vegetables. Finger millet (ragi) has more calcium than milk on a gram-per-gram basis. Pearl millet (bajra) contains more iron than any other cereal grain.

**Glycemic Advantage**
With GI values ranging from 54 to 68 — compared to white rice at 73 and white bread at 75 — millets release energy slowly, preventing blood sugar spikes that contribute to insulin resistance and Type 2 diabetes.

**Prebiotic Fiber**
Millets contain arabinoxylan and beta-glucan — prebiotic fibers that specifically nourish beneficial gut bacteria, supporting immunity, mood regulation, and metabolic health.

**Anti-Inflammatory Antioxidants**
Sorghum (jowar) contains 3-deoxyanthocyanins, rare antioxidants with powerful anti-inflammatory and anti-cancer properties not found in other grains.

## The Environmental Case

Beyond nutrition, millets make an overwhelming environmental argument:

- They require 70% less water than rice and wheat
- They grow in degraded, marginal soils without artificial fertilizers
- They sequester significantly more carbon than conventional cereal crops
- They require fewer pesticides, reducing chemical load on soil and water

In a world facing climate change, water scarcity, and soil degradation, millets are arguably the most important food crop of our generation.

## The Indian Government's Millet Push

India declared 2023 the "International Year of Millets" at the United Nations — a significant diplomatic and agricultural milestone. The government's promotion of millets as "shree anna" (grains of fortune) has catalyzed renewed interest among farmers, food companies, and consumers.

For those of us who've been working in the millet nutrition space for years, this isn't a trend — it's a long-overdue homecoming.

## What to Eat and How

The beauty of millets is their versatility. Here are some of the most nutritious varieties and how to enjoy them:

- **Ragi (Finger Millet)**: Best for porridge, dosa, roti. Highest calcium content.
- **Bajra (Pearl Millet)**: Best for rotis, khichdi. Highest iron content.
- **Jowar (Sorghum)**: Best for flour, bhakri. Highest antioxidants, gluten-free.
- **Foxtail Millet**: Best for rice replacement, upma. Excellent for diabetes.
- **Barnyard Millet**: Best for fasting days, weight loss. Highest fiber.

The bottom line: millets are not a diet fad. They are a nutritional revolution, a climate solution, and a cultural revival — all in one tiny, ancient grain.
`,
  'millet-baby-diet-guide': `
Starting solid foods is one of the most exciting milestones in your baby's development. And one of the best additions you can make to your baby's diet is millet — nature's most nutritious cereal grain.

## When Can Babies Start Millets?

Most pediatric guidelines recommend starting solid foods around 6 months of age, when your baby shows signs of readiness: sitting with support, showing interest in food, and losing the tongue-thrust reflex.

Ragi (finger millet) is generally considered the safest first millet because of its mild taste, smooth texture when prepared as porridge, and exceptional nutritional profile.

## Starting at 6 Months: Ragi Porridge

Mix 1 tablespoon of ragi flour with 3 tablespoons of warm breast milk or formula to achieve a runny, smooth consistency. Never add salt, sugar, or honey to food for babies under 12 months.

As your baby gets comfortable, gradually thicken the consistency over the following weeks.

## 8-10 Months: Expanding the Millet Range

Once your baby is comfortable with ragi, introduce other millets gradually:

- **Little millet (samai)**: Cook with double the water ratio for a soft, easily digestible porridge. Excellent source of B vitamins for brain development.
- **Foxtail millet**: Steam and mash. Rich in iron, which is critical at this stage as breast milk iron stores begin depleting.

## 10-12 Months: Millet Finger Foods

At this stage, babies can handle soft finger foods to practice self-feeding. MilletMart's Toddler Puffs, made from little millet and real vegetable powders, are specifically designed for this developmental milestone — they melt safely in little mouths.

## Safety Note

Always introduce one new food at a time and wait 3-5 days before introducing another. Watch for signs of allergic reactions: rash, vomiting, diarrhea, or unusual fussiness. Consult your pediatrician if you notice any concerns.

## Key Nutrients at Each Stage

| Age | Key Nutrients Needed | Best Millet |
|-----|---------------------|-------------|
| 6m+ | Iron, Calcium, B12 | Ragi, Bajra |
| 8m+ | Zinc, Fiber | Little Millet, Barnyard |
| 12m+ | Protein, Complex Carbs | Foxtail, Jowar |

Remember: the goal isn't perfection — it's exposure. Babies who are exposed to diverse flavors and textures early tend to be more adventurous eaters throughout childhood.
`,
};

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const allPosts = [...blogPosts, {
    id: 5, title: 'Top 15 Millet Recipes for Busy Families', slug: 'millet-recipes-families',
    excerpt: '', content: '', author: 'Rekha Krishnan', authorAvatar: 'RK', date: 'January 18, 2025',
    readTime: '18 min read', category: 'Recipes', image: '/images/product-1.jpg', tags: ['recipes']
  }];

  const post = allPosts.find(p => p.slug === slug);
  const content = slug ? (fullContent[slug] || post?.excerpt || '') : '';
  const relatedPosts = allPosts.filter(p => p.slug !== slug).slice(0, 3);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4">
        <span className="text-6xl">📄</span>
        <h2 className="text-xl font-bold text-gray-700">Article not found</h2>
        <Link to="/blog" className="bg-green-700 text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-green-800">
          Back to Blog
        </Link>
      </div>
    );
  }

  const formatContent = (text: string) => {
    const paragraphs = text.trim().split('\n\n');
    return paragraphs.map((para, i) => {
      if (para.startsWith('## ')) {
        return <h2 key={i} className="text-xl font-bold text-gray-800 mt-8 mb-3 font-['Playfair_Display']">{para.replace('## ', '')}</h2>;
      }
      if (para.startsWith('**') && para.endsWith('**')) {
        return <h3 key={i} className="font-bold text-gray-700 mt-4 mb-1 text-sm">{para.replace(/\*\*/g, '')}</h3>;
      }
      if (para.includes('|')) {
        const rows = para.trim().split('\n').filter(r => !r.match(/^\|[-\s|]+\|$/));
        return (
          <div key={i} className="overflow-x-auto my-4">
            <table className="w-full text-sm border-collapse">
              {rows.map((row, ri) => {
                const cells = row.split('|').filter(Boolean);
                return <tr key={ri} className={ri === 0 ? 'bg-green-700 text-white' : 'border-b border-gray-100'}>
                  {cells.map((cell, ci) => ri === 0
                    ? <th key={ci} className="px-4 py-2 text-left text-xs font-bold">{cell.trim()}</th>
                    : <td key={ci} className="px-4 py-2 text-xs text-gray-600">{cell.trim()}</td>
                  )}
                </tr>;
              })}
            </table>
          </div>
        );
      }
      if (para.startsWith('- ')) {
        const items = para.split('\n').filter(l => l.startsWith('- '));
        return (
          <ul key={i} className="space-y-2 my-4">
            {items.map((item, li) => (
              <li key={li} className="flex items-start gap-2 text-sm text-gray-600">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-1.5 flex-shrink-0"></span>
                <span dangerouslySetInnerHTML={{ __html: item.replace('- ', '').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>') }} />
              </li>
            ))}
          </ul>
        );
      }
      const formatted = para.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      return <p key={i} className="text-gray-600 leading-relaxed text-sm mb-4" dangerouslySetInnerHTML={{ __html: formatted }} />;
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-green-900 to-green-700 py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover opacity-20" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
        </div>
        <div className="relative max-w-3xl mx-auto text-center">
          <span className="inline-block text-xs bg-green-600/80 text-white px-3 py-1 rounded-full font-medium mb-4">{post.category}</span>
          <h1 className="text-3xl md:text-4xl font-bold text-white font-['Playfair_Display'] leading-tight mb-4">{post.title}</h1>
          <div className="flex items-center justify-center gap-4 text-green-300 text-xs flex-wrap">
            <span className="flex items-center gap-1"><User size={11} /> {post.author}</span>
            <span className="flex items-center gap-1"><Calendar size={11} /> {post.date}</span>
            <span className="flex items-center gap-1"><Clock size={11} /> {post.readTime}</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Article */}
          <div className="lg:col-span-2">
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-green-700 mb-6 transition-colors">
              <ArrowLeft size={14} /> Back to Blog
            </Link>

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-10">
              {/* Excerpt */}
              <p className="text-base text-gray-500 italic leading-relaxed mb-6 pb-6 border-b border-gray-100">
                {post.excerpt}
              </p>

              {/* Content */}
              <div className="article-body">
                {content ? formatContent(content) : (
                  <p className="text-gray-400 text-sm text-center py-10">Full article content coming soon...</p>
                )}
              </div>

              {/* Tags */}
              <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap gap-2">
                <span className="text-xs text-gray-400 flex items-center gap-1"><Tag size={11} /> Tags:</span>
                {post.tags.map(tag => (
                  <span key={tag} className="text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full font-medium">#{tag}</span>
                ))}
              </div>

              {/* Author */}
              <div className="mt-6 p-5 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl flex items-start gap-4 border border-green-100">
                <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0">{post.authorAvatar}</div>
                <div>
                  <p className="font-bold text-sm text-gray-800">{post.author}</p>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">Expert contributor to MilletMart Nutrition Hub. All articles are reviewed by our team of registered nutritionists and food scientists.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Related Articles */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <h3 className="font-bold text-gray-800 mb-4 text-sm">Related Articles</h3>
              <div className="space-y-4">
                {relatedPosts.map(rp => (
                  <Link key={rp.id} to={`/blog/${rp.slug}`} className="flex gap-3 group">
                    <div className="w-16 h-14 rounded-xl overflow-hidden bg-green-50 flex-shrink-0">
                      <img src={rp.image} alt={rp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-gray-700 group-hover:text-green-700 transition-colors line-clamp-2">{rp.title}</p>
                      <p className="text-[10px] text-gray-400 mt-1 flex items-center gap-1"><Clock size={9} /> {rp.readTime}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-br from-green-700 to-green-800 rounded-2xl p-5 text-white text-center">
              <span className="text-3xl block mb-3">🌾</span>
              <h4 className="font-bold mb-2 text-sm font-['Playfair_Display']">Shop Our Millet Products</h4>
              <p className="text-green-200 text-xs mb-4">Put the nutrition science into action with our premium range.</p>
              <Link to="/shop" className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-500 text-green-900 font-bold px-5 py-2.5 rounded-xl text-xs transition-colors">
                Shop Now <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
