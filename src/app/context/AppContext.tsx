import { createContext, useContext, useState, ReactNode } from 'react';
import { Item, Query, Notification, Transaction, RentalRequest } from '../types';
import { mockItems, mockQueries, mockNotifications, mockTransactions, mockRentalRequests } from '../mock-data';

interface AppContextType {
  items: Item[];
  queries: Query[];
  notifications: Notification[];
  transactions: Transaction[];
  rentalRequests: RentalRequest[];
  addItem: (item: Omit<Item, 'id' | 'createdAt'>) => void;
  addQuery: (query: Omit<Query, 'id' | 'createdAt' | 'responses'>) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'createdAt'>) => void;
  addRentalRequest: (request: Omit<RentalRequest, 'id' | 'createdAt'>) => void;
  markNotificationAsRead: (id: string) => void;
  updateItemAvailability: (itemId: string, available: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Item[]>(mockItems);
  const [queries, setQueries] = useState<Query[]>(mockQueries);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [rentalRequests, setRentalRequests] = useState<RentalRequest[]>(mockRentalRequests);

  const addItem = (item: Omit<Item, 'id' | 'createdAt'>) => {
    const newItem: Item = {
      ...item,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setItems(prev => [newItem, ...prev]);
  };

  const addQuery = (query: Omit<Query, 'id' | 'createdAt' | 'responses'>) => {
    const newQuery: Query = {
      ...query,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      responses: [],
    };
    setQueries(prev => [newQuery, ...prev]);

    // Broadcast notification to all users (mock)
    const notification: Omit<Notification, 'id' | 'createdAt'> = {
      userId: 'all',
      type: 'query',
      title: 'New Query Posted',
      message: `${query.userName}: ${query.message.substring(0, 50)}...`,
      read: false,
    };
    addNotification(notification);
  };

  const addNotification = (notification: Omit<Notification, 'id' | 'createdAt'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const addTransaction = (transaction: Omit<Transaction, 'id' | 'createdAt'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const addRentalRequest = (request: Omit<RentalRequest, 'id' | 'createdAt'>) => {
    const newRequest: RentalRequest = {
      ...request,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setRentalRequests(prev => [newRequest, ...prev]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const updateItemAvailability = (itemId: string, available: boolean) => {
    setItems(prev =>
      prev.map(item => (item.id === itemId ? { ...item, available } : item))
    );
  };

  return (
    <AppContext.Provider
      value={{
        items,
        queries,
        notifications,
        transactions,
        rentalRequests,
        addItem,
        addQuery,
        addNotification,
        addTransaction,
        addRentalRequest,
        markNotificationAsRead,
        updateItemAvailability,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
