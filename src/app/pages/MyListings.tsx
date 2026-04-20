import { Link } from 'react-router';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import { Package, Plus, Edit, Eye } from 'lucide-react';
import { toast } from 'sonner';

export default function MyListings() {
  const { user } = useAuth();
  const { items, updateItemAvailability, rentalRequests } = useApp();

  const myItems = items.filter(item => item.ownerId === user?.id);
  const myRequests = rentalRequests.filter(req => req.ownerId === user?.id);

  const handleToggleAvailability = (itemId: string, currentStatus: boolean) => {
    updateItemAvailability(itemId, !currentStatus);
    toast.success(!currentStatus ? 'Item is now available' : 'Item marked as unavailable');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Listings</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your items and rental requests
          </p>
        </div>
        <Link to="/add-item">
          <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            <Plus className="mr-2 h-4 w-4" />
            Add New Item
          </Button>
        </Link>
      </div>

      {myRequests.length > 0 && (
        <Card className="backdrop-blur-xl bg-yellow-50/70 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Package className="h-5 w-5" />
              Pending Requests ({myRequests.length})
            </h3>
            <div className="space-y-3">
              {myRequests.map((request) => (
                <div key={request.id} className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-lg">
                  <div>
                    <p className="font-medium">{request.itemName}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Requested by {request.requesterName} • {request.startDate} to {request.endDate}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">Accept</Button>
                    <Button size="sm" variant="outline">Reject</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {myItems.length === 0 ? (
        <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Package className="h-16 w-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">No items listed yet</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-center max-w-md">
              Start earning points by listing items you want to rent out to fellow students!
            </p>
            <Link to="/add-item">
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                <Plus className="mr-2 h-4 w-4" />
                List Your First Item
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20 overflow-hidden group hover:shadow-xl transition-shadow">
                <div className="aspect-video w-full overflow-hidden bg-gray-100 dark:bg-gray-800 relative">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {!item.available && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <Badge variant="secondary" className="text-lg">Unavailable</Badge>
                    </div>
                  )}
                </div>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold line-clamp-1">{item.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-3 mb-4">
                    <Badge variant="secondary">{item.category}</Badge>
                    <Badge variant="outline">{item.condition}</Badge>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Price</p>
                      <p className="font-bold text-blue-600">₹{item.price}/day</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Available</span>
                        <Switch
                          checked={item.available}
                          onCheckedChange={() => handleToggleAvailability(item.id, item.available)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4">
                    <Link to={`/item/${item.id}`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">
                        <Eye className="mr-2 h-4 w-4" />
                        View
                      </Button>
                    </Link>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
