import HomePage from './pages/HomePage';
import OrderPage from './pages/OrderPage';
import './App.css';
import Header from './components/Header';
import CatalogPage from './pages/CatalogPage';
import LoginPage from './pages/LoginPage';

import { Routes, Route,useLocation } from 'react-router-dom';
import { useState } from 'react';
import Footer from './components/Footer.jsx';
import { useAuth } from './hooks/useAuth';

export default function App() {
  const [favorites, setFavorites] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const { user, login, logout, loading, error } = useAuth();
  const location = useLocation();

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      console.log('Натиснуто на гітариста з ID:', id);
      if (prev.includes(id)) {
        return prev.filter((favId) => favId !== id);
      }
      return [...prev, id];
    });
  };

  return (
    <div>
      <Header
        favoritesCount={favorites.length}
        isLoggedIn={Boolean(user)}
        user={user}

        onLogout={logout}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/catalog"
          element={
            <CatalogPage
              searchQuery={searchQuery}
              toggleFavorite={toggleFavorite}
              favorites={favorites}
            />
          }
        />
        <Route
              path="/catalog/:id"
              element={
                <CatalogPage
                  searchQuery={searchQuery}
                  toggleFavorite={toggleFavorite}
                  favorites={favorites}
                />
              }
            />
        <Route path="/order" element={<OrderPage />} />

        <Route

          path="/login"
          element={<LoginPage onLogin={login} loading={loading} error={error} />}
        />
      </Routes>
      {location.pathname !== '/login' && <Footer />}
    </div>
  );
}