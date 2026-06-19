import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiTrash2 } from 'react-icons/fi';
import api from '../../api/axios';

const ReviewManagement = () => {
  const queryClient = useQueryClient();

  const { data: reviews = [], isLoading } = useQuery({
    queryKey: ['admin-reviews'],
    queryFn: async () => (await api.get('/review')).data
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => await api.delete(`/review/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-reviews'] });
      toast.success('Review deleted successfully');
    }
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-textMain mb-2">Review Management</h1>
        <div className="w-16 h-1 bg-primary"></div>
      </div>

      <div className="glass bg-white rounded-xl border border-primary/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-textMain">
            <thead className="bg-[#F5EBE1]">
              <tr>
                <th className="px-6 py-4 font-bold text-primary">Date</th>
                <th className="px-6 py-4 font-bold text-primary">Customer</th>
                <th className="px-6 py-4 font-bold text-primary">Rating</th>
                <th className="px-6 py-4 font-bold text-primary">Comment</th>
                <th className="px-6 py-4 font-bold text-primary text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/5">
              {isLoading ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-muted">Loading reviews...</td></tr>
              ) : reviews.length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-muted">No reviews found.</td></tr>
              ) : (
                reviews.map((review: any) => (
                  <tr key={review.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-muted">{new Date(review.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4 font-medium text-textMain">{review.userName}</td>
                    <td className="px-6 py-4 text-amber-500 font-bold text-lg">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</td>
                    <td className="px-6 py-4 max-w-md truncate text-muted">{review.comment}</td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => { if (window.confirm('Delete this review?')) deleteMutation.mutate(review.id); }}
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

export default ReviewManagement;
