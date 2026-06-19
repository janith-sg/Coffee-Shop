import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiCheckCircle, FiArrowLeft, FiCreditCard, FiTruck, FiMapPin, FiPackage } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { useCartStore } from '../store/useCartStore';
import { useAuthStore } from '../store/useAuthStore';
import api from '../api/axios';

const Checkout = () => {
  const { items, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [formData, setFormData] = useState({
    addressLine1: '',
    addressLine2: '',
    city: '',
    postalCode: '',
    phoneNumber: '',
    notes: '',
    paymentMethod: 'Credit Card'
  });

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.1;
  const deliveryFee = 350;
  const total = subtotal + tax + deliveryFee;

  if (items.length === 0 && step !== 3) {
    navigate('/cart');
    return null;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    try {
      const orderData = {
        branchId: "60d5ecb8b392d700153c3c3a",
        totalAmount: total,
        status: "Pending",
        shippingAddress: `${formData.addressLine1}, ${formData.addressLine2}, ${formData.city}, ${formData.postalCode}`,
        phoneNumber: formData.phoneNumber,
        notes: formData.notes,
        paymentMethod: formData.paymentMethod,
        orderItems: items.map(item => ({
          productId: item.productId,
          productName: item.name,
          quantity: item.quantity,
          unitPrice: item.price
        }))
      };

      await api.post('/order', orderData);
      
      clearCart();
      setStep(3);
      toast.success('Order placed successfully!');
    } catch (error) {
      console.error('Order error:', error);
      toast.error('Failed to place order. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 bg-white relative overflow-hidden">
      {/* Subtle Background Orbs - Orange Theme */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-orange-100/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-orange-50/40 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-50/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 max-w-6xl relative z-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-orange-500 text-sm uppercase tracking-[0.3em] font-semibold mb-2">
            Secure Checkout
          </span>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-2">Checkout</h1>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-400 to-orange-600 mx-auto"></div>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center gap-3">
            {[1, 2, 3].map((num) => (
              <div key={num} className="flex items-center">
                <div 
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-500 ${
                    step >= num 
                      ? 'bg-gradient-to-r from-orange-400 to-orange-500 text-white shadow-lg shadow-orange-200' 
                      : 'bg-gray-100 text-gray-400 border border-gray-200'
                  }`}
                >
                  {step > num ? <FiCheckCircle className="w-5 h-5" /> : num}
                </div>
                {num < 3 && (
                  <div className={`w-16 h-0.5 transition-all duration-500 ${
                    step > num ? 'bg-gradient-to-r from-orange-400 to-orange-500' : 'bg-gray-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {step === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Shipping Form */}
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-orange-200 transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-orange-100/50"
            >
              <h2 className="text-2xl font-heading font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                  <FiMapPin className="text-orange-600 w-5 h-5" />
                </div>
                Delivery Details
              </h2>
              
              <div className="space-y-6">
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    value={user?.fullName || ''} 
                    readOnly 
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-gray-400 cursor-not-allowed" 
                  />
                </motion.div>
                
                <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">Phone Number *</label>
                    <input 
                      type="text" 
                      name="phoneNumber" 
                      value={formData.phoneNumber} 
                      onChange={handleChange} 
                      required 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all" 
                      placeholder="07X XXX XXXX" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-600 mb-2">City *</label>
                    <input 
                      type="text" 
                      name="city" 
                      value={formData.city} 
                      onChange={handleChange} 
                      required 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all" 
                      placeholder="Colombo" 
                    />
                  </div>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Address Line 1 *</label>
                  <input 
                    type="text" 
                    name="addressLine1" 
                    value={formData.addressLine1} 
                    onChange={handleChange} 
                    required 
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all" 
                    placeholder="Street address, P.O. box" 
                  />
                </motion.div>
                
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Address Line 2</label>
                  <input 
                    type="text" 
                    name="addressLine2" 
                    value={formData.addressLine2} 
                    onChange={handleChange} 
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all" 
                    placeholder="Apartment, suite, unit, etc." 
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Postal Code</label>
                  <input 
                    type="text" 
                    name="postalCode" 
                    value={formData.postalCode} 
                    onChange={handleChange} 
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all" 
                    placeholder="00700" 
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-600 mb-2">Delivery Notes (Optional)</label>
                  <textarea 
                    name="notes" 
                    value={formData.notes} 
                    onChange={handleChange} 
                    rows={3} 
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 px-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all resize-none" 
                    placeholder="Instructions for the driver..."
                  ></textarea>
                </motion.div>

                <motion.button 
                  variants={itemVariants}
                  onClick={() => {
                    if(!formData.phoneNumber || !formData.city || !formData.addressLine1) {
                      toast.error("Please fill all required fields");
                      return;
                    }
                    setStep(2);
                  }}
                  className="w-full bg-gradient-to-r from-orange-400 to-orange-500 text-white font-bold py-4 rounded-full hover:shadow-2xl hover:shadow-orange-200 transition-all duration-300 uppercase tracking-wider text-sm"
                >
                  Continue to Payment
                </motion.button>
              </div>
            </motion.div>

            {/* Order Summary Sidebar */}
            <div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-orange-200 transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-orange-100/50 sticky top-32"
              >
                <h3 className="text-xl font-heading font-bold text-gray-900 mb-6">Order Summary</h3>
                <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                  {items.map(item => (
                    <div key={item.productId} className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-100 to-orange-200 text-orange-600 flex items-center justify-center font-bold text-xs">
                          {item.quantity}
                        </span>
                        <span className="text-gray-700">{item.name}</span>
                      </div>
                      <span className="text-gray-500">LKR {item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
                
                <div className="border-t border-gray-200 pt-4 space-y-3 text-sm">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal</span>
                    <span className="text-gray-700">LKR {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Tax (10%)</span>
                    <span className="text-gray-700">LKR {tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-500">
                    <span>Delivery Fee</span>
                    <span className="text-gray-700">LKR {deliveryFee.toFixed(2)}</span>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200 flex justify-between items-center mt-4">
                    <span className="text-lg font-bold text-gray-900">Total</span>
                    <span className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-orange-500 bg-clip-text text-transparent">
                      LKR {total.toFixed(2)}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {step === 2 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-orange-200 transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-orange-100/50 mb-6">
              <h2 className="text-2xl font-heading font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                  <FiCreditCard className="text-orange-600 w-5 h-5" />
                </div>
                Payment Method
              </h2>
              
              <div className="space-y-4">
                <label className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-300 ${
                  formData.paymentMethod === 'Credit Card' 
                    ? 'border-orange-300 bg-orange-50 shadow-lg shadow-orange-100/50' 
                    : 'border-gray-200 hover:border-orange-200 bg-white'
                }`}>
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="Credit Card" 
                    checked={formData.paymentMethod === 'Credit Card'} 
                    onChange={handleChange} 
                    className="text-orange-500 focus:ring-orange-400 h-4 w-4" 
                  />
                  <div className="flex-1">
                    <span className="block text-gray-800 font-medium">Credit / Debit Card</span>
                    <span className="text-sm text-gray-500">Pay securely online</span>
                  </div>
                  <FiCreditCard className="w-6 h-6 text-gray-400" />
                </label>

                <label className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-300 ${
                  formData.paymentMethod === 'Cash on Delivery' 
                    ? 'border-orange-300 bg-orange-50 shadow-lg shadow-orange-100/50' 
                    : 'border-gray-200 hover:border-orange-200 bg-white'
                }`}>
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="Cash on Delivery" 
                    checked={formData.paymentMethod === 'Cash on Delivery'} 
                    onChange={handleChange} 
                    className="text-orange-500 focus:ring-orange-400 h-4 w-4" 
                  />
                  <div className="flex-1">
                    <span className="block text-gray-800 font-medium">Cash on Delivery</span>
                    <span className="text-sm text-gray-500">Pay when you receive your order</span>
                  </div>
                  <FiTruck className="w-6 h-6 text-gray-400" />
                </label>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setStep(1)} 
                className="px-6 py-4 rounded-full border border-gray-300 text-gray-600 hover:text-orange-600 hover:border-orange-300 transition-all duration-300 font-bold uppercase tracking-wider text-sm flex items-center gap-2"
              >
                <FiArrowLeft /> Back
              </button>
              <button 
                onClick={handlePlaceOrder}
                disabled={isProcessing}
                className="flex-1 bg-gradient-to-r from-orange-400 to-orange-500 text-white font-bold py-4 rounded-full hover:shadow-2xl hover:shadow-orange-200 transition-all duration-300 uppercase tracking-wider text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Processing Order...
                  </>
                ) : (
                  `Pay LKR ${total.toFixed(2)} & Place Order`
                )}
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center"
          >
            <div className="bg-white rounded-2xl p-12 border border-gray-100 hover:border-orange-200 transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-orange-100/50 flex flex-col items-center">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 0.6 }}
                className="w-28 h-28 rounded-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center mb-6"
              >
                <FiCheckCircle className="w-14 h-14 text-green-500" />
              </motion.div>
              <h2 className="text-4xl font-heading font-bold text-gray-900 mb-4">Order Confirmed!</h2>
              <p className="text-gray-500 mb-8 text-lg">Thank you for your purchase. We've received your order and our team is preparing it right now.</p>
              
              <div className="bg-orange-50 border border-orange-100 rounded-xl p-6 w-full text-left mb-8">
                <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <FiPackage className="text-orange-500" />
                  What happens next?
                </h4>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-orange-400"></div> 
                    You will receive an email confirmation shortly.
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-orange-400"></div> 
                    We will notify you when your order is out for delivery.
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-orange-400"></div> 
                    Estimated delivery time: <span className="text-gray-800 font-medium">30-45 minutes</span>
                  </li>
                </ul>
              </div>

              <div className="flex gap-4 w-full">
                <Link to="/profile" className="flex-1 px-6 py-4 rounded-full border border-gray-300 text-gray-600 hover:text-orange-600 hover:border-orange-300 transition-all duration-300 font-bold uppercase tracking-wider text-sm text-center">
                  View Orders
                </Link>
                <Link to="/menu" className="flex-1 bg-gradient-to-r from-orange-400 to-orange-500 text-white font-bold py-4 rounded-full hover:shadow-2xl hover:shadow-orange-200 transition-all duration-300 uppercase tracking-wider text-sm text-center">
                  Back to Menu
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Checkout;