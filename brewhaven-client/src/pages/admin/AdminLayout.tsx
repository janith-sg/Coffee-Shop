import { useEffect } from 'react';
import { Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { 
  FiHome, FiUsers, FiBox, FiList, FiShoppingBag, 
  FiMapPin, FiStar, FiMessageSquare, FiMail
} from 'react-icons/fi';

const AdminLayout = () => {
  const { user, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'Admin') {
      navigate('/');
    }
  }, [isAuthenticated, user, navigate]);

  if (!user || user.role !== 'Admin') return null;

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: FiHome },
    { name: 'Orders', path: '/admin/orders', icon: FiShoppingBag },
    { name: 'Products', path: '/admin/products', icon: FiBox },
    { name: 'Categories', path: '/admin/categories', icon: FiList },
    { name: 'Users', path: '/admin/users', icon: FiUsers },
    { name: 'Branches', path: '/admin/branches', icon: FiMapPin },
    { name: 'Reviews', path: '/admin/reviews', icon: FiStar },
    { name: 'Contacts', path: '/admin/contacts', icon: FiMessageSquare },
    { name: 'Newsletter', path: '/admin/newsletter', icon: FiMail },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 bg-background flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 shrink-0 p-6 glass bg-white m-4 rounded-xl h-fit sticky top-28 border border-primary/10 shadow-sm">
        <h2 className="text-xl font-heading font-bold text-textMain mb-6">Admin Panel</h2>
        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || 
                             (item.path !== '/admin' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive ? 'bg-[#F5EBE1] text-primary font-bold border-l-4 border-primary' : 'text-muted hover:bg-gray-50 hover:text-primary border-l-4 border-transparent'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-4 md:p-6 w-full max-w-full overflow-hidden text-textMain">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
