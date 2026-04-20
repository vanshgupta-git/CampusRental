import { useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Separator } from '../components/ui/separator';
import { Coins, TrendingUp, TrendingDown, Sparkles, Play, Gift, Star } from 'lucide-react';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';

export default function Points() {
  const { user, updateUser } = useAuth();
  const { transactions, addTransaction } = useApp();
  const [watchingAd, setWatchingAd] = useState(false);

  const userTransactions = transactions.filter(t => t.userId === user?.id);

  const handleWatchAd = () => {
    setWatchingAd(true);

    setTimeout(() => {
      const earned = 20;
      updateUser({ points: user!.points + earned });
      addTransaction({
        userId: user!.id,
        type: 'earn',
        amount: earned,
        reason: 'Watched promotional ad',
      });

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      toast.success(`You earned ${earned} points! 🎉`);
      setWatchingAd(false);
    }, 3000);
  };

  const nextMilestone = Math.ceil((user?.points || 0) / 100) * 100;
  const progressToNext = ((user?.points || 0) % 100);

  const rewards = [
    { level: 100, title: 'Bronze Member', badge: '🥉', unlocked: (user?.points || 0) >= 100 },
    { level: 250, title: 'Silver Member', badge: '🥈', unlocked: (user?.points || 0) >= 250 },
    { level: 500, title: 'Gold Member', badge: '🥇', unlocked: (user?.points || 0) >= 500 },
    { level: 1000, title: 'Platinum Member', badge: '💎', unlocked: (user?.points || 0) >= 1000 },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Points & Rewards</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Earn points and use them to rent items for free!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="backdrop-blur-xl bg-gradient-to-br from-blue-500 to-purple-600 text-white border-0">
          <CardContent className="p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                <Coins className="h-6 w-6" />
              </div>
              <div>
                <p className="text-white/80 text-sm">Your Balance</p>
                <p className="text-4xl font-bold">{user?.points}</p>
              </div>
            </div>
            <Separator className="bg-white/20 my-4" />
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-white/80">Next milestone</span>
                <span className="font-medium">{nextMilestone} pts</span>
              </div>
              <Progress value={progressToNext} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20">
          <CardContent className="p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Earn Points</p>
                <p className="text-2xl font-bold">Watch Ads</p>
              </div>
            </div>
            <Button
              className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
              onClick={handleWatchAd}
              disabled={watchingAd}
            >
              {watchingAd ? (
                <>
                  <Play className="mr-2 h-4 w-4 animate-pulse" />
                  Watching ad... (3s)
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  Watch Ad for 20 Points
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gift className="h-6 w-6" />
            Rewards & Badges
          </CardTitle>
          <CardDescription>Unlock exclusive badges as you earn points</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rewards.map((reward, index) => (
              <motion.div
                key={reward.level}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 rounded-xl border-2 ${
                  reward.unlocked
                    ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                    : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-4xl">{reward.badge}</div>
                  <div className="flex-1">
                    <p className="font-semibold">{reward.title}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {reward.level} points
                    </p>
                  </div>
                  {reward.unlocked && (
                    <Badge className="bg-green-600">Unlocked</Badge>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20">
        <CardHeader>
          <CardTitle>How to Earn Points</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start gap-3 p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20">
            <Star className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">Lend Items</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Earn points when someone rents your items
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20">
            <Sparkles className="h-5 w-5 text-purple-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">Watch Ads</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Quick and easy way to earn 20 points per ad
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 rounded-lg bg-green-50 dark:bg-green-900/20">
            <Gift className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">Welcome Bonus</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                New users get 100 points to start!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20">
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>Your recent points activity</CardDescription>
        </CardHeader>
        <CardContent>
          {userTransactions.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No transactions yet. Start earning or spending points!
            </div>
          ) : (
            <div className="space-y-3">
              {userTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.type === 'earn' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'
                    }`}>
                      {transaction.type === 'earn' ? (
                        <TrendingUp className="h-5 w-5 text-green-600" />
                      ) : (
                        <TrendingDown className="h-5 w-5 text-red-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{transaction.reason}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(transaction.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <p className={`font-bold ${
                    transaction.type === 'earn' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {transaction.type === 'earn' ? '+' : '-'}{transaction.amount}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
