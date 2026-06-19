import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCoffee, FiTruck, FiAward, FiChevronLeft, FiChevronRight, FiStar, FiHeart, FiClock } from 'react-icons/fi';
import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';

const sliderImages = [
  "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1507133750070-4cb014df6468?auto=format&fit=crop&q=80"
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const { data: featuredProducts = [] } = useQuery({
    queryKey: ['featured-products'],
    queryFn: async () => {
      const res = await api.get('/product');
      return res.data.slice(0, 4);
    }
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* FULL SCREEN HERO SLIDER */}
      <section className="relative h-screen w-full overflow-hidden bg-black">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide}
            src={sliderImages[currentSlide]}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full object-cover"
            alt={`Slide ${currentSlide + 1}`}
          />
        </AnimatePresence>
        
        {/* Very Subtle Dark Overlay - Just enough for text readability */}
        <div className="absolute inset-0 bg-black/20 z-10"></div>
        
        {/* Bottom Blur Gradient - Fades from transparent to dark with blur */}
        <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10"></div>
        
        {/* Bottom Blur Effect */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 backdrop-blur-sm bg-gradient-to-t from-black/30 via-transparent to-transparent z-10"></div>
        
        {/* Subtle Orange Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl z-0"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-400/5 rounded-full blur-3xl z-0"></div>

        {/* Hero Content */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <span className="inline-block px-6 py-2 border border-white/30 rounded-full text-white/90 text-sm uppercase tracking-[0.3em] font-medium bg-black/20 backdrop-blur-sm">
              Since 2024
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-white mb-6 leading-tight max-w-4xl"
          >
            Everything we brew, <br/> 
            <span className="bg-gradient-to-r from-orange-300 via-orange-400 to-orange-500 bg-clip-text text-transparent">crafted to perfection.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-white/90 mb-10 max-w-2xl font-light tracking-wide"
          >
            Premium coffee experiences, freshly prepared every day with passion and precision.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/menu" className="group relative bg-gradient-to-r from-orange-400 to-orange-500 text-white px-10 py-4 rounded-full font-bold uppercase tracking-wider hover:shadow-2xl hover:shadow-orange-500/30 transition-all duration-300 overflow-hidden">
              <span className="relative z-10">Explore Menu</span>
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
            <Link to="/find-cafe" className="group bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-10 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-white hover:text-black hover:border-white transition-all duration-300">
              Find a Café
            </Link>
          </motion.div>
        </div>

        {/* Slider Controls - Dark Theme with Orange Accents */}
        <button onClick={prevSlide} className="absolute left-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center rounded-full bg-black/30 hover:bg-orange-500 text-white hover:text-white transition-all backdrop-blur-sm border border-white/20 hover:border-orange-400">
          <FiChevronLeft className="w-6 h-6" />
        </button>
        <button onClick={nextSlide} className="absolute right-6 top-1/2 -translate-y-1/2 z-30 w-12 h-12 flex items-center justify-center rounded-full bg-black/30 hover:bg-orange-500 text-white hover:text-white transition-all backdrop-blur-sm border border-white/20 hover:border-orange-400">
          <FiChevronRight className="w-6 h-6" />
        </button>

        {/* Premium Indicator Dots */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-4">
          {sliderImages.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentSlide(i)}
              className={`transition-all duration-500 ${i === currentSlide ? 'w-12 h-1.5 bg-orange-400' : 'w-3 h-1.5 bg-white/40 hover:bg-white/60'}`}
            />
          ))}
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-24 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-white/40 text-xs uppercase tracking-[0.2em]"
        >
          <span>Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent"></div>
        </motion.div>
      </section>

      {/* WHY CHOOSE US - White Theme with Orange Accents */}
      <section className="py-28 bg-gradient-to-b from-white to-orange-50/30 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-100/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-50/50 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <span className="text-orange-500 text-sm uppercase tracking-[0.3em] font-semibold mb-2 block">Why Choose Us</span>
            <h2 className="text-5xl md:text-6xl font-heading font-bold text-gray-900 mb-4">Crafted with Passion</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto"></div>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">Experience coffee like never before</p>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center"
          >
            <motion.div 
              variants={fadeInUp}
              className="group flex flex-col items-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-2xl border border-orange-100 hover:border-orange-300 transition-all duration-500"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-orange-200 transition-all duration-500">
                <FiCoffee className="w-10 h-10 text-orange-600" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-gray-800 mb-3">Premium Beans</h3>
              <p className="text-gray-500 leading-relaxed">We source only the top 1% of Arabica beans globally, ensuring a perfect cup every time.</p>
            </motion.div>
            
            <motion.div 
              variants={fadeInUp}
              className="group flex flex-col items-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-2xl border border-orange-100 hover:border-orange-300 transition-all duration-500"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-orange-200 transition-all duration-500">
                <FiAward className="w-10 h-10 text-orange-600" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-gray-800 mb-3">Master Roasters</h3>
              <p className="text-gray-500 leading-relaxed">Our beans are roasted to perfection by award-winning artisans to bring out unique flavor profiles.</p>
            </motion.div>
            
            <motion.div 
              variants={fadeInUp}
              className="group flex flex-col items-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-2xl border border-orange-100 hover:border-orange-300 transition-all duration-500"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-orange-200 transition-all duration-500">
                <FiTruck className="w-10 h-10 text-orange-600" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-gray-800 mb-3">Fast Delivery</h3>
              <p className="text-gray-500 leading-relaxed">Enjoy our premium coffee from the comfort of your home with our lightning-fast delivery service.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FEATURED DRINKS - White Theme */}
      <section className="py-28 bg-white relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-50/50 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-100/20 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <motion.span 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-block text-orange-500 text-sm uppercase tracking-[0.3em] font-semibold mb-2"
              >
                Our Collection
              </motion.span>
              <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-4"
              >
                Featured Drinks
              </motion.h2>
              <motion.div 
                initial={{ opacity: 0, width: 0 }}
                whileInView={{ opacity: 1, width: 80 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="h-1 bg-gradient-to-r from-orange-400 to-orange-600"
              ></motion.div>
            </div>
            <Link to="/menu" className="hidden md:flex items-center gap-3 text-orange-500 font-bold hover:text-orange-600 transition-colors uppercase tracking-wide group">
              View Full Menu 
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {featuredProducts.length > 0 ? featuredProducts.map((product: any, index: number) => (
              <motion.div 
                key={product.id}
                variants={fadeInUp}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-orange-100 hover:border-orange-300 transition-all duration-500"
              >
                <div className="h-64 overflow-hidden relative bg-gradient-to-b from-orange-50 to-white">
                  {product.imageUrl ? (
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-orange-200 bg-gradient-to-b from-orange-50 to-white">
                      <FiCoffee className="w-16 h-16" />
                    </div>
                  )}
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
                  
                  {/* Price Badge */}
                  <div className="absolute top-4 right-4 bg-white shadow-lg text-orange-600 text-sm font-bold px-4 py-2 rounded-full border border-orange-200">
                    LKR {product.price}
                  </div>
                  
                  {/* Favorite Button */}
                  <button className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-gray-400 hover:text-orange-500 hover:shadow-lg transition-all border border-orange-100">
                    <FiHeart className="w-5 h-5" />
                  </button>

                  {/* Rating Badge */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-md flex items-center gap-1.5">
                    <FiStar className="w-4 h-4 fill-orange-400 text-orange-400" />
                    <span className="text-sm font-bold text-gray-700">4.8</span>
                  </div>
                </div>
                
                <div className="p-6 bg-white">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-heading font-bold text-gray-800 group-hover:text-orange-600 transition-colors">{product.name}</h3>
                  </div>
                  <p className="text-gray-500 text-sm line-clamp-2 mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <FiClock className="w-4 h-4" />
                      <span>5-10 min</span>
                    </div>
                    <Link to="/menu" className="inline-flex items-center gap-2 text-orange-500 font-bold text-sm hover:text-orange-600 transition-colors group/link">
                      Order Now 
                      <FiArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )) : (
              // Premium Skeleton Loaders
              [1, 2, 3, 4].map((i) => (
                <div key={i} className="rounded-2xl h-[400px] bg-gray-50 border border-orange-100 animate-pulse">
                  <div className="h-64 bg-gradient-to-b from-orange-100 to-orange-50"></div>
                  <div className="p-6 space-y-4">
                    <div className="h-6 bg-orange-100 rounded w-3/4"></div>
                    <div className="h-4 bg-orange-50 rounded w-full"></div>
                    <div className="h-4 bg-orange-50 rounded w-2/3"></div>
                  </div>
                </div>
              ))
            )}
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center md:hidden"
          >
            <Link to="/menu" className="inline-flex items-center gap-3 text-orange-500 font-bold hover:text-orange-600 transition-colors uppercase tracking-wide group">
              View Full Menu 
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA SECTION - Orange & White Theme */}
      <section className="py-20 bg-gradient-to-r from-orange-400 to-orange-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        </div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              Ready for the Perfect Cup?
            </h2>
            <p className="text-white/90 text-xl mb-8 font-light">
              Visit us today and experience the art of premium coffee making.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/menu" className="bg-white text-orange-500 px-10 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-orange-50 transition-all duration-300 shadow-lg hover:shadow-xl">
                Explore Menu
              </Link>
              <Link to="/find-cafe" className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-full font-bold uppercase tracking-wider hover:bg-white hover:text-orange-500 transition-all duration-300">
                Find a Café
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;