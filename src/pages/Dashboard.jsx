import Cookies from 'js-cookie';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserForm from '../components/UserForm';
import UserTable from '../components/UserTable';
import api from '../services/api';

const Dashboard = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, [page, search, role]);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users', {
        params: { search, role, page, limit },
      });
      setUsers(response.data.users);
      setTotal(response.data.total);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleLogout = () => {
    Cookies.remove('token');
    navigate('/login');
  };

  const handleSave = () => {
    setSelectedUser(null);
    fetchUsers();
  };

  const handleDelete = async id => {
    if (window.confirm('Delete user?')) {
      try {
        await api.delete(`/users/${id}`);
        fetchUsers();
      } catch (error) {
        console.error('Error deleting user:', error);
        alert('Error deleting user');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <div className="space-x-4">
            <button
              onClick={() => setSelectedUser({})}
              className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-200"
            >
              Create New User
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 transition duration-200"
            >
              Logout
            </button>
          </div>
        </div>
        {selectedUser && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">
              {selectedUser.id ? 'Edit User' : 'Create User'}
            </h2>
            <UserForm user={selectedUser} onSave={handleSave} />
          </div>
        )}
        <UserTable
          users={users}
          total={total}
          page={page}
          limit={limit}
          search={search}
          role={role}
          setSearch={setSearch}
          setRole={setRole}
          setPage={setPage}
          onEdit={setSelectedUser}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
};

export default Dashboard;
