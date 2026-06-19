import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiLogOut, FiPackage, FiSettings, FiClock, FiMapPin, FiTruck, FiCheckCircle, FiAlertCircle, FiUserCheck } from 'react-icons/fi';
import { useAuthStore } from '../store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios';

const Profile = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMyOrders = async () => {
      try {
        const res = await api.get('/order/my-orders');
        setOrders(res.data);
      } catch (error) {
        console.error('Failed to fetch orders:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (user) {
      fetchMyOrders();
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  if (!user) return null;

  // Get status icon and color
  const getStatusConfig = (status: string) => {
    const configs: Record<string, { icon: any; color: string; bgColor: string }> = {
      'Pending': { 
        icon: FiClock, 
        color: 'text-yellow-500', 
        bgColor: 'bg-yellow-50 border-yellow-200' 
      },
      'Processing': { 
        icon: FiTruck, 
        color: 'text-blue-500', 
        bgColor: 'bg-blue-50 border-blue-200' 
      },
      'Completed': { 
        icon: FiCheckCircle, 
        color: 'text-green-500', 
        bgColor: 'bg-green-50 border-green-200' 
      },
      'Cancelled': { 
        icon: FiAlertCircle, 
        color: 'text-red-500', 
        bgColor: 'bg-red-50 border-red-200' 
      }
    };
    return configs[status] || configs['Pending'];
  };

  // Animation variants
  const fadeInUp = {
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
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <span className="inline-block text-orange-500 text-sm uppercase tracking-[0.3em] font-semibold mb-2">
            Welcome Back
          </span>
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-2">My Account</h1>
          <div className="w-16 h-1 bg-gradient-to-r from-orange-400 to-orange-600"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-orange-200 transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-orange-100/50 mb-6 flex flex-col items-center text-center"
            >
              <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center text-4xl font-bold text-orange-600 mb-4 shadow-lg overflow-hidden">
                {user.profileImageUrl ? (
                  <img src={user.profileImageUrl} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  user.fullName?.charAt(0) || 'U'
                )}
              </div>
              <h3 className="text-xl font-heading font-bold text-gray-800 mb-1">{user.fullName}</h3>
              <p className="text-gray-500 text-sm">{user.email}</p>
              <span className="mt-2 px-3 py-1 rounded-full bg-gradient-to-r from-orange-100 to-orange-200 text-orange-600 text-xs font-medium">
                {user.role}
              </span>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl border border-gray-100 hover:border-orange-200 transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-orange-100/50 overflow-hidden"
            >
              <button 
                onClick={() => setActiveTab('orders')}
                className={`w-full flex items-center gap-3 px-6 py-4 text-left transition-all duration-300 ${
                  activeTab === 'orders' 
                    ? 'bg-gradient-to-r from-orange-50 to-orange-100/50 text-orange-600 border-l-4 border-orange-400 font-bold' 
                    : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50/50 border-l-4 border-transparent'
                }`}
              >
                <FiPackage className={activeTab === 'orders' ? 'text-orange-500' : 'text-gray-400'} /> 
                Order History
              </button>
              <button 
                onClick={() => setActiveTab('settings')}
                className={`w-full flex items-center gap-3 px-6 py-4 text-left transition-all duration-300 ${
                  activeTab === 'settings' 
                    ? 'bg-gradient-to-r from-orange-50 to-orange-100/50 text-orange-600 border-l-4 border-orange-400 font-bold' 
                    : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50/50 border-l-4 border-transparent'
                }`}
              >
                <FiSettings className={activeTab === 'settings' ? 'text-orange-500' : 'text-gray-400'} /> 
                Account Settings
              </button>
              
              {user.role === 'Admin' && (
                <button 
                  onClick={() => navigate('/admin')}
                  className="w-full flex items-center gap-3 px-6 py-4 text-left text-orange-500 hover:bg-orange-50/50 transition-all duration-300 border-l-4 border-transparent hover:border-orange-300 font-medium"
                >
                  <FiUserCheck className="text-orange-500" /> Admin Dashboard
                </button>
              )}

              <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-6 py-4 text-left text-red-500 hover:bg-red-50/50 transition-all duration-300 border-l-4 border-transparent hover:border-red-300"
              >
                <FiLogOut className="text-red-500" /> Logout
              </button>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <motion.div 
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-orange-200 transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-orange-100/50 min-h-[500px]"
            >
              {activeTab === 'orders' && (
                <div>
                  <h2 className="text-2xl font-heading font-bold text-gray-800 mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                      <FiPackage className="text-orange-600 w-5 h-5" />
                    </div>
                    Order History
                  </h2>
                  
                  {isLoading ? (
                    <div className="space-y-4">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="h-32 bg-gray-50 rounded-xl animate-pulse border border-gray-100"></div>
                      ))}
                    </div>
                  ) : orders.length > 0 ? (
                    <div className="space-y-6">
                      {orders.map((order: any) => {
                        const statusConfig = getStatusConfig(order.status);
                        const StatusIcon = statusConfig.icon;
                        
                        return (
                          <motion.div 
                            key={order.id} 
                            variants={fadeInUp}
                            initial="hidden"
                            animate="visible"
                            className="bg-gray-50 border border-gray-100 rounded-xl p-6 hover:border-orange-200 transition-all duration-300 hover:shadow-lg"
                          >
                            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6 pb-4 border-b border-gray-200">
                              <div>
                                <p className="text-gray-400 text-sm mb-1">
                                  Order #{order.id.slice(-8).toUpperCase()}
                                </p>
                                <div className="flex items-center gap-2 text-gray-500 font-medium">
                                  <FiClock className="text-orange-500" />
                                  {new Date(order.orderDate).toLocaleDateString()} at {new Date(order.orderDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                </div>
                              </div>
                              <div className="flex flex-col items-start md:items-end gap-2">
                                <span className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${statusConfig.bgColor} ${statusConfig.color}`}>
                                  <StatusIcon className="w-3.5 h-3.5" />
                                  {order.status}
                                </span>
                                <span className="text-2xl font-bold bg-gradient-to-r from-orange-400 to-orange-500 bg-clip-text text-transparent">
                                  LKR {order.totalAmount.toFixed(2)}
                                </span>
                              </div>
                            </div>
                            
                            <div className="space-y-3 mb-6">
                              {order.orderItems.map((item: any) => (
                                <div key={item.id} className="flex justify-between text-sm">
                                  <div className="flex items-center gap-2">
                                    <span className="text-gray-400">{item.quantity}x</span>
                                    <span className="text-gray-700">{item.productName}</span>
                                  </div>
                                  <span className="text-gray-500">LKR {(item.unitPrice * item.quantity).toFixed(2)}</span>
                                </div>
                              ))}
                            </div>

                            <div className="bg-white p-4 rounded-xl flex items-start gap-3 text-sm text-gray-500 border border-gray-100">
                              <FiMapPin className="text-orange-500 mt-0.5 shrink-0" />
                              <span>{order.shippingAddress}</span>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-16">
                      <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center mx-auto mb-6">
                        <FiPackage className="w-12 h-12 text-orange-400" />
                      </div>
                      <h3 className="text-2xl font-heading font-bold text-gray-800 mb-2">No orders yet</h3>
                      <p className="text-gray-500 mb-6">When you place an order, it will appear here.</p>
                      <button 
                        onClick={() => navigate('/menu')}
                        className="bg-gradient-to-r from-orange-400 to-orange-500 text-white font-bold py-3 px-8 rounded-full hover:shadow-2xl hover:shadow-orange-200 transition-all duration-300 uppercase tracking-wider text-sm"
                      >
                        Start Exploring
                      </button>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'settings' && (
                <div>
                  <h2 className="text-2xl font-heading font-bold text-gray-800 mb-6 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center">
                      <FiSettings className="text-orange-600 w-5 h-5" />
                    </div>
                    Account Settings
                  </h2>
                  
                  <div className="space-y-6 max-w-2xl">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-2">Full Name</label>
                      <div className="relative group">
                        <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                        <input 
                          type="text" 
                          defaultValue={user.fullName}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-4 text-gray-500 cursor-not-allowed"
                          readOnly
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-2">Email Address</label>
                      <div className="relative group">
                        <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                        <input 
                          type="email" 
                          defaultValue={user.email}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-4 text-gray-500 cursor-not-allowed"
                          readOnly
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-2">Role</label>
                      <div className="relative group">
                        <FiUserCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                        <input 
                          type="text" 
                          defaultValue={user.role}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-12 pr-4 text-gray-500 cursor-not-allowed"
                          readOnly
                        />
                      </div>
                    </div>

                    <div className="mt-6 p-4 rounded-xl bg-orange-50 border border-orange-200">
                      <p className="text-orange-600 text-sm flex items-center gap-2">
                        <FiAlertCircle className="w-4 h-4" />
                        To update your personal information, please contact customer support.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;