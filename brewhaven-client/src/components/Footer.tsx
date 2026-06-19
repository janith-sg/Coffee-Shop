import { Link } from 'react-router-dom';
import { FiInstagram, FiFacebook, FiTwitter, FiMapPin, FiPhone, FiMail, FiArrowRight } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-primary pt-20 pb-10">
      <div className="container mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Brand Section */}
        <div>
          <Link to="/" className="text-3xl font-heading font-bold text-white tracking-wider flex items-center gap-2 mb-6">
            <span className="text-accent">Brew</span>Haven.
          </Link>
          <p className="text-white/80 text-sm leading-relaxed mb-6">
            Everything we brew is crafted to perfection. Experience the finest coffee made from premium beans, served with passion in a luxury atmosphere.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-primary transition-colors duration-300">
              <FiInstagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-primary transition-colors duration-300">
              <FiFacebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-primary transition-colors duration-300">
              <FiTwitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-heading text-lg font-semibold mb-6 uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-4">
            {['Home', 'About Us', 'Our Menu', 'Find a Café', 'Contact Us'].map((link) => (
              <li key={link}>
                <Link to="#" className="text-white/80 text-sm hover:text-accent transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-heading text-lg font-semibold mb-6 uppercase tracking-wider">Contact Info</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-4">
              <FiMapPin className="text-accent w-5 h-5 mt-1 shrink-0" />
              <span className="text-white/80 text-sm leading-relaxed">123 Premium Coffee Boulevard,<br/>Colombo 00700, Sri Lanka</span>
            </li>
            <li className="flex items-center gap-4">
              <FiPhone className="text-accent w-5 h-5 shrink-0" />
              <span className="text-white/80 text-sm">+94 11 234 5678</span>
            </li>
            <li className="flex items-center gap-4">
              <FiMail className="text-accent w-5 h-5 shrink-0" />
              <span className="text-white/80 text-sm">hello@brewhaven.lk</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-heading text-lg font-semibold mb-6 uppercase tracking-wider">Newsletter</h4>
          <p className="text-white/80 text-sm leading-relaxed mb-6">
            Subscribe to receive updates, access to exclusive deals, and more.
          </p>
          <form className="relative" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full bg-white/10 border border-white/20 rounded-md py-3 pl-4 pr-12 text-sm text-white placeholder-white/50 focus:outline-none focus:border-accent transition-colors"
            />
            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-accent text-primary rounded hover:bg-white transition-colors">
              <FiArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

      {/* Copyright */}
      <div className="container mx-auto px-6 lg:px-12 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-white/60 text-sm">
          &copy; {new Date().getFullYear()} Brew Haven. All rights reserved.
        </p>
        <div className="flex space-x-6">
          <Link to="#" className="text-white/60 hover:text-white text-sm transition-colors">Privacy Policy</Link>
          <Link to="#" className="text-white/60 hover:text-white text-sm transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
