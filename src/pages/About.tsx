import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const timeline = [
  { year: '2018', title: 'The Seed is Planted', desc: 'MilletMart is founded by nutritionist Dr. Priya Nair and food entrepreneur Rahul Sharma, united by a shared vision of bringing ancient millet nutrition to modern Indian households.' },
  { year: '2019', title: 'First Products Launch', desc: 'We launch our first three products — Ragi Baby Cereal, Multigrain Porridge, and Bajra Flour — sourced directly from organic farmers in Rajasthan and Karnataka.' },
  { year: '2020', title: 'FSSAI Certification', desc: 'MilletMart receives full FSSAI certification (Lic. 10019022003754) and ISO 22000:2018 food safety accreditation. Our Gurugram facility becomes our first dedicated manufacturing hub.' },
  { year: '2021', title: 'National Recognition', desc: 'We win the NASSCOM Agritech Innovation Award and expand to 5,000+ pin codes across India. Our baby food range receives endorsement from the Indian Academy of Pediatrics.' },
  { year: '2022', title: 'Farmer Partnership Program', desc: 'Launch of our Farm-to-Table Direct Partnership Program — connecting 1,200+ organic farmers from 8 states directly to consumers, ensuring fair prices and maximum freshness.' },
  { year: '2023', title: 'Sustainability Milestone', desc: 'MilletMart achieves carbon-neutral manufacturing across all facilities. We transition to 90% recyclable packaging and launch our Farmer Welfare Fund.' },
  { year: '2024', title: 'Economic Times Award', desc: 'Winner of the prestigious Economic Times Nutrition & Wellness Award for Best Maternal & Child Nutrition Product. 5,00,000 families now trust MilletMart.' },
  { year: '2025', title: 'Global Expansion', desc: 'We begin exports to the Indian diaspora in the UAE, UK, USA, Canada, and Australia — taking the ancient wisdom of Indian millets to the global stage.' },
];

const team = [
  { name: 'Dr. Priya Nair', role: 'Co-Founder & Chief Nutritionist', bg: 'bg-green-600', avatar: 'PN', desc: 'PhD in Nutritional Sciences, AIIMS Delhi. 15+ years in pediatric and sports nutrition research.' },
  { name: 'Rahul Sharma', role: 'Co-Founder & CEO', bg: 'bg-blue-600', avatar: 'RS', desc: 'IIM Ahmedabad MBA. Former McKinsey consultant who left corporate life to build MilletMart.' },
  { name: 'Kavita Mehra', role: 'Head of Product Development', bg: 'bg-purple-600', avatar: 'KM', desc: 'Food technologist with 12+ years developing nutritional products for India\'s top FMCG brands.' },
  { name: 'Suresh Nambiar', role: 'Head of Farmer Relations', bg: 'bg-amber-600', avatar: 'SN', desc: 'Agricultural scientist dedicated to empowering organic millet farmers across 8 Indian states.' },
];

