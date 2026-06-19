import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiTrash2 } from 'react-icons/fi';
import api from '../../api/axios';

const NewsletterManagement = () => {
  const queryClient = useQueryClient();

  const { data: subscribers = [], isLoading } = useQuery({
    queryKey: ['admin-subscribers'],
    queryFn: async () => (await api.get('/subscriber')).data
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => await api.delete(`/subscriber/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-subscribers'] });
      toast.success('Subscriber deleted successfully');
    }
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-textMain mb-2">Newsletter Subscribers</h1>
        <div className="w-16 h-1 bg-primary"></div>
      </div>

      <div className="glass bg-white rounded-xl border border-primary/10 shadow-sm overflow-hidden max-w-4xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-textMain">
            <thead className="bg-[#F5EBE1]">
              <tr>
                <th className="px-6 py-4 font-bold text-primary">Date Subscribed</th>
                <th className="px-6 py-4 font-bold text-primary">Email Address</th>
                <th className="px-6 py-4 font-bold text-primary text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/5">
              {isLoading ? (
                <tr><td colSpan={3} className="px-6 py-8 text-center text-muted">Loading subscribers...</td></tr>
              ) : subscribers.length === 0 ? (
                <tr><td colSpan={3} className="px-6 py-8 text-center text-muted">No subscribers found.</td></tr>
              ) : (
                subscribers.map((sub: any) => (
                  <tr key={sub.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-muted">{new Date(sub.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4 font-medium text-textMain">{sub.email}</td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => { if (window.confirm('Delete this subscriber?')) deleteMutation.mutate(sub.id); }}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-full transition-colors"
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default NewsletterManagement;
