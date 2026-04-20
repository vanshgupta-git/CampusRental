import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Bell, BellOff, MessageSquare, Package, Coins, CheckCircle } from 'lucide-react';

export default function Notifications() {
  const { user } = useAuth();
  const { notifications, markNotificationAsRead } = useApp();

  const userNotifications = notifications.filter(
    n => n.userId === user?.id || n.userId === 'all'
  );

  const unreadNotifications = userNotifications.filter(n => !n.read);
  const readNotifications = userNotifications.filter(n => n.read);

  const getIcon = (type: string) => {
    switch (type) {
      case 'query':
        return MessageSquare;
      case 'request':
      case 'rental':
        return Package;
      case 'points':
        return Coins;
      default:
        return Bell;
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case 'query':
        return 'from-blue-500 to-cyan-500';
      case 'request':
      case 'rental':
        return 'from-purple-500 to-pink-500';
      case 'points':
        return 'from-green-500 to-emerald-500';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const handleMarkAsRead = (id: string) => {
    markNotificationAsRead(id);
  };

  const renderNotification = (notification: any) => {
    const Icon = getIcon(notification.type);
    const iconColor = getIconColor(notification.type);

    return (
      <motion.div
        key={notification.id}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="group"
      >
        <Card className={`backdrop-blur-xl border-white/20 ${
          notification.read
            ? 'bg-white/50 dark:bg-gray-800/50'
            : 'bg-white/70 dark:bg-gray-800/70 border-blue-200 dark:border-blue-800'
        }`}>
          <CardContent className="p-4">
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${iconColor} flex items-center justify-center flex-shrink-0`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="font-semibold">{notification.title}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      {new Date(notification.createdAt).toLocaleString()}
                    </p>
                  </div>
                  {!notification.read && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleMarkAsRead(notification.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
              {!notification.read && (
                <div className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0 mt-2" />
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Notifications</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Stay updated with your rental activity
        </p>
      </div>

      {userNotifications.length === 0 ? (
        <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <BellOff className="h-16 w-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">No notifications yet</h3>
            <p className="text-gray-600 dark:text-gray-400 text-center max-w-md">
              When you receive rental requests, query responses, or earn points, you'll see them here
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {unreadNotifications.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  New ({unreadNotifications.length})
                </h2>
                <Badge className="bg-blue-600">{unreadNotifications.length} unread</Badge>
              </div>
              {unreadNotifications.map(renderNotification)}
            </div>
          )}

          {readNotifications.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-gray-500" />
                Earlier
              </h2>
              {readNotifications.map(renderNotification)}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