const values = [
  { icon: '🌿', title: 'Purity First', desc: 'We never compromise on ingredient quality. Every product is free from artificial preservatives, colors, flavors, and GMOs.' },
  { icon: '👨‍🌾', title: 'Farmer First', desc: 'We pay our farmers 20-30% above market price. Their prosperity is integral to our success and our products\' quality.' },
  { icon: '🔬', title: 'Science-Backed', desc: 'Every formulation undergoes rigorous clinical review. We partner with leading nutritionists and research institutions.' },
  { icon: '🌍', title: 'Planet-Conscious', desc: 'Millets require 70% less water than rice and wheat. We\'re proud to champion the world\'s most sustainable crops.' },
  { icon: '❤️', title: 'Community Driven', desc: 'Every purchase supports our Farmer Welfare Fund, girl child nutrition programs, and rural health initiatives.' },
  { icon: '📖', title: 'Transparent Always', desc: 'Full ingredient disclosure, clear nutrition labeling, honest marketing — we believe you deserve the full truth.' },
];

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 py-20 px-4 overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/about-farm.jpg" alt="Farm" className="w-full h-full object-cover opacity-25" />
        </div>
        <div className="relative max-w-5xl mx-auto text-center">
          <span className="inline-block text-xs font-bold text-amber-400 uppercase tracking-widest mb-3 bg-amber-400/10 px-4 py-1.5 rounded-full border border-amber-400/30">Our Story</span>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 font-['Playfair_Display'] leading-tight">
            Reviving Ancient Grains<br />
            <span className="text-amber-400">For Modern India</span>
          </h1>
          <p className="text-lg text-green-100 max-w-2xl mx-auto leading-relaxed">
            We are MilletMart — a purpose-driven food company on a mission to bring the extraordinary nutritional power of Indian millets to every household, sustainably and deliciously.
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-5xl mb-6 block">🌾</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 font-['Playfair_Display']">Why We Started MilletMart</h2>
          <div className="text-gray-600 text-base leading-relaxed space-y-4">
            <p>India has been growing millets for over 5,000 years. These extraordinary grains — pearl millet, finger millet, sorghum, foxtail millet, and more — were once the cornerstone of Indian nutrition. They are drought-resistant, supremely nutritious, and deeply embedded in our cultural identity.</p>
            <p>Yet by 2018, millets had been largely displaced by rice, wheat, and highly processed convenience foods. We watched as India's nutrition crisis deepened — rising rates of anemia in children, calcium deficiency in women, and lifestyle diseases in adults — all while the solution had been growing in our fields for millennia.</p>
            <p className="font-semibold text-green-700">MilletMart was born from a simple but powerful conviction: that returning to ancient grain wisdom is not just good for our health — it's essential for our planet and our farmers.</p>
          </div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-gradient-to-r from-green-700 to-green-800 py-12 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { num: '5L+', label: 'Families Served' },
            { num: '1,200+', label: 'Partner Farmers' },
            { num: '8', label: 'Indian States' },
            { num: '50+', label: 'Products' },
          ].map(stat => (
            <div key={stat.label}>
              <div className="text-4xl font-black text-white font-['Playfair_Display']">{stat.num}</div>
              <div className="text-green-200 text-sm mt-1 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 bg-gray-50" id="story">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-green-600 uppercase tracking-widest">Our Journey</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 font-['Playfair_Display']">From Seed to Table</h2>
          </div>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-green-200 md:-translate-x-1/2"></div>
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div key={item.year} className={`relative flex ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-6 md:gap-0`}>
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-green-600 rounded-full border-4 border-white shadow-md md:-translate-x-1/2 top-1.5"></div>
                  <div className={`ml-12 md:ml-0 ${i % 2 === 0 ? 'md:pr-12 md:text-right md:w-1/2' : 'md:pl-12 md:w-1/2 md:ml-[50%]'}`}>
                    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                      <span className="text-xs font-black text-green-600 uppercase tracking-widest">{item.year}</span>
                      <h3 className="font-bold text-gray-800 text-sm mt-1 mb-2">{item.title}</h3>
                      <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-green-600 uppercase tracking-widest">What We Believe</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 font-['Playfair_Display']">Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map(v => (
              <div key={v.title} className="p-6 bg-gradient-to-b from-green-50 to-white rounded-2xl border border-green-100 hover:shadow-lg transition-all hover:-translate-y-1">
                <span className="text-4xl mb-4 block">{v.icon}</span>
                <h3 className="font-bold text-gray-800 mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Millets */}
      <section className="py-16 px-4 bg-gradient-to-b from-amber-50 to-white" id="why-millets">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">The Supergrain Revolution</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 font-['Playfair_Display']">Why Millets? Why Now?</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <img src="/images/why-us-bg.jpg" alt="Millets" className="w-full rounded-3xl shadow-lg" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
            </div>
            <div className="space-y-5">
              {[
                { icon: '💪', title: 'Superior Nutrition', desc: 'Millets pack more protein, fiber, calcium, iron, and B vitamins per gram than wheat or rice. They\'re nature\'s original superfood.' },
                { icon: '🩺', title: 'Diabetic-Friendly', desc: 'With a low glycemic index (GI 54–68 vs. white rice at 73), millets prevent blood sugar spikes and support diabetes management.' },
                { icon: '🌱', title: 'Gluten-Free Naturally', desc: 'All millets (except wheat-based products) are naturally gluten-free — safe for celiac patients and the gluten-sensitive.' },
                { icon: '🌍', title: 'Eco-Superhero', desc: 'Millets require 70% less water, grow in marginal soils, and sequester 3x more carbon than rice or wheat cultivation.' },
                { icon: '🏺', title: '5,000 Years of Wisdom', desc: 'From the Indus Valley civilization to today, millets have sustained Indian populations through droughts, famines, and beyond.' },
              ].map(item => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-xl flex-shrink-0">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-gray-800 text-sm mb-1">{item.title}</h4>
                    <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-green-600 uppercase tracking-widest">The People Behind MilletMart</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2 font-['Playfair_Display']">Meet Our Team</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map(member => (
              <div key={member.name} className="text-center bg-gradient-to-b from-gray-50 to-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all hover:-translate-y-1">
                <div className={`w-20 h-20 ${member.bg} rounded-2xl flex items-center justify-center text-white text-xl font-bold mx-auto mb-4`}>
                  {member.avatar}
                </div>
                <h3 className="font-bold text-gray-800 text-sm mb-1">{member.name}</h3>
                <p className="text-xs text-green-600 font-medium mb-3">{member.role}</p>
                <p className="text-xs text-gray-400 leading-relaxed">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="py-16 px-4 bg-green-800" id="sustainability">
        <div className="max-w-5xl mx-auto text-center">
          <span className="text-xs font-bold text-green-300 uppercase tracking-widest">Our Planet Promise</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-8 font-['Playfair_Display']">Sustainability at Our Core</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { stat: '70%', label: 'Less water than rice/wheat', icon: '💧' },
              { stat: '90%', label: 'Recyclable packaging', icon: '♻️' },
              { stat: '0', label: 'Carbon footprint in manufacturing', icon: '🌍' },
              { stat: '1,200+', label: 'Farmers empowered', icon: '👨‍🌾' },
            ].map(item => (
              <div key={item.label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20">
                <span className="text-3xl block mb-2">{item.icon}</span>
                <div className="text-3xl font-black text-amber-400 mb-1 font-['Playfair_Display']">{item.stat}</div>
                <p className="text-green-200 text-xs">{item.label}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            {[
              '✅ Carbon-Neutral Manufacturing',
              '✅ Fair Trade Farmer Partnerships',
              '✅ Zero Synthetic Pesticides',
              '✅ Regenerative Agriculture Support',
            ].map(item => (
              <span key={item} className="text-sm text-green-200 flex items-center gap-1">{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-white text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4 font-['Playfair_Display']">Ready to Join the Millet Revolution?</h2>
        <p className="text-gray-500 text-sm mb-8 max-w-md mx-auto">Every MilletMart purchase supports Indian farmers, promotes sustainable agriculture, and fuels your family's health. Let's build a healthier India together.</p>
        <Link to="/shop" className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white font-bold px-8 py-4 rounded-2xl text-sm transition-colors hover:shadow-lg">
          Explore All Products <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
}
