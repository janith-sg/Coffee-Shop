import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiClock, FiSearch, FiStar, FiCoffee, FiWifi, FiSun, FiUsers } from 'react-icons/fi';

const branches = [
  {
    id: 1,
    name: "Colombo 07 Flagship",
    address: "123 Premium Coffee Boulevard, Colombo 00700",
    phone: "+94 11 234 5678",
    hours: "7:00 AM - 11:00 PM",
    features: ["Drive-thru", "Free Wi-Fi", "Outdoor Seating", "Meeting Rooms"],
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800&h=600",
    rating: 4.9,
    reviews: 342
  },
  {
    id: 2,
    name: "Galle Fort Heritage",
    address: "28 Church Street, Galle Fort, Galle",
    phone: "+94 91 234 5678",
    hours: "8:00 AM - 9:00 PM",
    features: ["Heritage View", "Free Wi-Fi", "Outdoor Seating", "Live Music"],
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800&h=600",
    rating: 4.6,
    reviews: 156
  },
  {
    id: 3,
    name: "Kandy City Center",
    address: "78 Dalada Veediya, Kandy",
    phone: "+94 81 234 5678",
    hours: "7:30 AM - 9:30 PM",
    features: ["Scenic View", "Free Wi-Fi", "Bakery"],
    image: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&q=80&w=800&h=600",
    rating: 4.8,
    reviews: 289
  },
  {
    id: 4,
    name: "Nuwara Eliya Tea Garden",
    address: "45 Grand Hotel Road, Nuwara Eliya",
    phone: "+94 52 234 5678",
    hours: "8:30 AM - 8:00 PM",
    features: ["Tea Garden", "Free Wi-Fi", "Mountain View", "Fireplace"],
    image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&q=80&w=800&h=600",
    rating: 4.8,
    reviews: 203
  },
  {
    id: 5,
    name: "Mount Lavinia Beachside",
    address: "45 Beach Road, Mount Lavinia",
    phone: "+94 11 234 5679",
    hours: "8:00 AM - 10:00 PM",
    features: ["Ocean View", "Free Wi-Fi", "Pet Friendly"],
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800&h=600",
    rating: 4.7,
    reviews: 218
  },
  {
    id: 6,
    name: "Negombo Lagoon View",
    address: "156 Beach Road, Negombo",
    phone: "+94 31 234 5678",
    hours: "7:00 AM - 10:30 PM",
    features: ["Lagoon View", "Free Wi-Fi", "Seafood", "Sunset Deck"],
    image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&q=80&w=800&h=600",
    rating: 4.5,
    reviews: 134
  },
  {
    id: 7,
    name: "Ella Hilltop Cafe",
    address: "23 Passara Road, Ella",
    phone: "+94 57 234 5678",
    hours: "8:00 AM - 9:30 PM",
    features: ["Mountain View", "Free Wi-Fi", "Hiking Trails", "Organic Food"],
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800&h=600",
    rating: 4.9,
    reviews: 267
  },
  {
    id: 8,
    name: "Bentota Riverside",
    address: "78 Galle Road, Bentota",
    phone: "+94 34 234 5678",
    hours: "7:30 AM - 10:00 PM",
    features: ["River View", "Free Wi-Fi", "Pool Access", "Breakfast Buffet"],
    image: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&q=80&w=800&h=600",
    rating: 4.4,
    reviews: 98
  },
  {
    id: 9,
    name: "Trincomalee Beachfront",
    address: "56 Nilaveli Road, Trincomalee",
    phone: "+94 26 234 5678",
    hours: "7:00 AM - 11:00 PM",
    features: ["Beach View", "Free Wi-Fi", "Water Sports", "BBQ Night"],
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800&h=600",
    rating: 4.3,
    reviews: 87
  }
];

