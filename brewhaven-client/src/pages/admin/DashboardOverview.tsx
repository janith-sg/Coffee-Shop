import { useQuery } from '@tanstack/react-query';
import api from '../../api/axios';

const DashboardOverview = () => {
  const { data: users = [] } = useQuery({ queryKey: ['admin-users'], queryFn: async () => (await api.get('/user')).data });
  const { data: orders = [] } = useQuery({ queryKey: ['admin-orders'], queryFn: async () => (await api.get('/order')).data });
  const { data: products = [] } = useQuery({ queryKey: ['admin-products'], queryFn: async () => (await api.get('/product')).data });

  const totalRevenue = orders.reduce((acc: number, order: any) => acc + order.totalAmount, 0);
  const pendingOrders = orders.filter((o: any) => o.status === 'Pending').length;

  return (
    <div>
      <h1 className="text-3xl font-heading font-bold text-textMain mb-2">Overview</h1>
      <div className="w-16 h-1 bg-primary mb-8"></div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="glass bg-white p-6 rounded-xl border border-primary/10 shadow-sm border-l-4 border-l-primary hover:shadow-md transition-shadow">
            <p className="text-sm text-muted mb-1">Total Users</p>
            <h3 className="text-3xl font-bold text-textMain">{users.length}</h3>
          </div>
          <div className="glass bg-white p-6 rounded-xl border border-primary/10 shadow-sm border-l-4 border-l-blue-500 hover:shadow-md transition-shadow">
            <p className="text-sm text-muted mb-1">Total Products</p>
            <h3 className="text-3xl font-bold text-textMain">{products.length}</h3>
          </div>
          <div className="glass bg-white p-6 rounded-xl border border-primary/10 shadow-sm border-l-4 border-l-green-500 hover:shadow-md transition-shadow">
            <p className="text-sm text-muted mb-1">Total Revenue</p>
            <h3 className="text-3xl font-bold text-textMain">LKR {totalRevenue.toLocaleString()}</h3>
          </div>
          <div className="glass bg-white p-6 rounded-xl border border-primary/10 shadow-sm border-l-4 border-l-yellow-500 hover:shadow-md transition-shadow">
            <p className="text-sm text-muted mb-1">Pending Orders</p>
            <h3 className="text-3xl font-bold text-textMain">{pendingOrders}</h3>
          </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass bg-white p-6 rounded-xl border border-primary/10 shadow-sm">
          <h2 className="text-xl font-heading font-bold text-textMain mb-4">Recent Orders</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-textMain">
              <thead>
                <tr className="border-b border-primary/10 bg-[#F5EBE1]">
                  <th className="py-3 px-4 font-bold text-primary rounded-tl-lg">Order ID</th>
                  <th className="py-3 px-4 font-bold text-primary">Customer</th>
                  <th className="py-3 px-4 text-right font-bold text-primary rounded-tr-lg">Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((order: any) => (
                  <tr key={order.id} className="border-b border-primary/5 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4">#{order.id.substring(0,6)}</td>
                    <td className="py-3 px-4">{order.name || 'Walk-in'}</td>
                    <td className="py-3 px-4 text-right font-bold text-primary">LKR {order.totalAmount}</td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr><td colSpan={3} className="py-4 px-4 text-center text-muted">No orders yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="glass bg-white p-6 rounded-xl border border-primary/10 shadow-sm">
          <h2 className="text-xl font-heading font-bold text-textMain mb-4">Top Selling Products</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-textMain">
              <thead>
                <tr className="border-b border-primary/10 bg-[#F5EBE1]">
                  <th className="py-3 px-4 font-bold text-primary rounded-tl-lg">Product Name</th>
                  <th className="py-3 px-4 text-right font-bold text-primary rounded-tr-lg">Price</th>
                </tr>
              </thead>
              <tbody>
                {products.slice(0, 5).map((p: any) => (
                  <tr key={p.id} className="border-b border-primary/5 hover:bg-gray-50 transition-colors">
                    <td className="py-3 px-4">{p.name}</td>
                    <td className="py-3 px-4 text-right font-bold text-primary">LKR {p.price}</td>
                  </tr>
                ))}
                {products.length === 0 && (
                  <tr><td colSpan={2} className="py-4 px-4 text-center text-muted">No products yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
