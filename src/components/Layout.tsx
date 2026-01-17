// src/components/Layout.tsx
import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { 
  Search, ShoppingCart, Heart, User, Menu, X, Sun, Moon, ChevronDown 
} from 'lucide-react';
import useStore from '../store';

const Layout: React.FC = () => {
  const cart = useStore((s) => s.cart);
  const user = useStore((s) => s.user);
  const darkMode = useStore((s) => s.darkMode);
  const toggleDarkMode = useStore((s) => s.toggleDarkMode);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = React.useState(false);

  const categories = [
    'Electronics','Grocery','Sports','Clothing',
    'Home','Books','Toys','Beauty','Health',
    'Automotive','Music',
  ];

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200 flex flex-col">
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
              PaperCraft
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex space-x-6 items-center">
              <Link to="/" className="nav-link">Home</Link>
              <Link to="/category/all" className="nav-link">Products</Link>
              <div className="relative">
                <button
                  onClick={() => setIsCategoryOpen((o) => !o)}
                  className="nav-link flex items-center"
                >
                  Categories <ChevronDown className={`ml-1 w-4 h-4 transition-transform ${isCategoryOpen ? 'rotate-180' : ''}`} />
                </button>
                {isCategoryOpen && (
                  <ul className="absolute left-0 mt-2 w-48 bg-white dark:bg-gray-800 shadow-lg rounded-md z-50">
                    {categories.map((cat) => (
                      <li key={cat}>
                        <Link
                          to={`/category/${cat.toLowerCase()}`}
                          onClick={() => setIsCategoryOpen(false)}
                          className="block px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                        >
                          {cat}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <Link to="/about" className="nav-link">About Us</Link>
            </nav>

            {/* Icons & mobile hamburger */}
            <div className="flex items-center space-x-4">
              <button onClick={toggleDarkMode} className="icon-btn">
                {darkMode ? <Sun /> : <Moon />}
              </button>
              <button className="icon-btn"><Search /></button>
              <Link to="/wishlist" className="icon-btn"><Heart /></Link>
              <Link to="/cart" className="relative icon-btn">
                <ShoppingCart />
                {cart.length > 0 && (
                  <span className="badge">{cart.length}</span>
                )}
              </Link>
              <Link to={user ? '/account' : '/login'} className="icon-btn"><User /></Link>
              <button
                className="md:hidden icon-btn"
                onClick={() => setIsMobileMenuOpen((o) => !o)}
              >
                {isMobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <nav className="md:hidden bg-white dark:bg-gray-800 shadow-inner">
            <ul className="space-y-1 px-4 py-3">
              <li><Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="block py-2">Home</Link></li>
              <li><Link to="/category/all" onClick={() => setIsMobileMenuOpen(false)} className="block py-2">Products</Link></li>
              <li>
                <button
                  onClick={() => setIsCategoryOpen((o) => !o)}
                  className="w-full text-left py-2 flex items-center justify-between"
                >
                  Categories <ChevronDown className={`${isCategoryOpen ? 'rotate-180' : ''}`} />
                </button>
                {isCategoryOpen && (
                  <ul className="pl-4 mt-1 space-y-1">
                    {categories.map((cat) => (
                      <li key={cat}>
                        <Link
                          to={`/category/${cat.toLowerCase()}`}
                          onClick={() => {
                            setIsCategoryOpen(false);
                            setIsMobileMenuOpen(false);
                          }}
                          className="block py-1"
                        >
                          {cat}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
              <li><Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="block py-2">About Us</Link></li>
              {!user && <li><Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="block py-2">Login</Link></li>}
              {user && <li><Link to="/account" onClick={() => setIsMobileMenuOpen(false)} className="block py-2">My Account</Link></li>}
            </ul>
          </nav>
        )}
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      <footer className="bg-gray-800 dark:bg-gray-900 text-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">About Us</h3>
              <p className="text-gray-300 dark:text-gray-400">
                Crafting beautiful moments with premium stationery and thoughtful gifts.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
              <ul className="space-y-2">
                <li><Link to="/contact" className="text-gray-300 dark:text-gray-400 hover:text-white">Contact Us</Link></li>
                <li><Link to="/shipping" className="text-gray-300 dark:text-gray-400 hover:text-white">Shipping Information</Link></li>
                <li><Link to="/returns" className="text-gray-300 dark:text-gray-400 hover:text-white">Returns & Exchanges</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/faq" className="text-gray-300 dark:text-gray-400 hover:text-white">FAQ</Link></li>
                <li><Link to="/blog" className="text-gray-300 dark:text-gray-400 hover:text-white">Blog</Link></li>
                <li><Link to="/wholesale" className="text-gray-300 dark:text-gray-400 hover:text-white">Wholesale</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
              <form className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-4 py-2 rounded-l-md w-full bg-gray-700 dark:bg-gray-800 text-white border-gray-600"
                />
                <button
                  type="submit"
                  className="bg-indigo-600 text-white px-4 py-2 rounded-r-md hover:bg-indigo-700"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
