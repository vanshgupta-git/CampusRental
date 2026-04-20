import { createBrowserRouter, Navigate } from 'react-router';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import Browse from './pages/Browse';
import ItemDetail from './pages/ItemDetail';
import MyListings from './pages/MyListings';
import AddItem from './pages/AddItem';
import Profile from './pages/Profile';
import Queries from './pages/Queries';
import Points from './pages/Points';
import Notifications from './pages/Notifications';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = localStorage.getItem('currentUser');

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = localStorage.getItem('currentUser');

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export const router = createBrowserRouter([
  {
    path: '/login',
    element: (
      <PublicRoute>
        <Login />
      </PublicRoute>
    ),
  },
  {
    path: '/signup',
    element: (
      <PublicRoute>
        <Signup />
      </PublicRoute>
    ),
  },
  {
    path: '/forgot-password',
    element: (
      <PublicRoute>
        <ForgotPassword />
      </PublicRoute>
    ),
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'browse',
        element: <Browse />,
      },
      {
        path: 'item/:id',
        element: <ItemDetail />,
      },
      {
        path: 'my-listings',
        element: <MyListings />,
      },
      {
        path: 'add-item',
        element: <AddItem />,
      },
      {
        path: 'profile',
        element: <Profile />,
      },
      {
        path: 'queries',
        element: <Queries />,
      },
      {
        path: 'points',
        element: <Points />,
      },
      {
        path: 'notifications',
        element: <Notifications />,
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);
