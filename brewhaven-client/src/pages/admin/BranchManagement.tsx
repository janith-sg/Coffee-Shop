import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiTrash2, FiEdit2, FiPlus, FiX } from 'react-icons/fi';
import api from '../../api/axios';

const BranchManagement = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState<any>(null);

  const { data: branches = [], isLoading } = useQuery({
    queryKey: ['admin-branches'],
    queryFn: async () => (await api.get('/branch')).data
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => await api.delete(`/branch/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-branches'] });
      toast.success('Branch deleted successfully');
    }
  });

  const saveMutation = useMutation({
    mutationFn: async (data: any) => {
      if (data.id) return await api.put(`/branch/${data.id}`, data);
      return await api.post('/branch', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-branches'] });
      toast.success('Branch saved successfully');
      setIsModalOpen(false);
      setEditingBranch(null);
    }
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    saveMutation.mutate({
      id: editingBranch?.id,
      name: fd.get('name'),
      address: fd.get('address'),
      phoneNumber: fd.get('phoneNumber'),
      openHours: fd.get('openHours'),
      imageUrl: fd.get('imageUrl')
    });
  };

  return (
    <div>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-heading font-bold text-textMain mb-2">Branch Management</h1>
          <div className="w-16 h-1 bg-primary"></div>
        </div>
        <button 
          onClick={() => { setEditingBranch(null); setIsModalOpen(true); }}
          className="bg-primary text-white px-4 py-2 rounded flex items-center gap-2 text-sm font-bold shadow-md hover:bg-secondary transition-colors uppercase tracking-wider"
        >
          <FiPlus /> Add Branch
        </button>
      </div>

      <div className="glass bg-white rounded-xl border border-primary/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-textMain">
            <thead className="bg-[#F5EBE1]">
              <tr>
                <th className="px-6 py-4 font-bold text-primary">Name</th>
                <th className="px-6 py-4 font-bold text-primary">Address</th>
                <th className="px-6 py-4 font-bold text-primary">Phone</th>
                <th className="px-6 py-4 font-bold text-primary">Hours</th>
                <th className="px-6 py-4 font-bold text-primary text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/5">
              {isLoading ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-muted">Loading branches...</td></tr>
              ) : branches.length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-muted">No branches found.</td></tr>
              ) : (
                branches.map((branch: any) => (
                  <tr key={branch.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-textMain">{branch.name}</td>
                    <td className="px-6 py-4 text-muted">{branch.address}</td>
                    <td className="px-6 py-4 text-muted">{branch.phoneNumber}</td>
                    <td className="px-6 py-4 text-muted">{branch.openHours}</td>
                    <td className="px-6 py-4 text-right flex justify-end gap-3">
                      <button 
                        onClick={() => { setEditingBranch(branch); setIsModalOpen(true); }}
                        className="text-blue-500 hover:text-blue-700 hover:bg-blue-50 p-2 rounded-full transition-colors"
                      >
                        <FiEdit2 />
                      </button>
                      <button 
                        onClick={() => { if (window.confirm('Delete this branch?')) deleteMutation.mutate(branch.id); }}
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

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-xl border border-primary/10 shadow-2xl p-6 relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-muted hover:text-textMain hover:bg-gray-100 p-2 rounded-full transition-colors">
              <FiX className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-heading font-bold text-textMain mb-6">
              {editingBranch ? 'Edit Branch' : 'Add New Branch'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-textMain mb-1">Branch Name</label>
                  <input name="name" defaultValue={editingBranch?.name} required className="w-full bg-white border border-primary/20 rounded-md py-2 px-3 text-textMain focus:outline-none focus:border-primary shadow-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-textMain mb-1">Phone Number</label>
                  <input name="phoneNumber" defaultValue={editingBranch?.phoneNumber} required className="w-full bg-white border border-primary/20 rounded-md py-2 px-3 text-textMain focus:outline-none focus:border-primary shadow-sm" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-textMain mb-1">Address</label>
                <textarea name="address" defaultValue={editingBranch?.address} required rows={2} className="w-full bg-white border border-primary/20 rounded-md py-2 px-3 text-textMain focus:outline-none focus:border-primary shadow-sm resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-textMain mb-1">Opening Hours</label>
                <input name="openHours" defaultValue={editingBranch?.openHours} required className="w-full bg-white border border-primary/20 rounded-md py-2 px-3 text-textMain focus:outline-none focus:border-primary shadow-sm" placeholder="e.g. 7:00 AM - 11:00 PM" />
              </div>
              <div>
                <label className="block text-sm font-medium text-textMain mb-1">Image URL (Optional)</label>
                <input name="imageUrl" defaultValue={editingBranch?.imageUrl} className="w-full bg-white border border-primary/20 rounded-md py-2 px-3 text-textMain focus:outline-none focus:border-primary shadow-sm" placeholder="https://..." />
              </div>
              <div className="pt-6 flex justify-end gap-3 border-t border-primary/10 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2 rounded-md font-bold text-muted hover:text-textMain hover:bg-gray-50 transition-colors uppercase tracking-wider text-sm">Cancel</button>
                <button type="submit" disabled={saveMutation.isPending} className="bg-primary text-white px-6 py-2 rounded-md font-bold hover:bg-secondary transition-colors uppercase tracking-wider text-sm shadow-md disabled:opacity-50">
                  {saveMutation.isPending ? 'Saving...' : 'Save Branch'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BranchManagement;
