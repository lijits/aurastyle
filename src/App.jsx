import { useState, useEffect } from 'react';
import AuthForm from './components/AuthForm';
import Storefront from './components/Storefront';
import AdminDashboard from './components/AdminDashboard';

function App() {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('aurastyle_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('aurastyle_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('aurastyle_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('aurastyle_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('aurastyle_user');
      }
    } catch {
      // Ignore storage quota or private mode errors
    }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem('aurastyle_cart', JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('aurastyle_orders', JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders]);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('aurastyle_user');
  };

  if (!user) {
    return <AuthForm onAuthSuccess={(loggedInUser) => setUser(loggedInUser)} />;
  }


  return user.role === 'admin' ? (
    <AdminDashboard
      user={user}
      orders={orders}
      setOrders={setOrders}
      onLogout={handleLogout}
    />
  ) : (
    <Storefront
      user={user}
      cart={cart}
      setCart={setCart}
      orders={orders}
      setOrders={setOrders}
      onLogout={handleLogout}
    />
  );
}

export default App;