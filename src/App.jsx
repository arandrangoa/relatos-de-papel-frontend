import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import MainLayout from './components/layout/MainLayout.jsx';
import PrivateRoute from './routes/PrivateRoute.jsx';

import LandingPage from './pages/LandingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import BookDetailPage from './pages/BookDetailPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';

import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<MainLayout />}>

          {/* Rutas públicas */}

          <Route
            path="/"
            element={<LandingPage />}
          />

          <Route
            path="/login"
            element={<LoginPage />}
          />

          <Route
            path="/books"
            element={<CatalogPage />}
          />

          <Route
            path="/books/:bookId"
            element={<BookDetailPage />}
          />

          {/* Rutas protegidas */}

          <Route element={<PrivateRoute />}>

            <Route
              path="/checkout"
              element={<CheckoutPage />}
            />

            <Route
              path="/profile"
              element={<ProfilePage />}
            />

          </Route>

          {/* Ruta desconocida */}

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;