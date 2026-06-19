import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiTrash2, FiMinus, FiPlus, FiArrowRight, FiShoppingBag, FiCoffee, FiTruck, FiClock } from 'react-icons/fi';
import { useCartStore } from '../store/useCartStore';

const Cart = () => {
  const { items, removeItem, updateQuantity, clearCart } = useCartStore();
  const navigate = useNavigate();

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.1;
  const deliveryFee = subtotal > 500 ? 0 : 50;
  const total = subtotal + tax + deliveryFee;

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-24 bg-white relative overflow-hidden flex items-center justify-center">
        {/* Subtle Background Orbs - Orange Theme */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 -left-48 w-96 h-96 bg-orange-100/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-orange-50/40 rounded-full blur-3xl"></div>
        </div>

        <div className="text-center px-6 relative z-10">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", duration: 0.6 }}
            className="w-32 h-32 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center mx-auto mb-8"
          >
            <FiShoppingBag className="w-14 h-14 text-orange-600" />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4"
          >
            Your Cart is Empty
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-gray-500 mb-8 max-w-md mx-auto"
          >
            Looks like you haven't added any of our delicious beverages to your cart yet.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Link to="/menu" className="group inline-flex items-center gap-3 bg-gradient-to-r from-orange-400 to-orange-500 text-white font-bold py-4 px-8 rounded-full hover:shadow-2xl hover:shadow-orange-200 transition-all duration-300 uppercase tracking-wider text-sm">
              Browse Menu <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 bg-white relative overflow-hidden">
      {/* Subtle Background Orbs - Orange Theme */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-orange-100/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-orange-50/40 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-50/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <span className="inline-block text-orange-500 text-sm uppercase tracking-[0.3em] font-semibold mb-2">
            Your Order
          </span>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-2">Shopping Cart</h1>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-400 to-orange-600"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item, index) => (
              <motion.div 
                key={item.productId}
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-2xl p-4 sm:p-6 border border-gray-100 hover:border-orange-200 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-100/50 flex flex-col sm:flex-row items-center gap-6"
              >
                <div className="w-full sm:w-24 h-24 rounded-xl bg-gradient-to-b from-orange-50 to-white border border-orange-100 overflow-hidden shrink-0">
                  {item.imageUrl ? (
                     <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                     <div className="w-full h-full flex items-center justify-center text-orange-200">
                       <FiCoffee className="w-10 h-10" />
                     </div>
                  )}
                </div>
                
                <div className="flex-grow text-center sm:text-left w-full">
                  <h3 className="text-lg font-heading font-bold text-gray-800 group-hover:text-orange-600 transition-colors mb-1">{item.name}</h3>
                  <p className="text-orange-500 font-bold text-lg">LKR {item.price}</p>
                </div>

                <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="flex items-center bg-orange-50 rounded-full border border-orange-100 p-1">
                    <button 
                      onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1))}
                      className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:text-orange-600 hover:bg-orange-100 transition-all"
                    >
                      <FiMinus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center text-gray-800 font-medium text-sm">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:text-orange-600 hover:bg-orange-100 transition-all"
                    >
                      <FiPlus className="w-4 h-4" />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeItem(item.productId)}
                    className="text-gray-300 hover:text-red-500 hover:bg-red-50 p-3 rounded-full transition-all"
                    title="Remove item"
                  >
                    <FiTrash2 className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex justify-between items-center pt-4"
            >
              <button 
                onClick={clearCart}
                className="text-gray-400 hover:text-red-500 text-sm font-medium transition-colors"
              >
                Clear Cart
              </button>
              <span className="text-gray-400 text-sm">{items.length} items in cart</span>
            </motion.div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-orange-200 transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-orange-100/50 sticky top-32"
            >
              <h3 className="text-2xl font-heading font-bold text-gray-900 mb-6">Order Summary</h3>
              
              {/* Delivery Info */}
              <div className="flex items-center gap-3 bg-orange-50 rounded-xl p-3 mb-6 border border-orange-100">
                {deliveryFee === 0 ? (
                  <FiTruck className="text-green-500 w-5 h-5" />
                ) : (
                  <FiClock className="text-orange-500 w-5 h-5" />
                )}
                <div className="flex-1">
                  <p className="text-gray-400 text-xs uppercase tracking-wider">Delivery</p>
                  <p className="text-gray-800 text-sm font-medium">
                    {deliveryFee === 0 ? 'Free Delivery' : `LKR ${deliveryFee} delivery fee`}
                  </p>
                </div>
                {deliveryFee === 0 && (
                  <span className="text-green-500 text-xs font-bold uppercase bg-green-50 px-2 py-1 rounded">Free</span>
                )}
              </div>

              <div className="space-y-3 mb-8 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span className="text-gray-800 font-medium">LKR {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Tax (10%)</span>
                  <span className="text-gray-800 font-medium">LKR {tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Delivery Fee</span>
                  <span className="text-gray-800 font-medium">LKR {deliveryFee.toFixed(2)}</span>
                </div>
                
                <div className="pt-4 border-t border-gray-200 flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <span className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-orange-500 bg-clip-text text-transparent">
                    LKR {total.toFixed(2)}
                  </span>
                </div>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="group w-full bg-gradient-to-r from-orange-400 to-orange-500 text-white font-bold py-4 rounded-full hover:shadow-2xl hover:shadow-orange-200 transition-all duration-300 uppercase tracking-wider text-sm flex items-center justify-center gap-2"
              >
                Proceed to Checkout
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Continue Shopping Link */}
              <Link to="/menu" className="block text-center mt-4 text-gray-400 hover:text-orange-500 text-sm transition-colors">
                Continue Shopping
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;