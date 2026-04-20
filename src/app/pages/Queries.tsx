import { useState } from 'react';
import { motion } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Switch } from '../components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { MessageSquare, Send, Clock, AlertCircle, Plus } from 'lucide-react';
import { toast } from 'sonner';

export default function Queries() {
  const { user } = useAuth();
  const { queries, addQuery } = useApp();
  const [showNewQuery, setShowNewQuery] = useState(false);
  const [queryText, setQueryText] = useState('');
  const [category, setCategory] = useState('');
  const [urgent, setUrgent] = useState(false);

  const handlePostQuery = () => {
    if (!queryText.trim()) {
      toast.error('Please enter a query message');
      return;
    }

    addQuery({
      userId: user!.id,
      userName: user!.name,
      message: queryText,
      category,
      urgent,
    });

    toast.success('Query posted and broadcasted to all students! 📢');
    setQueryText('');
    setCategory('');
    setUrgent(false);
    setShowNewQuery(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Queries</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Post what you need, help others find what they're looking for
          </p>
        </div>
        <Dialog open={showNewQuery} onOpenChange={setShowNewQuery}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="mr-2 h-4 w-4" />
              Post Query
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Post a New Query</DialogTitle>
              <DialogDescription>
                Your query will be broadcasted to all students as a notification
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="query">What are you looking for?</Label>
                <Textarea
                  id="query"
                  placeholder="e.g., Need a scientific calculator urgently for tomorrow's exam"
                  value={queryText}
                  onChange={(e) => setQueryText(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category (optional)</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Electronics">Electronics</SelectItem>
                    <SelectItem value="Books">Books</SelectItem>
                    <SelectItem value="Stationary">Stationary</SelectItem>
                    <SelectItem value="Sports">Sports</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="urgent">Mark as urgent</Label>
                  <p className="text-xs text-gray-500">Highlight your query for faster response</p>
                </div>
                <Switch id="urgent" checked={urgent} onCheckedChange={setUrgent} />
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                onClick={handlePostQuery}
              >
                <Send className="mr-2 h-4 w-4" />
                Post Query
              </Button>
              <Button variant="outline" onClick={() => setShowNewQuery(false)}>
                Cancel
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="backdrop-blur-xl bg-blue-50/70 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-blue-900 dark:text-blue-100">How Queries Work</p>
              <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                When you post a query, all students receive a notification. They can respond with offers or suggestions.
                This helps you quickly find what you need!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {queries.length === 0 ? (
        <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <MessageSquare className="h-16 w-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold mb-2">No queries yet</h3>
            <p className="text-gray-600 dark:text-gray-400 text-center max-w-md mb-6">
              Be the first to post a query and let others know what you're looking for!
            </p>
            <Button
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              onClick={() => setShowNewQuery(true)}
            >
              <Plus className="mr-2 h-4 w-4" />
              Post Your First Query
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {queries.map((query, index) => (
            <motion.div
              key={query.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="backdrop-blur-xl bg-white/70 dark:bg-gray-800/70 border-white/20 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white">
                        {query.userName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <CardTitle className="text-lg">{query.userName}</CardTitle>
                        {query.urgent && (
                          <Badge variant="destructive" className="text-xs">
                            <AlertCircle className="h-3 w-3 mr-1" />
                            Urgent
                          </Badge>
                        )}
                        {query.category && (
                          <Badge variant="secondary" className="text-xs">{query.category}</Badge>
                        )}
                        <span className="text-xs text-gray-500 ml-auto flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Just now
                        </span>
                      </div>
                      <CardDescription className="mt-2 text-base">{query.message}</CardDescription>
                    </div>
                  </div>
                </CardHeader>

                {query.responses.length > 0 && (
                  <CardContent className="pt-0">
                    <div className="space-y-3 pl-16">
                      {query.responses.map((response) => (
                        <div key={response.id} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                          <div className="flex items-start gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-gradient-to-br from-green-500 to-teal-600 text-white text-sm">
                                {response.userName.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <p className="font-medium text-sm">{response.userName}</p>
                              <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{response.message}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                )}

                {query.userId !== user?.id && (
                  <CardContent className="pt-0 pl-16">
                    <Button variant="outline" size="sm">
                      <MessageSquare className="mr-2 h-4 w-4" />
                      Respond to Query
                    </Button>
                  </CardContent>
                )}
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
