import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';
import About from './pages/About';
import FindCafe from './pages/FindCafe';
import Contact from './pages/Contact';
import ForgotPassword from './pages/ForgotPassword';
import Favourites from './pages/Favourites';

import AdminLayout from './pages/admin/AdminLayout';
import DashboardOverview from './pages/admin/DashboardOverview';
import UserManagement from './pages/admin/UserManagement';
import ProductManagement from './pages/admin/ProductManagement';
import CategoryManagement from './pages/admin/CategoryManagement';
import OrderManagement from './pages/admin/OrderManagement';
import BranchManagement from './pages/admin/BranchManagement';
import ReviewManagement from './pages/admin/ReviewManagement';
import ContactManagement from './pages/admin/ContactManagement';
import NewsletterManagement from './pages/admin/NewsletterManagement';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="menu" element={<Menu />} />
          <Route path="about" element={<About />} />
          <Route path="find-cafe" element={<FindCafe />} />
          <Route path="contact" element={<Contact />} />
          <Route path="cart" element={<Cart />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="profile" element={<Profile />} />
          <Route path="favourites" element={<Favourites />} />
          
          <Route path="admin" element={<AdminLayout />}>
             <Route index element={<DashboardOverview />} />
             <Route path="users" element={<UserManagement />} />
             <Route path="products" element={<ProductManagement />} />
             <Route path="categories" element={<CategoryManagement />} />
             <Route path="orders" element={<OrderManagement />} />
             <Route path="branches" element={<BranchManagement />} />
             <Route path="reviews" element={<ReviewManagement />} />
             <Route path="contacts" element={<ContactManagement />} />
             <Route path="newsletter" element={<NewsletterManagement />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
