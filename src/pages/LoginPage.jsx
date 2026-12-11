import { Link, Navigate } from 'react-router-dom';
import LoginForm from '../components/auth/LoginForm.jsx';
import { useAuth } from '../hooks/useAuth.js';

function LoginPage() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/profile" replace />;
  }

  return (
    <section className="login-page">
      <div className="login-container">

        <div className="login-heading">
          <h1>Iniciar sesión</h1>

          <p>
            Accede a tu cuenta de Relatos de Papel.
          </p>
        </div>

        <LoginForm />

        <div className="login-footer">
          <Link to="/books">
            Continuar explorando el catálogo
          </Link>
        </div>

      </div>
    </section>
  );
}

export default LoginPage;