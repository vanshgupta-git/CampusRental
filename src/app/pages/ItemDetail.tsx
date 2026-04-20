import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Label } from '../components/ui/label';
import { Input } from '../components/ui/input';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { ArrowLeft, Star, Calendar, Package, Coins, CreditCard } from 'lucide-react';
import { toast } from 'sonner';

export default function ItemDetail() {
  const { id } = useParams();
  const { user, updateUser } = useAuth();
  const { items, addRentalRequest, updateItemAvailability } = useApp();
  const navigate = useNavigate();

  const [showRequestDialog, setShowRequestDialog] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'points' | 'money'>('points');

  const item = items.find(i => i.id === id);

  if (!item) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <Package className="h-16 w-16 text-gray-400 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Item not found</h2>
        <Link to="/browse">
          <Button>Browse Items</Button>
        </Link>
      </div>
    );
  }

  const isOwnItem = item.ownerId === user?.id;

  const handleRentRequest = () => {
    if (!startDate || !endDate) {
      toast.error('Please select rental dates');
      return;
    }

    const amount = paymentMethod === 'points' ? item.pointsRequired : item.price;

    if (paymentMethod === 'points' && user!.points < amount) {
      toast.error('Insufficient points! Earn more or use money.');
      return;
    }

    addRentalRequest({
      itemId: item.id,
      itemName: item.name,
      requesterId: user!.id,
      requesterName: user!.name,
      ownerId: item.ownerId,
      status: 'pending',
      startDate,
      endDate,
      paymentMethod,
      amount,
    });

    if (paymentMethod === 'points') {
      updateUser({ points: user!.points - amount });
    }

    updateItemAvailability(item.id, false);
    setShowRequestDialog(false);
    toast.success('Rental request sent! 🎉');
    navigate('/');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        <div className="space-y-4">
          <Card className="overflow-hidden backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20">
            <div className="aspect-square w-full bg-gray-100 dark:bg-gray-800">
              <img
                src={item.images[0]}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>
          </Card>

          <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">About the Owner</h3>
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                    {item.ownerName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="font-medium">{item.ownerName}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-medium">{item.ownerRating.toFixed(1)}</span>
                    <span className="text-sm text-gray-500 ml-1">(verified student)</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <div>
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">{item.name}</h1>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{item.category}</Badge>
                  <Badge variant="outline">{item.condition}</Badge>
                  {item.available ? (
                    <Badge className="bg-green-600">Available</Badge>
                  ) : (
                    <Badge variant="destructive">Unavailable</Badge>
                  )}
                </div>
              </div>
            </div>

            <Card className="backdrop-blur-xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-blue-200 dark:border-blue-800">
              <CardContent className="p-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Rent Price</p>
                    <p className="text-3xl font-bold text-blue-600">₹{item.price}</p>
                    <p className="text-sm text-gray-500">per day</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Or use Points</p>
                    <p className="text-3xl font-bold text-purple-600">{item.pointsRequired}</p>
                    <p className="text-sm text-gray-500">points</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3">Description</h3>
              <p className="text-gray-700 dark:text-gray-300">{item.description}</p>
            </CardContent>
          </Card>

          {item.availableFrom && item.availableTo && (
            <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Availability Period
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Available from <strong>{item.availableFrom}</strong> to <strong>{item.availableTo}</strong>
                </p>
              </CardContent>
            </Card>
          )}

          {!isOwnItem && item.available && (
            <Button
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 h-12 text-lg"
              onClick={() => setShowRequestDialog(true)}
            >
              Request to Rent
            </Button>
          )}

          {isOwnItem && (
            <Card className="backdrop-blur-xl bg-blue-50/70 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
              <CardContent className="p-6 text-center">
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  This is your item. Manage it from <Link to="/my-listings" className="underline font-medium">My Listings</Link>
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </motion.div>

      <Dialog open={showRequestDialog} onOpenChange={setShowRequestDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Request to Rent</DialogTitle>
            <DialogDescription>Fill in the details to send a rental request</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="endDate">End Date</Label>
              <Input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>

            <div className="space-y-3">
              <Label>Payment Method</Label>
              <RadioGroup value={paymentMethod} onValueChange={(v: any) => setPaymentMethod(v)}>
                <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800">
                  <RadioGroupItem value="points" id="points" />
                  <Label htmlFor="points" className="flex-1 cursor-pointer flex items-center gap-2">
                    <Coins className="h-5 w-5 text-purple-600" />
                    <div>
                      <p className="font-medium">Pay with Points</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {item.pointsRequired} points • You have {user?.points} pts
                      </p>
                    </div>
                  </Label>
                </div>
                <div className="flex items-center space-x-2 p-4 border rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800">
                  <RadioGroupItem value="money" id="money" />
                  <Label htmlFor="money" className="flex-1 cursor-pointer flex items-center gap-2">
                    <CreditCard className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium">Pay with Money</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">₹{item.price} per day</p>
                    </div>
                  </Label>
                </div>
              </RadioGroup>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              onClick={handleRentRequest}
            >
              Send Request
            </Button>
            <Button variant="outline" onClick={() => setShowRequestDialog(false)}>
              Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
