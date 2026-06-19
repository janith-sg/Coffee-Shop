import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiTrash2, FiEdit2, FiPlus, FiX } from 'react-icons/fi';
import api from '../../api/axios';

const ProductManagement = () => {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['admin-products'],
    queryFn: async () => (await api.get('/product')).data
  });
  
  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => (await api.get('/category')).data
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => await api.delete(`/product/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
      toast.success('Product deleted successfully');
    }
  });

  const saveMutation = useMutation({
    mutationFn: async (data: any) => {
      if (data.id) return await api.put(`/product/${data.id}`, data);
      return await api.post('/product', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
      toast.success('Product saved successfully');
      setIsModalOpen(false);
      setEditingProduct(null);
    }
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    
    let imageUrl = editingProduct?.imageUrl || '';
    const imageFile = fd.get('imageFile') as File;
    
    if (imageFile && imageFile.size > 0) {
      try {
        const uploadData = new FormData();
        uploadData.append('file', imageFile);
        const uploadRes = await api.post('/upload', uploadData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        imageUrl = uploadRes.data.url;
      } catch (err) {
        toast.error('Failed to upload image');
        return;
      }
    }

    const data = {
      id: editingProduct?.id,
      name: fd.get('name'),
      description: fd.get('description'),
      price: parseFloat(fd.get('price') as string),
      imageUrl: imageUrl,
      categoryId: fd.get('categoryId'),
      isAvailable: fd.get('isAvailable') === 'true'
    };
    saveMutation.mutate(data);
  };

  return (
    <div>
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-heading font-bold text-textMain mb-2">Product Management</h1>
          <div className="w-16 h-1 bg-primary"></div>
        </div>
        <button 
          onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}
          className="bg-primary text-white px-4 py-2 rounded flex items-center gap-2 text-sm font-bold shadow-md hover:bg-secondary transition-colors uppercase tracking-wider"
        >
          <FiPlus /> Add Product
        </button>
      </div>

      <div className="glass bg-white rounded-xl border border-primary/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-textMain">
            <thead className="bg-[#F5EBE1]">
              <tr>
                <th className="px-6 py-4 font-bold text-primary">Image</th>
                <th className="px-6 py-4 font-bold text-primary">Name</th>
                <th className="px-6 py-4 font-bold text-primary">Price</th>
                <th className="px-6 py-4 font-bold text-primary">Category</th>
                <th className="px-6 py-4 font-bold text-primary">Status</th>
                <th className="px-6 py-4 font-bold text-primary text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/5">
              {isLoading ? (
                <tr><td colSpan={6} className="px-6 py-8 text-center text-muted">Loading products...</td></tr>
              ) : products.length === 0 ? (
                <tr><td colSpan={6} className="px-6 py-8 text-center text-muted">No products found.</td></tr>
              ) : (
                products.map((product: any) => {
                  const catName = categories.find((c: any) => c.id === product.categoryId)?.name || 'Unknown';
                  return (
                    <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-3">
                        <div className="w-12 h-12 bg-gray-100 rounded overflow-hidden border border-primary/10">
                          {product.imageUrl ? (
                            <img src={product.imageUrl} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-muted text-xs">No img</div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium text-textMain">{product.name}</td>
                      <td className="px-6 py-4 text-primary font-bold">LKR {product.price.toFixed(2)}</td>
                      <td className="px-6 py-4 text-muted">{catName}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${product.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                          {product.isAvailable ? 'Available' : 'Out of Stock'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button 
                            onClick={() => { setEditingProduct(product); setIsModalOpen(true); }}
                            className="text-blue-500 hover:text-blue-700 hover:bg-blue-50 p-2 rounded-full transition-colors"
                          >
                            <FiEdit2 />
                          </button>
                          <button 
                            onClick={() => { if (window.confirm('Delete this product?')) deleteMutation.mutate(product.id); }}
                            className="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-full transition-colors"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-xl border border-primary/10 shadow-2xl p-6 relative max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-muted hover:text-textMain hover:bg-gray-100 p-2 rounded-full transition-colors"
            >
              <FiX className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-heading font-bold text-textMain mb-6">
              {editingProduct ? 'Edit Product' : 'Add New Product'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-textMain mb-1">Name</label>
                  <input name="name" defaultValue={editingProduct?.name} required className="w-full bg-white border border-primary/20 rounded-md py-2 px-3 text-textMain focus:outline-none focus:border-primary shadow-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-textMain mb-1">Price (LKR)</label>
                  <input name="price" type="number" step="0.01" defaultValue={editingProduct?.price} required className="w-full bg-white border border-primary/20 rounded-md py-2 px-3 text-textMain focus:outline-none focus:border-primary shadow-sm" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-textMain mb-1">Category</label>
                <select name="categoryId" defaultValue={editingProduct?.categoryId} required className="w-full bg-white border border-primary/20 rounded-md py-2 px-3 text-textMain focus:outline-none focus:border-primary shadow-sm">
                  <option value="">Select Category</option>
                  {categories.map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-textMain mb-1">Product Image</label>
                <input name="imageFile" type="file" accept="image/*" className="w-full bg-white border border-primary/20 rounded-md py-2 px-3 text-textMain focus:outline-none focus:border-primary shadow-sm" />
                {editingProduct?.imageUrl && (
                  <p className="text-xs text-muted mt-1">Current: {editingProduct.imageUrl}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-textMain mb-1">Description</label>
                <textarea name="description" defaultValue={editingProduct?.description} required rows={3} className="w-full bg-white border border-primary/20 rounded-md py-2 px-3 text-textMain focus:outline-none focus:border-primary shadow-sm resize-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-textMain mb-1">Availability</label>
                <select name="isAvailable" defaultValue={editingProduct ? editingProduct.isAvailable.toString() : "true"} className="w-full bg-white border border-primary/20 rounded-md py-2 px-3 text-textMain focus:outline-none focus:border-primary shadow-sm">
                  <option value="true">Available</option>
                  <option value="false">Out of Stock</option>
                </select>
              </div>
              <div className="pt-6 flex justify-end gap-3 border-t border-primary/10 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-2 rounded-md font-bold text-muted hover:text-textMain hover:bg-gray-50 transition-colors uppercase tracking-wider text-sm">Cancel</button>
                <button type="submit" disabled={saveMutation.isPending} className="bg-primary text-white px-6 py-2 rounded-md font-bold hover:bg-secondary transition-colors uppercase tracking-wider text-sm shadow-md disabled:opacity-50">
                  {saveMutation.isPending ? 'Saving...' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManagement;
