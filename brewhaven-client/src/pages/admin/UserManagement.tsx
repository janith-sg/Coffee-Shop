import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiTrash2, FiSearch } from 'react-icons/fi';
import { useState } from 'react';
import api from '../../api/axios';

const UserManagement = () => {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState('');

  const { data: users = [], isLoading } = useQuery({
    queryKey: ['admin-users'],
    queryFn: async () => (await api.get('/user')).data
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => await api.delete(`/user/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-users'] });
      toast.success('User deleted successfully');
    },
    onError: () => toast.error('Failed to delete user')
  });

  const filteredUsers = users.filter((u: any) => 
    u.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-heading font-bold text-textMain mb-2">User Management</h1>
          <div className="w-16 h-1 bg-primary"></div>
        </div>
        <div className="relative w-full md:w-64">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input 
            type="text" 
            placeholder="Search users..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-primary/20 rounded-md py-2 pl-10 pr-4 text-textMain text-sm focus:outline-none focus:border-primary shadow-sm"
          />
        </div>
      </div>

      <div className="glass bg-white rounded-xl border border-primary/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-textMain">
            <thead className="bg-[#F5EBE1]">
              <tr>
                <th className="px-6 py-4 font-bold text-primary">Name</th>
                <th className="px-6 py-4 font-bold text-primary">Email</th>
                <th className="px-6 py-4 font-bold text-primary">Role</th>
                <th className="px-6 py-4 font-bold text-primary">Joined</th>
                <th className="px-6 py-4 font-bold text-primary text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/5">
              {isLoading ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-muted">Loading users...</td></tr>
              ) : filteredUsers.length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-8 text-center text-muted">No users found.</td></tr>
              ) : (
                filteredUsers.map((user: any) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-textMain">{user.fullName}</td>
                    <td className="px-6 py-4 text-muted">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${user.role === 'Admin' ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-gray-600'}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-muted">{new Date(user.createdAt || new Date()).toLocaleDateString()}</td>
                    <td className="px-6 py-4 text-right">
                      {user.role !== 'Admin' && (
                        <button 
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to delete ${user.fullName}?`)) {
                              deleteMutation.mutate(user.id);
                            }
                          }}
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 transition-colors p-2 rounded-full"
                        >
                          <FiTrash2 />
                        </button>
                      )}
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

export default UserManagement;
