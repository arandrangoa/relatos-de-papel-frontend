import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import MainLayout from './components/layout/MainLayout/MainLayout.jsx';
import PrivateRoute from './routes/PrivateRoute.jsx';

import LandingPage from './pages/LandingPage/LandingPage.jsx';
import LoginPage from './pages/LoginPage/LoginPage.jsx';
import CatalogPage from './pages/CatalogPage/CatalogPage.jsx';
import BookDetailPage from './pages/BookDetailPage/BookDetailPage.jsx';
import CheckoutPage from './pages/CheckoutPage/CheckoutPage.jsx';
import ProfilePage from './pages/ProfilePage/ProfilePage.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<MainLayout />}>

          {/* Rutas públicas */}

          <Route path="/" element={<LandingPage />} />

          <Route path="/login" element={<LoginPage />} />

          <Route path="/books" element={<CatalogPage />} />

          <Route path="/books/:bookId" element={<BookDetailPage />} />

          {/* Rutas protegidas */}

          <Route element={<PrivateRoute />}>

            <Route path="/checkout" element={<CheckoutPage />} />

            <Route path="/profile" element={<ProfilePage />} />

          </Route>

          {/* Ruta desconocida */}

          <Route path="*" element={<Navigate to="/" replace />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
