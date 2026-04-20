import { Link } from 'react-router';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import {
  Package,
  ShoppingBag,
  TrendingUp,
  Star,
  Clock,
  Sparkles,
  ArrowRight,
  Trophy,
} from 'lucide-react';
import { mockUsers } from '../mock-data';

export default function Home() {
  const { user } = useAuth();
  const { items, queries } = useApp();

  const recentItems = items.filter(i => i.available).slice(0, 6);
  const recentQueries = queries.slice(0, 3);
  const topLenders = mockUsers.sort((a, b) => b.totalLent - a.totalLent).slice(0, 3);

  const stats = [
    {
      icon: Package,
      label: 'Items Listed',
      value: items.filter(i => i.ownerId === user?.id).length,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: ShoppingBag,
      label: 'Items Rented',
      value: user?.totalRented || 0,
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: TrendingUp,
      label: 'Total Earnings',
      value: `${user?.points || 0} pts`,
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Star,
      label: 'Your Rating',
      value: user?.rating.toFixed(1) || '5.0',
      color: 'from-yellow-500 to-orange-500',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Welcome back, {user?.name.split(' ')[0]}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            {user?.branch} • Year {user?.year}
          </p>
        </div>
        <div className="flex gap-3">
          <Link to="/add-item">
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Package className="mr-2 h-4 w-4" />
              List an Item
            </Button>
          </Link>
          <Link to="/queries">
            <Button variant="outline">
              <Sparkles className="mr-2 h-4 w-4" />
              Post Query
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recently Added Items</CardTitle>
                <Link to="/browse">
                  <Button variant="ghost" size="sm">
                    View all
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
              <CardDescription>Fresh items available for rent</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recentItems.map((item) => (
                  <Link key={item.id} to={`/item/${item.id}`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="group cursor-pointer"
                    >
                      <Card className="overflow-hidden border-2 border-transparent group-hover:border-blue-500 transition-all">
                        <div className="aspect-video w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
                          <img
                            src={item.images[0]}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold line-clamp-1">{item.name}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                            {item.description}
                          </p>
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-2">
                              <Badge variant="secondary">{item.category}</Badge>
                              {item.condition && (
                                <Badge variant="outline" className="text-xs">
                                  {item.condition}
                                </Badge>
                              )}
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-blue-600">₹{item.price}</p>
                              <p className="text-xs text-gray-500">{item.pointsRequired} pts</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Queries</CardTitle>
                <Link to="/queries">
                  <Button variant="ghost" size="sm">
                    View all
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
              <CardDescription>Students looking for items</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentQueries.map((query) => (
                <Link key={query.id} to="/queries">
                  <motion.div
                    whileHover={{ x: 4 }}
                    className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                          {query.userName.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{query.userName}</span>
                          {query.urgent && (
                            <Badge variant="destructive" className="text-xs">Urgent</Badge>
                          )}
                          <span className="text-xs text-gray-500 ml-auto">
                            <Clock className="inline h-3 w-3 mr-1" />
                            Just now
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{query.message}</p>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-500" />
                Top Lenders
              </CardTitle>
              <CardDescription>Most active students this month</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {topLenders.map((lender, index) => (
                <div key={lender.id} className="flex items-center gap-3">
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    index === 0 ? 'bg-yellow-500 text-white' :
                    index === 1 ? 'bg-gray-400 text-white' :
                    'bg-orange-600 text-white'
                  }`}>
                    {index + 1}
                  </div>
                  <Avatar>
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                      {lender.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{lender.name}</p>
                    <p className="text-xs text-gray-500">{lender.totalLent} items lent</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-medium">{lender.rating}</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="backdrop-blur-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white border-0">
            <CardContent className="p-6">
              <Sparkles className="h-8 w-8 mb-4" />
              <h3 className="text-lg font-bold mb-2">Earn More Points!</h3>
              <p className="text-sm text-white/80 mb-4">
                Watch ads and lend items to earn points. Use them to rent items for free!
              </p>
              <Link to="/points">
                <Button variant="secondary" size="sm" className="w-full">
                  View Rewards
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
