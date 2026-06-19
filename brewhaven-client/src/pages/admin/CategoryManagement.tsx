import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiTrash2, FiEdit2, FiPlus, FiX } from 'react-icons/fi';
import api from '../../api/axios';

const CategoryManagement = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);

  const { data: categories = [], isLoading } = useQuery({
    queryKey: ['admin-categories'],
    queryFn: async () => (await api.get('/category')).data
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => await api.delete(`/category/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-categories'] });
      toast.success('Category deleted successfully');
    }
  });

  const saveMutation = useMutation({
    mutationFn: async (data: any) => {
      if (data.id) return await api.put(`/category/${data.id}`, data);
      return await api.post('/category', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-categories'] });
      toast.success('Category saved successfully');
      setIsModalOpen(false);
      setEditingCategory(null);
    }
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    saveMutation.mutate({
      id: editingCategory?.id,
      name: fd.get('name'),
      description: fd.get('description'),
    });
  };

  return (
    <div>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-heading font-bold text-textMain mb-2">Category Management</h1>
          <div className="w-16 h-1 bg-primary"></div>
        </div>
        <button 
          onClick={() => { setEditingCategory(null); setIsModalOpen(true); }}
          className="bg-primary text-white px-4 py-2 rounded flex items-center gap-2 text-sm font-bold shadow-md hover:bg-secondary transition-colors uppercase tracking-wider"
        >
          <FiPlus /> Add Category
        </button>
      </div>

      <div className="glass bg-white rounded-xl border border-primary/10 shadow-sm overflow-hidden max-w-4xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-textMain">
            <thead className="bg-[#F5EBE1]">
              <tr>
                <th className="px-6 py-4 font-bold text-primary">Name</th>
                <th className="px-6 py-4 font-bold text-primary">Description</th>
                <th className="px-6 py-4 font-bold text-primary text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/5">
              {isLoading ? (
                <tr><td colSpan={3} className="px-6 py-8 text-center text-muted">Loading categories...</td></tr>
              ) : categories.length === 0 ? (
                <tr><td colSpan={3} className="px-6 py-8 text-center text-muted">No categories found.</td></tr>
              ) : (
                categories.map((cat: any) => (
                  <tr key={cat.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-textMain">{cat.name}</td>
                    <td className="px-6 py-4 text-muted">{cat.description}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => { setEditingCategory(cat); setIsModalOpen(true); }}
                          className="text-blue-500 hover:text-blue-700 hover:bg-blue-50 p-2 rounded-full transition-colors"
                        >
                          <FiEdit2 />
                        </button>
                        <button 
                          onClick={() => { if (window.confirm('Delete this category?')) deleteMutation.mutate(cat.id); }}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-full transition-colors"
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

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-xl border border-primary/10 shadow-2xl p-6 relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-muted hover:text-textMain hover:bg-gray-100 p-2 rounded-full transition-colors">
              <FiX className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-heading font-bold text-textMain mb-6">
              {editingCategory ? 'Edit Category' : 'Add New Category'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-textMain mb-1">Name</label>
                <input name="name" defaultValue={editingCategory?.name} required className="w-full bg-white border border-primary/20 rounded-md py-2 px-3 text-textMain focus:outline-none focus:border-primary shadow-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-textMain mb-1">Description</label>
                <textarea name="description" defaultValue={editingCategory?.description} required rows={3} className="w-full bg-white border border-primary/20 rounded-md py-2 px-3 text-textMain focus:outline-none focus:border-primary shadow-sm resize-none" />
              </div>
              <div className="pt-6 flex justify-end gap-3 border-t border-primary/10 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2 rounded-md font-bold text-muted hover:text-textMain hover:bg-gray-50 transition-colors uppercase tracking-wider text-sm">Cancel</button>
                <button type="submit" disabled={saveMutation.isPending} className="bg-primary text-white px-6 py-2 rounded-md font-bold hover:bg-secondary transition-colors uppercase tracking-wider text-sm shadow-md disabled:opacity-50">
                  {saveMutation.isPending ? 'Saving...' : 'Save Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryManagement;
