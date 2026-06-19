import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiEdit2, FiX, FiClock } from 'react-icons/fi';
import { useState } from 'react';
import api from '../../api/axios';

const OrderManagement = () => {
  const queryClient = useQueryClient();
  const [editingOrder, setEditingOrder] = useState<any>(null);

  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: async () => (await api.get('/order')).data
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string, status: string }) => 
      await api.patch(`/order/${id}/status`, `"${status}"`, {
         headers: { 'Content-Type': 'application/json' }
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-orders'] });
      toast.success('Order status updated');
      setEditingOrder(null);
    },
    onError: () => toast.error('Failed to update status')
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-textMain mb-2">Order Management</h1>
        <div className="w-16 h-1 bg-primary"></div>
      </div>

      <div className="glass bg-white rounded-xl border border-primary/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-textMain">
            <thead className="bg-[#F5EBE1]">
              <tr>
                <th className="px-6 py-4 font-bold text-primary">Order ID</th>
                <th className="px-6 py-4 font-bold text-primary">Customer</th>
                <th className="px-6 py-4 font-bold text-primary">Date</th>
                <th className="px-6 py-4 font-bold text-primary">Total</th>
                <th className="px-6 py-4 font-bold text-primary">Status</th>
                <th className="px-6 py-4 font-bold text-primary text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/5">
              {isLoading ? (
                <tr><td colSpan={6} className="px-6 py-8 text-center text-muted">Loading orders...</td></tr>
              ) : orders.length === 0 ? (
                <tr><td colSpan={6} className="px-6 py-8 text-center text-muted">No orders found.</td></tr>
              ) : (
                orders.map((order: any) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-textMain">#{order.id.substring(0,8)}</td>
                    <td className="px-6 py-4">{order.name}</td>
                    <td className="px-6 py-4 text-muted">
                      <div className="flex items-center gap-1">
                        <FiClock className="text-primary/70" />
                        {new Date(order.createdAt).toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-primary font-bold">LKR {order.totalAmount}</td>
                    <td className="px-6 py-4">
                       <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                          order.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                          order.status === 'Completed' ? 'bg-green-100 text-green-700' :
                          order.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                          'bg-blue-100 text-blue-700'
                       }`}>
                         {order.status}
                       </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => setEditingOrder(order)}
                        className="text-blue-500 hover:text-blue-700 hover:bg-blue-50 px-3 py-2 rounded-md transition-colors font-medium flex items-center gap-2 ml-auto"
                      >
                        <FiEdit2 /> Update
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {editingOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-xl border border-primary/10 shadow-2xl p-6 relative">
            <button onClick={() => setEditingOrder(null)} className="absolute top-4 right-4 text-muted hover:text-textMain hover:bg-gray-100 p-2 rounded-full transition-colors">
              <FiX className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-heading font-bold text-textMain mb-6">Update Order #{editingOrder.id.substring(0,8)}</h2>
            
            <div className="mb-6 bg-[#F5EBE1] border border-primary/10 p-4 rounded-lg text-sm text-textMain">
              <p className="mb-2 font-bold text-primary">Items:</p>
              <ul className="list-none space-y-1 mb-4">
                {editingOrder.items?.map((item: any, i: number) => (
                  <li key={i} className="flex justify-between">
                    <span>{item.quantity}x {item.productName}</span>
                    <span className="text-muted">LKR {item.unitPrice}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-primary/10 space-y-2">
                <p><strong className="text-textMain">Delivery:</strong> <span className="text-muted">{editingOrder.address || editingOrder.shippingAddress}</span></p>
                <p><strong className="text-textMain">Phone:</strong> <span className="text-muted">{editingOrder.phoneNumber}</span></p>
              </div>
            </div>

            <form onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              updateStatusMutation.mutate({ id: editingOrder.id, status: fd.get('status') as string });
            }}>
              <div className="mb-6">
                <label className="block text-sm font-medium text-textMain mb-2">New Status</label>
                <select name="status" defaultValue={editingOrder.status} className="w-full bg-white border border-primary/20 rounded-md py-3 px-4 text-textMain focus:outline-none focus:border-primary shadow-sm">
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Ready">Ready</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-primary/10">
                <button type="button" onClick={() => setEditingOrder(null)} className="px-6 py-2 rounded-md font-bold text-muted hover:text-textMain hover:bg-gray-50 transition-colors uppercase tracking-wider text-sm">Cancel</button>
                <button type="submit" disabled={updateStatusMutation.isPending} className="bg-primary text-white px-6 py-2 rounded-md font-bold hover:bg-secondary transition-colors uppercase tracking-wider text-sm shadow-md disabled:opacity-50">
                  {updateStatusMutation.isPending ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderManagement;
