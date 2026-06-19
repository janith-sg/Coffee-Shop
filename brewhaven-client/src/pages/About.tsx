import { motion } from 'framer-motion';
import { FiCoffee, FiAward, FiHeart, FiUsers, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const About = () => {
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
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 bg-white relative overflow-hidden">
      {/* Subtle Background Orbs - Orange Theme */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-orange-100/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-orange-50/40 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-50/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-orange-500 text-sm uppercase tracking-[0.3em] font-semibold mb-2"
          >
            About Us
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-gray-900 mb-6"
          >
            Our Story
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 80 }}
            transition={{ delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto mb-8"
          ></motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-500 text-lg max-w-3xl mx-auto leading-relaxed"
          >
            Born from a passion for exceptional coffee and a desire to create a sanctuary for coffee lovers. 
            Brew Haven is more than just a café; it's an experience crafted with love, precision, and the finest beans the world has to offer.
          </motion.p>
        </div>

        {/* Feature Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24"
        >
          {[
            { icon: FiCoffee, title: "Artisan Coffee", desc: "Expertly roasted beans from sustainable farms across the coffee belt." },
            { icon: FiAward, title: "Premium Quality", desc: "Award-winning baristas dedicated to the perfect pour every time." },
            { icon: FiHeart, title: "Made with Love", desc: "Every cup is prepared with utmost care and attention to detail." },
            { icon: FiUsers, title: "Community First", desc: "A welcoming space designed to bring people together over great coffee." }
          ].map((feature, index) => (
            <motion.div 
              key={index}
              variants={fadeInUp}
              className="group relative bg-white rounded-2xl p-8 text-center border border-gray-100 hover:border-orange-200 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-100/50"
            >
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-orange-200 transition-all duration-500">
                <feature.icon className="w-10 h-10 text-orange-600" />
              </div>
              <h3 className="text-xl font-heading font-bold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Image & Text Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-orange-200/30 to-orange-300/20 -rotate-3 rounded-2xl transform"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent rounded-2xl z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80" 
              alt="Barista making coffee" 
              className="relative rounded-2xl w-full h-[500px] object-cover shadow-2xl"
            />
            {/* Decorative Badge */}
            <div className="absolute -bottom-6 -right-6 z-20 bg-gradient-to-r from-orange-400 to-orange-500 text-white px-6 py-3 rounded-full shadow-2xl shadow-orange-200">
              <span className="font-bold text-sm">Est. 2024</span>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <span className="inline-block text-orange-500 text-sm uppercase tracking-[0.3em] font-semibold">
              Our Journey
            </span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900">The Pursuit of Perfection</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-orange-400 to-orange-600"></div>
            <p className="text-gray-600 leading-relaxed">
              Our journey began with a simple question: What does the perfect cup of coffee taste like? 
              This question sent our founders on a global expedition, visiting coffee farms in Ethiopia, Colombia, and Brazil.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We realized that perfection isn't just about the beans. It's about the entire journey—from the soil it grows in, to the hands that pick it, the heat that roasts it, and finally, the barista who extracts it.
            </p>
            <p className="text-gray-600 leading-relaxed font-medium">
              <span className="text-orange-500">Today, Brew Haven stands as a testament to that journey.</span> We invite you to taste the result of our obsession.
            </p>
            
            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="pt-4"
            >
              <Link 
                to="/menu" 
                className="group inline-flex items-center gap-3 bg-gradient-to-r from-orange-400 to-orange-500 text-white px-8 py-4 rounded-full font-bold uppercase tracking-wider hover:shadow-2xl hover:shadow-orange-200 transition-all duration-300"
              >
                Explore Our Menu
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;