const FindCafe = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBranches = branches.filter(branch => 
    branch.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    branch.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get icon for feature
  const getFeatureIcon = (feature: string) => {
    if (feature.includes('Wi-Fi')) return FiWifi;
    if (feature.includes('Outdoor') || feature.includes('Ocean') || feature.includes('Scenic') || feature.includes('Mountain') || feature.includes('River') || feature.includes('Beach') || feature.includes('Lagoon') || feature.includes('Tea') || feature.includes('Heritage')) return FiSun;
    if (feature.includes('Pet')) return FiUsers;
    if (feature.includes('Meeting') || feature.includes('Live')) return FiUsers;
    return FiCoffee;
  };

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
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-orange-500 text-sm uppercase tracking-[0.3em] font-semibold mb-2"
          >
            Visit Us
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gray-900 mb-4"
          >
            Find a Café
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 80 }}
            transition={{ delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto mb-6"
          ></motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-500 max-w-2xl mx-auto"
          >
            Discover your nearest Brew Haven and join us for an exceptional coffee experience in a luxury atmosphere. 
            With {branches.length} locations across Sri Lanka, we're never far away.
          </motion.p>
        </div>

        {/* Search */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="max-w-2xl mx-auto mb-16"
        >
          <div className="relative group">
            <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-orange-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search by city, area, or feature..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-full py-4 pl-14 pr-6 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all shadow-lg"
            />
          </div>
        </motion.div>

        {/* Branches Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredBranches.length > 0 ? filteredBranches.map((branch) => (
            <motion.div 
              key={branch.id}
              variants={fadeInUp}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-gray-100 hover:border-orange-200 transition-all duration-500 flex flex-col"
            >
              {/* Image Section */}
              <div className="h-52 overflow-hidden relative bg-gray-100">
                <img 
                  src={branch.image} 
                  alt={branch.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent"></div>
                
                {/* Rating Badge */}
                <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm shadow-md border border-gray-100">
                  <FiStar className="w-3.5 h-3.5 text-orange-400 fill-orange-400" />
                  <span className="text-gray-700 text-sm font-bold">{branch.rating}</span>
                  <span className="text-gray-400 text-xs">({branch.reviews})</span>
                </div>
                
                {/* Status Badge */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50/90 backdrop-blur-sm border border-green-200">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-green-600 text-xs font-medium uppercase tracking-wider">Open Now</span>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow bg-white">
                <h3 className="text-2xl font-heading font-bold text-gray-800 group-hover:text-orange-600 transition-colors mb-4">
                  {branch.name}
                </h3>
                
                <div className="space-y-3 mb-6 flex-grow">
                  <div className="flex items-start gap-3 text-gray-500 text-sm">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center shrink-0 mt-0.5">
                      <FiMapPin className="text-orange-600 w-4 h-4" />
                    </div>
                    <span className="leading-relaxed">{branch.address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-500 text-sm">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center shrink-0">
                      <FiPhone className="text-blue-600 w-4 h-4" />
                    </div>
                    <span>{branch.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-500 text-sm">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center shrink-0">
                      <FiClock className="text-purple-600 w-4 h-4" />
                    </div>
                    <span>{branch.hours}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100">
                  {branch.features.map((feature, idx) => {
                    const Icon = getFeatureIcon(feature);
                    return (
                      <span 
                        key={idx} 
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-orange-50 text-orange-600 text-xs font-medium rounded-full border border-orange-100"
                      >
                        <Icon className="w-3 h-3" />
                        {feature}
                      </span>
                    );
                  })}
                </div>

                {/* Action Button */}
                <button className="mt-4 w-full bg-gradient-to-r from-orange-400 to-orange-500 text-white font-medium py-3 rounded-xl hover:shadow-2xl hover:shadow-orange-200 transition-all duration-300 text-sm uppercase tracking-wider">
                  Get Directions
                </button>
              </div>
            </motion.div>
          )) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-full py-20 text-center"
            >
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-orange-50 border border-orange-100 mb-6">
                <FiMapPin className="w-12 h-12 text-orange-300" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-gray-800 mb-2">No locations found</h3>
              <p className="text-gray-500">We couldn't find any cafés matching your search.</p>
            </motion.div>
          )}
        </motion.div>

        {/* Stats Section */}
        {filteredBranches.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center shadow-lg hover:shadow-2xl hover:border-orange-200 transition-all duration-500">
              <p className="text-3xl font-bold text-orange-500">{branches.length}+</p>
              <p className="text-gray-500 text-sm mt-1">Locations Islandwide</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center shadow-lg hover:shadow-2xl hover:border-orange-200 transition-all duration-500">
              <p className="text-3xl font-bold text-orange-500">4.7★</p>
              <p className="text-gray-500 text-sm mt-1">Average Customer Rating</p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-gray-100 text-center shadow-lg hover:shadow-2xl hover:border-orange-200 transition-all duration-500">
              <p className="text-3xl font-bold text-orange-500">16hrs</p>
              <p className="text-gray-500 text-sm mt-1">Open Daily for You</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default FindCafe;