import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { motion } from 'framer-motion';
import { FiPackage, FiBox, FiDollarSign, FiClock, FiTrendingUp, FiUsers, FiSettings, FiBarChart2 } from 'react-icons/fi';

const Admin = () => {
  const { user, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'Admin') {
      navigate('/');
    }
  }, [isAuthenticated, user, navigate]);

  if (!user || user.role !== 'Admin') return null;

  // Animation variants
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

  // Stats data with icons and colors
  const stats = [
    { 
      icon: FiPackage, 
      label: "Total Orders", 
      value: "156", 
      change: "+12%", 
      color: "from-orange-400 to-orange-500",
      bgColor: "from-orange-100 to-orange-200"
    },
    { 
      icon: FiBox, 
      label: "Total Products", 
      value: "42", 
      change: "+5%", 
      color: "from-blue-400 to-blue-500",
      bgColor: "from-blue-100 to-blue-200"
    },
    { 
      icon: FiDollarSign, 
      label: "Total Revenue", 
      value: "LKR 452K", 
      change: "+18%", 
      color: "from-green-400 to-green-500",
      bgColor: "from-green-100 to-green-200"
    },
    { 
      icon: FiClock, 
      label: "Pending Orders", 
      value: "12", 
      change: "-3%", 
      color: "from-yellow-400 to-yellow-500",
      bgColor: "from-yellow-100 to-yellow-200"
    }
  ];

  // Quick action cards
  const quickActions = [
    { icon: FiUsers, label: "Manage Users", desc: "View and manage user accounts" },
    { icon: FiBox, label: "Manage Products", desc: "Add, edit, or remove products" },
    { icon: FiPackage, label: "Manage Orders", desc: "View and process orders" },
    { icon: FiSettings, label: "Settings", desc: "Configure store settings" }
  ];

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
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <span className="inline-block text-orange-500 text-sm uppercase tracking-[0.3em] font-semibold mb-2">
                Administration
              </span>
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900">
                Admin Dashboard
              </h1>
              <div className="w-16 h-1 bg-gradient-to-r from-orange-400 to-orange-600 mt-4"></div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-gray-500 text-sm">System Online</span>
              </div>
              <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-gray-200 shadow-sm">
                <FiTrendingUp className="text-orange-500" />
                <span className="text-gray-500 text-sm">Last 30 days</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative bg-white rounded-2xl p-6 border border-gray-100 hover:border-orange-200 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-100/50 overflow-hidden"
            >
              {/* Gradient Border Effect */}
              <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${stat.color}`}></div>
              
              {/* Background Glow */}
              <div className={`absolute -right-12 -top-12 w-32 h-32 bg-gradient-to-br ${stat.bgColor} rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.bgColor} flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color.split(' ')[1].replace('to-', '')}`} />
                  </div>
                  <span className={`text-sm font-bold ${
                    stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {stat.change}
                  </span>
                </div>
                <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
                <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-2xl font-heading font-bold text-gray-900">Quick Actions</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-gray-200 to-transparent"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-orange-200 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-100/50 text-left"
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <action.icon className="w-6 h-6 text-orange-600" />
                  </div>
                  <span className="text-gray-800 font-bold">{action.label}</span>
                </div>
                <p className="text-gray-400 text-sm">{action.desc}</p>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Main Content Area */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl border border-gray-100 p-12 min-h-[400px] relative overflow-hidden group hover:border-orange-200 transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-orange-100/50"
        >
          {/* Decorative Elements */}
          <div className="absolute -right-24 -top-24 w-64 h-64 bg-orange-100/30 rounded-full blur-3xl"></div>
          <div className="absolute -left-24 -bottom-24 w-64 h-64 bg-orange-50/40 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center mb-6">
              <FiBarChart2 className="w-12 h-12 text-orange-600" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-gray-800 mb-3">Management Panels</h3>
            <p className="text-gray-500 max-w-md">
              Products, Categories, Orders management implementation goes here.
            </p>
            <div className="mt-6 flex gap-4">
              <span className="px-4 py-2 rounded-full bg-orange-50 border border-orange-200 text-orange-600 text-sm font-medium">
                Coming Soon
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Admin;