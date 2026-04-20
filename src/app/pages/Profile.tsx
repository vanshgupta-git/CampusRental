import { useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { User, Star, Package, ShoppingBag, Coins, Edit2, Save } from 'lucide-react';
import { toast } from 'sonner';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const { items } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    branch: user?.branch || '',
    year: user?.year?.toString() || '',
  });

  const myListedItems = items.filter(i => i.ownerId === user?.id);

  const handleSave = () => {
    updateUser({
      name: formData.name,
      branch: formData.branch,
      year: parseInt(formData.year),
    });
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  const stats = [
    { icon: Package, label: 'Items Listed', value: myListedItems.length, color: 'text-blue-600' },
    { icon: ShoppingBag, label: 'Items Rented', value: user?.totalRented || 0, color: 'text-purple-600' },
    { icon: Star, label: 'Rating', value: user?.rating.toFixed(1) || '5.0', color: 'text-yellow-600' },
    { icon: Coins, label: 'Total Points', value: user?.points || 0, color: 'text-green-600' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">My Profile</h1>
        {!isEditing ? (
          <Button onClick={() => setIsEditing(true)} variant="outline">
            <Edit2 className="mr-2 h-4 w-4" />
            Edit Profile
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button onClick={handleSave}>
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </Button>
            <Button variant="outline" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
          </div>
        )}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex flex-col items-center">
                <Avatar className="h-32 w-32 mb-4">
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-4xl">
                    {user?.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <Badge className="bg-gradient-to-r from-blue-600 to-purple-600">
                  Verified Student
                </Badge>
              </div>

              <div className="flex-1 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  {isEditing ? (
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  ) : (
                    <p className="text-2xl font-bold">{user?.name}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Email</Label>
                  <p className="text-gray-700 dark:text-gray-300">{user?.email}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="branch">Branch</Label>
                    {isEditing ? (
                      <Select value={formData.branch} onValueChange={(value) => setFormData({ ...formData, branch: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Computer Science">Computer Science</SelectItem>
                          <SelectItem value="Electronics">Electronics</SelectItem>
                          <SelectItem value="Mechanical">Mechanical</SelectItem>
                          <SelectItem value="Civil">Civil</SelectItem>
                          <SelectItem value="Electrical">Electrical</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <p className="text-gray-700 dark:text-gray-300">{user?.branch}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="year">Year</Label>
                    {isEditing ? (
                      <Select value={formData.year} onValueChange={(value) => setFormData({ ...formData, year: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1st Year</SelectItem>
                          <SelectItem value="2">2nd Year</SelectItem>
                          <SelectItem value="3">3rd Year</SelectItem>
                          <SelectItem value="4">4th Year</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <p className="text-gray-700 dark:text-gray-300">Year {user?.year}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20">
              <CardContent className="p-6 text-center">
                <stat.icon className={`h-8 w-8 mx-auto mb-2 ${stat.color}`} />
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{stat.label}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20">
        <CardHeader>
          <CardTitle>Activity Summary</CardTitle>
          <CardDescription>Your rental platform journey</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Total items lent out</span>
            <span className="font-bold">{user?.totalLent || 0}</span>
          </div>
          <Separator />
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Total items borrowed</span>
            <span className="font-bold">{user?.totalRented || 0}</span>
          </div>
          <Separator />
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Current active listings</span>
            <span className="font-bold">{myListedItems.filter(i => i.available).length}</span>
          </div>
          <Separator />
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Member since</span>
            <span className="font-bold">April 2026</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
