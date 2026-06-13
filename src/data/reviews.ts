import { Review } from '../types';

export const reviews: Review[] = [
  {
    id: 1,
    author: 'Priya Sharma',
    avatar: 'PS',
    rating: 5,
    title: 'My kids absolutely love KidGrow cereal!',
    content: 'I\'ve been giving my 4-year-old son the KidGrow Multigrain Cereal for 3 months now and the transformation is remarkable. His pediatrician noted improved hemoglobin levels and he has so much more energy for school. The individual sachets are super convenient for travel too. Highly recommend!',
    date: 'December 12, 2024',
    verified: true,
    productId: 5
  },
  {
    id: 2,
    author: 'Rajesh Kumar',
    avatar: 'RK',
    rating: 5,
    title: 'Best millet energy bars in the market',
    content: 'As a runner training for marathons, I\'ve tried dozens of energy bars. MilletMart\'s Millet Power Bars are genuinely in a different league. Natural sweetness, no sugar crash, and the recovery is noticeably better. The jowar and bajra combo gives sustained energy. Will be ordering in bulk!',
    date: 'November 28, 2024',
    verified: true,
    productId: 3
  },
  {
    id: 3,
    author: 'Meena Krishnamurthy',
    avatar: 'MK',
    rating: 5,
    title: 'Ragi Bliss changed my baby\'s health!',
    content: 'My 8-month-old was underweight and the pediatrician suggested ragi. We tried MilletMart Ragi Bliss and within 6 weeks, she gained healthy weight and her calcium levels improved dramatically. The texture is perfectly smooth for babies and she loves the mild flavor. A lifesaver product!',
    date: 'January 5, 2025',
    verified: true,
    productId: 2
  },
  {
    id: 4,
    author: 'Anant Patel',
    avatar: 'AP',
    rating: 4,
    title: 'Great quality jowar flour for gluten-free baking',
    content: 'I\'ve been on a gluten-free diet for 2 years due to celiac disease. Finding good jowar flour has always been challenging. MilletMart\'s stone-ground variety has made my rotis so much tastier and fluffier than other brands. The packaging is excellent — stays fresh for months. 4 stars because I wish they did a larger 5kg pack.',
    date: 'October 18, 2024',
    verified: true,
    productId: 6
  },
  {
    id: 5,
    author: 'Dr. Sunita Agarwal',
    avatar: 'SA',
    rating: 5,
    title: 'Recommending to all my patients',
    content: 'As a nutritionist, I\'ve spent years recommending millet products, but finding a brand with consistent quality was challenging. MilletMart has changed that. The ingredient transparency, nutritional accuracy, and the range they offer is exceptional. I recommend the Senior Vitality Formula to elderly patients and the KidGrow to young families regularly.',
    date: 'December 3, 2024',
    verified: true,
    productId: 12
  },
  {
    id: 6,
    author: 'Fatima Begum',
    avatar: 'FB',
    rating: 5,
    title: 'The Multigrain Porridge is our family breakfast staple',
    content: 'We are a family of 5 and everyone from my 68-year-old mother-in-law to my 3-year-old loves the Multigrain Millet Porridge. It\'s filling, delicious, and the fact that it has 16 vitamins and minerals means I\'m not worrying about everyone\'s nutrition at every meal. The taste with jaggery is heavenly. Already on my 8th order!',
    date: 'January 12, 2025',
    verified: true,
    productId: 1
  }
];

export const blogPosts = [
  {
    id: 1,
    title: 'Why Millets Are the Superfood of the 21st Century',
    slug: 'millets-superfood-21st-century',
    excerpt: 'Ancient grains are making a remarkable comeback — and for very good reason. Discover why nutrition scientists, environmentalists, and health advocates are calling millets the most important crop of our generation.',
    content: '',
    author: 'Dr. Priya Nair, Chief Nutritionist',
    authorAvatar: 'PN',
    date: 'January 15, 2025',
    readTime: '8 min read',
    category: 'Nutrition Science',
    image: '/images/why-us-bg.jpg',
    tags: ['millets', 'superfoods', 'nutrition', 'health']
  },
  {
    id: 2,
    title: '10 Ways to Include Millet in Your Baby\'s Diet',
    slug: 'millet-baby-diet-guide',
    excerpt: 'Starting solids is an exciting milestone. Here\'s how to safely and deliciously introduce various millets into your baby\'s diet from 6 months, with age-appropriate recipes and expert tips.',
    content: '',
    author: 'Kavita Mehra, Pediatric Dietitian',
    authorAvatar: 'KM',
    date: 'December 20, 2024',
    readTime: '12 min read',
    category: 'Baby Nutrition',
    image: '/images/product-2.jpg',
    tags: ['baby food', 'millet', 'complementary feeding', 'infant nutrition']
  },
  {
    id: 3,
    title: 'Millet vs. Wheat: The Complete Nutritional Comparison',
    slug: 'millet-vs-wheat-nutrition',
    excerpt: 'Breaking down the science: how do various millets compare to wheat in protein, fiber, vitamins, minerals, and glycemic index? The results might surprise you.',
    content: '',
    author: 'Ravi Shankar, Food Scientist',
    authorAvatar: 'RS',
    date: 'November 30, 2024',
    readTime: '10 min read',
    category: 'Food Science',
    image: '/images/hero-bg.jpg',
    tags: ['comparison', 'wheat', 'millet', 'nutrients', 'gluten-free']
  },
  {
    id: 4,
    title: 'The Diabetic-Friendly Kitchen: Cooking with Millets',
    slug: 'diabetic-friendly-millet-cooking',
    excerpt: 'Managing blood sugar through diet is more delicious than you think. Our certified diabetes educator shares practical millet recipes and meal planning strategies.',
    content: '',
    author: 'Anjali Sharma, Certified Diabetes Educator',
    authorAvatar: 'AS',
    date: 'January 8, 2025',
    readTime: '15 min read',
    category: 'Health Management',
    image: '/images/product-1.jpg',
    tags: ['diabetes', 'blood sugar', 'millet recipes', 'low GI', 'meal planning']
  }
];
