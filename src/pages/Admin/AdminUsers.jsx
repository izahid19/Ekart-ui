import axios from 'axios';
import React, { useEffect, useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Edit, Eye, Search, Loader2, Users as UsersIcon } from 'lucide-react';
import UserLogo from '../../assets/user_image.png';
import { BASE_URL } from '@/utils/config';
import { Card, CardContent } from '@/components/ui/card';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const accessToken = localStorage.getItem('accessToken');

  const getAllUsers = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/user/all-users`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (res.data.success && Array.isArray(res.data.users)) {
        setUsers(res.data.users);
      } else {
        setUsers([]);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    if (!Array.isArray(users)) return [];
    return users.filter((user) => {
      const fullName = `${user?.firstName ?? ''} ${user?.lastName ?? ''}`.toLowerCase();
      const email = user?.email?.toLowerCase() ?? '';
      const term = searchTerm.toLowerCase();
      return fullName.includes(term) || email.includes(term);
    });
  }, [users, searchTerm]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2 text-accent" />
          <p className="text-muted-foreground">Loading users...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight mb-2">User Management</h1>
        <p className="text-muted-foreground">View and manage registered users</p>
      </div>

      <div className="flex relative w-full sm:w-[350px] mb-6">
        <Search className="absolute left-3 top-2.5 text-muted-foreground w-5 h-5" />
        <Input
          className="pl-10"
          placeholder="Search users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredUsers.length === 0 ? (
        <Card className="card-elevated">
          <CardContent className="py-12 text-center">
            <UsersIcon className="w-12 h-12 mx-auto mb-4 text-muted-foreground/50" />
            <p className="text-muted-foreground">No users found</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((user) => (
            <Card
              key={user._id}
              className="card-elevated card-hover"
            >
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={user?.profilePic || UserLogo}
                    alt={`${user?.firstName ?? ''} ${user?.lastName ?? ''}`}
                    className="rounded-full w-16 h-16 object-cover border-2 border-accent/20 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h1 className="font-semibold text-base truncate">
                      {user?.firstName} {user?.lastName}
                    </h1>
                    <h3 className="text-sm text-muted-foreground truncate">
                      {user?.email}
                    </h3>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => navigate(`/dashboard/users/${user?._id}`)}
                    variant="outline"
                    className="flex-1 text-sm"
                    size="sm"
                  >
                    <Edit className="w-4 h-4 mr-1.5" />
                    Edit
                  </Button>
                  <Button
                    onClick={() => navigate(`/dashboard/users/orders/${user?._id}`)}
                    className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground text-sm"
                    size="sm"
                  >
                    <Eye className="w-4 h-4 mr-1.5" />
                    Orders
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
