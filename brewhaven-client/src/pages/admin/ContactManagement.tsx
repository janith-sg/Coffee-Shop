import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiTrash2, FiCheckCircle } from 'react-icons/fi';
import api from '../../api/axios';

const ContactManagement = () => {
  const queryClient = useQueryClient();

  const { data: contacts = [], isLoading } = useQuery({
    queryKey: ['admin-contacts'],
    queryFn: async () => (await api.get('/contact')).data
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => await api.delete(`/contact/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-contacts'] });
      toast.success('Message deleted successfully');
    }
  });

  const markHandledMutation = useMutation({
    mutationFn: async (id: string) => await api.patch(`/contact/${id}/handled`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-contacts'] });
      toast.success('Message marked as handled');
    }
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-bold text-textMain mb-2">Contact Messages</h1>
        <div className="w-16 h-1 bg-primary"></div>
      </div>

      <div className="glass bg-white rounded-xl border border-primary/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-textMain">
            <thead className="bg-[#F5EBE1]">
              <tr>
                <th className="px-6 py-4 font-bold text-primary">Date</th>
                <th className="px-6 py-4 font-bold text-primary">Name</th>
                <th className="px-6 py-4 font-bold text-primary">Email</th>
                <th className="px-6 py-4 font-bold text-primary">Message</th>
                <th className="px-6 py-4 font-bold text-primary">Status</th>
                <th className="px-6 py-4 font-bold text-primary text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/5">
              {isLoading ? (
                <tr><td colSpan={6} className="px-6 py-8 text-center text-muted">Loading messages...</td></tr>
              ) : contacts.length === 0 ? (
                <tr><td colSpan={6} className="px-6 py-8 text-center text-muted">No messages found.</td></tr>
              ) : (
                contacts.map((contact: any) => (
                  <tr key={contact.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-muted">{new Date(contact.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4 font-medium text-textMain">{contact.name}</td>
                    <td className="px-6 py-4 text-muted">{contact.email}</td>
                    <td className="px-6 py-4 max-w-md truncate text-muted">{contact.message}</td>
                    <td className="px-6 py-4">
                      {contact.isHandled ? (
                        <span className="text-green-700 bg-green-100 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Handled</span>
                      ) : (
                        <span className="text-yellow-700 bg-yellow-100 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Pending</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        {!contact.isHandled && (
                          <button 
                            onClick={() => markHandledMutation.mutate(contact.id)}
                            className="text-green-500 hover:text-green-700 hover:bg-green-50 p-2 rounded-full transition-colors"
                            title="Mark as handled"
                          >
                            <FiCheckCircle />
                          </button>
                        )}
                        <button 
                          onClick={() => { if (window.confirm('Delete this message?')) deleteMutation.mutate(contact.id); }}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-full transition-colors"
                          title="Delete"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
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

export default ContactManagement;
