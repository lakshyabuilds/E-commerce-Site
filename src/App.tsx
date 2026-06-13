import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import About from './pages/About';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import Account from './pages/Account';
import Wishlist from './pages/Wishlist';
import ScrollToTop from './components/ScrollToTop';
import FloatingActions from './components/FloatingActions';

function App() {
  return (
    <Router>
      <CartProvider>
        <WishlistProvider>
          <ScrollToTop />
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 2500,
              style: {
                background: '#1a3c2b',
                color: '#fff',
                fontSize: '13px',
                borderRadius: '12px',
                padding: '10px 16px',
              },
            }}
          />
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/about" element={<About />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/account" element={<Account />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
            <FloatingActions />
          </div>
        </WishlistProvider>
      </CartProvider>
    </Router>
  );
}

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 text-center px-4">
      <div className="text-8xl mb-4">🌾</div>
      <h1 className="text-4xl font-bold text-gray-800 font-['Playfair_Display']">404 — Page Not Found</h1>
      <p className="text-gray-400 max-w-sm text-sm">Oops! This page seems to have wandered into the millet fields. Let's get you back on track.</p>
      <div className="flex gap-3 mt-4">
        <a href="/" className="bg-green-700 hover:bg-green-800 text-white font-bold px-6 py-3 rounded-2xl text-sm transition-colors">Go Home</a>
        <a href="/shop" className="bg-amber-400 hover:bg-amber-500 text-green-900 font-bold px-6 py-3 rounded-2xl text-sm transition-colors">Shop Now</a>
      </div>
    </div>
  );
}

export default App;
