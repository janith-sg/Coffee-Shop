import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiShoppingCart, FiCoffee, FiStar, FiHeart } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const addItem = useCartStore((state) => state.addItem);

  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => (await api.get('/category')).data
  });

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: async () => (await api.get('/product')).data
  });

  const allCategories = ['All', ...categories.map((c: any) => c.name)];

  const filteredProducts = products.filter((product: any) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const catName = categories.find((c: any) => c.id === product.categoryId)?.name || 'Unknown';
    const matchesCategory = activeCategory === 'All' || catName === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (product: any) => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      quantity: 1
    });
    toast.success(`Added ${product.name} to cart`);
  };

  const { isAuthenticated } = useAuthStore();
  const queryClient = useQueryClient();

  const { data: favs = [], refetch: refetchFavs } = useQuery({
    queryKey: ['favourites'],
    queryFn: async () => (await api.get('/favourite')).data,
    enabled: isAuthenticated
  });

  const handleRateProduct = async (productId: string, rating: number) => {
    if (!isAuthenticated) {
      toast.error('Please login to rate products');
      return;
    }
    try {
      await api.post('/review', { productId, rating, comment: '' });
      toast.success('Rating submitted successfully!');
      queryClient.invalidateQueries({ queryKey: ['products'] });
    } catch (err: any) {
      toast.error('Failed to submit rating');
    }
  };

  const handleToggleFavourite = async (productId: string) => {
    if (!isAuthenticated) {
      toast.error('Please login to favourite products');
      return;
    }
    try {
      const res = await api.post(`/favourite/${productId}`);
      if (res.data.isAdded) {
        toast.success('Added to favourites!');
      } else {
        toast.success('Removed from favourites!');
      }
      queryClient.invalidateQueries({ queryKey: ['favourites'] });
    } catch (err) {
      toast.error('Failed to update favourites');
    }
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
    <div className="min-h-screen pt-32 pb-24 bg-white">
      {/* Subtle Background Orbs - Orange Theme */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-orange-100/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-orange-50/40 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-50/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-orange-500 text-sm uppercase tracking-[0.3em] font-semibold mb-2"
          >
            Our Collection
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gray-900 mb-4"
          >
            Our Menu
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
            Discover our handcrafted beverages made from the finest coffee beans sourced from around the world.
          </motion.p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          {/* Categories */}
          <div className="flex gap-3 overflow-x-auto pb-2 w-full md:w-auto scrollbar-hide">
            {allCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full whitespace-nowrap transition-all duration-300 font-medium text-sm ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-orange-400 to-orange-500 text-white shadow-lg shadow-orange-200'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-orange-300 hover:text-orange-600 shadow-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72 shrink-0">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search beverages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-full py-3 pl-12 pr-6 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Product Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          {isLoading ? (
            // Premium Loading Skeletons - White Theme
            [1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="bg-white rounded-2xl h-[400px] animate-pulse border border-gray-100 shadow-lg">
                <div className="h-56 bg-gradient-to-b from-orange-100 to-orange-50 rounded-t-2xl"></div>
                <div className="p-6 space-y-4">
                  <div className="h-6 bg-orange-100 rounded w-3/4"></div>
                  <div className="h-4 bg-orange-50 rounded w-full"></div>
                  <div className="h-4 bg-orange-50 rounded w-2/3"></div>
                  <div className="flex justify-between items-center pt-2">
                    <div className="h-8 bg-orange-100 rounded w-1/3"></div>
                    <div className="h-12 w-12 bg-orange-100 rounded-full"></div>
                  </div>
                </div>
              </div>
            ))
          ) : filteredProducts.length > 0 ? (
            filteredProducts.map((product: any, index: number) => (
              <motion.div
                key={product.id}
                variants={fadeInUp}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl border border-gray-100 hover:border-orange-200 transition-all duration-500 flex flex-col"
              >
                <div className="h-56 overflow-hidden relative bg-gradient-to-b from-orange-50 to-white shrink-0">
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-orange-200 bg-gradient-to-b from-orange-50 to-white">
                      <FiCoffee className="w-16 h-16" />
                    </div>
                  )}
                  
                  {/* Premium Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
                  
                  {/* Favorite Button */}
                  <button 
                    onClick={() => handleToggleFavourite(product.id)}
                    className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-gray-400 hover:shadow-lg transition-all border border-gray-100 z-10"
                  >
                    <FiHeart className={`w-5 h-5 transition-colors ${favs.includes(product.id) ? 'text-red-500 fill-red-500' : 'hover:text-orange-500'}`} />
                  </button>
                  
                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white shadow-md border border-gray-100 z-10">
                    <FiStar className="w-3.5 h-3.5 text-orange-400 fill-orange-400" />
                    <span className="text-gray-700 text-sm font-bold">
                      {product.averageRating > 0 ? product.averageRating.toFixed(1) : 'New'}
                    </span>
                    <span className="text-gray-400 text-xs">({product.reviewCount || 0})</span>
                  </div>

                  {/* Out of Stock Badge */}
                  {!product.isAvailable && (
                    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-20">
                      <span className="bg-red-500 text-white font-bold px-6 py-3 rounded-full shadow-2xl transform -rotate-6 border border-red-400/30">
                        Out of Stock
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="p-6 flex flex-col flex-grow bg-white">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-heading font-bold text-gray-800 group-hover:text-orange-600 transition-colors line-clamp-1" title={product.name}>
                      {product.name}
                    </h3>
                  </div>
                  <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-grow">{product.description}</p>
                  
                  {/* Interactive Star Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button 
                        key={star} 
                        onClick={() => handleRateProduct(product.id, star)}
                        className="hover:scale-125 transition-transform"
                      >
                         <FiStar className={`w-5 h-5 ${Math.round(product.averageRating || 0) >= star ? 'text-orange-400 fill-orange-400' : 'text-gray-300'}`} />
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-2xl font-bold text-orange-500">LKR {product.price}</span>
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={!product.isAvailable}
                      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                        product.isAvailable 
                          ? 'bg-gradient-to-r from-orange-400 to-orange-500 text-white hover:shadow-2xl hover:shadow-orange-200 hover:scale-110' 
                          : 'bg-gray-100 text-gray-300 cursor-not-allowed'
                      }`}
                    >
                      <FiShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-orange-50 border border-orange-100 mb-6">
                <FiCoffee className="w-12 h-12 text-orange-300" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-gray-800 mb-2">No beverages found</h3>
              <p className="text-gray-500 max-w-md mx-auto">We couldn't find anything matching your search. Please try a different term or category.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Menu;