import { useState, useEffect } from 'react';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import { userAPI } from './services/api';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [editingUser, setEditingUser] = useState(null);

  // Fetch all users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await userAPI.getAllUsers();
      if (response.success) {
        setUsers(response.data);
      }
    } catch (error) {
      showMessage('error', 'Failed to fetch users');
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (userData) => {
    try {
      setLoading(true);
      const response = await userAPI.createUser(userData);
      if (response.success) {
        showMessage('success', 'User created successfully!');
        fetchUsers(); 
      }
    } catch (error) {
      showMessage('error', error.message || 'Failed to create user');
      console.error('Error creating user:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateUser = async (userData) => {
    try {
      setLoading(true);
      const response = await userAPI.updateUser(editingUser._id, userData);
      if (response.success) {
        showMessage('success', 'User updated successfully!');
        setEditingUser(null);
        fetchUsers(); 
      }
    } catch (error) {
      showMessage('error', error.message || 'Failed to update user');
      console.error('Error updating user:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
  };

  const handleCancelEdit = () => {
    setEditingUser(null);
  };

  const handleDeleteUser = async (userId) => {
    try {
      const response = await userAPI.deleteUser(userId);
      if (response.success) {
        showMessage('success', 'User deleted successfully!');
        fetchUsers(); // Refresh the user list
      }
    } catch (error) {
      showMessage('error', error.message || 'Failed to delete user');
      console.error('Error deleting user:', error);
    }
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => {
      setMessage({ type: '', text: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            User Management System
          </h1>
          <p className="text-lg text-gray-600">
            Add and manage users with their personal information
          </p>
        </div>

        {/* Message Display */}
        {message.text && (
          <div className={`mb-6 p-4 rounded-md ${
            message.type === 'success' 
              ? 'bg-green-100 border border-green-400 text-green-700' 
              : 'bg-red-100 border border-red-400 text-red-700'
          }`}>
            {message.text}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* User Form */}
          <div>
            <UserForm 
              onSubmit={editingUser ? handleUpdateUser : handleCreateUser} 
              loading={loading}
              editUser={editingUser}
              onCancelEdit={handleCancelEdit}
            />
          </div>

          {/* User List */}
          <div>
            <UserList 
              users={users} 
              onDelete={handleDeleteUser} 
              onEdit={handleEditUser}
              loading={loading} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
