import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiShoppingCart, FiUser, FiHeart } from 'react-icons/fi';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  
  const cartItems = useCartStore((state) => state.items);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const { isAuthenticated, user } = useAuthStore();

  const { data: favs = [] } = useQuery({
    queryKey: ['favourites'],
    queryFn: async () => (await api.get('/favourite')).data,
    enabled: isAuthenticated
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Find Café', path: '/find-cafe' },
    { name: 'Contact', path: '/contact' },
  ];
  const navbarBg = isScrolled || !isHomePage ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-primary/10' : 'bg-transparent';
  const paddingY = isScrolled ? 'py-4' : 'py-6';
  const textColor = isScrolled || !isHomePage ? 'text-textMain' : 'text-white';
  const linkColor = isScrolled || !isHomePage ? 'text-muted hover:text-primary' : 'text-gray-200 hover:text-white';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${navbarBg} ${paddingY}`}>
      <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className={`text-2xl font-heading font-bold ${textColor} tracking-wider flex items-center gap-2`}>
          <span className="text-primary">Brew</span>Haven.
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium transition-colors duration-200 uppercase tracking-wide ${linkColor}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Icons (Cart & Profile) */}
        <div className="hidden md:flex items-center space-x-6">
          {isAuthenticated && (
            <Link to="/favourites" className={`${linkColor} transition-colors duration-200 relative`}>
              <FiHeart className="w-5 h-5" />
              {favs.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {favs.length}
                </span>
              )}
            </Link>
          )}
          <Link to="/cart" className={`${linkColor} transition-colors duration-200 relative`}>
            <FiShoppingCart className="w-5 h-5" />
            <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold w-4 h-4 flex items-center justify-center rounded-full">
              {cartCount}
            </span>
          </Link>
          {isAuthenticated ? (
            <Link to="/profile" className={`${linkColor} transition-colors duration-200 flex items-center gap-2`}>
              {user?.profileImageUrl ? (
                <img src={user.profileImageUrl} alt="Profile" className="w-8 h-8 rounded-full object-cover border border-primary/20" />
              ) : (
                <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                   {user?.fullName?.charAt(0) || <FiUser className="w-4 h-4" />}
                </span>
              )}
            </Link>
          ) : (
            <Link to="/login" className={`${linkColor} transition-colors duration-200`}>
              <FiUser className="w-5 h-5" />
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`${textColor} hover:text-primary transition-colors focus:outline-none`}
          >
            {isMobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-b border-primary/10 shadow-2xl py-4 flex flex-col md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-6 py-3 text-textMain hover:text-primary hover:bg-black/5 transition-colors uppercase tracking-wide text-sm font-medium"
              >
                {link.name}
              </Link>
            ))}
            <div className="px-6 py-4 flex items-center space-x-6 border-t border-primary/10 mt-2">
              {isAuthenticated && (
                <Link to="/favourites" onClick={() => setIsMobileMenuOpen(false)} className="text-textMain hover:text-primary flex items-center gap-2 text-sm uppercase">
                  <FiHeart className="w-5 h-5" /> Favourites
                </Link>
              )}
               <Link to="/cart" onClick={() => setIsMobileMenuOpen(false)} className="text-textMain hover:text-primary flex items-center gap-2 text-sm uppercase">
                <FiShoppingCart className="w-5 h-5" /> Cart ({cartCount})
              </Link>
              {isAuthenticated ? (
                 <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="text-textMain hover:text-primary flex items-center gap-2 text-sm uppercase">
                  <FiUser className="w-5 h-5" /> Profile
                </Link>
              ) : (
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="text-textMain hover:text-primary flex items-center gap-2 text-sm uppercase">
                  <FiUser className="w-5 h-5" /> Login
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
