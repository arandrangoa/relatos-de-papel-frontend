import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';

function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  function handleEmailChange(event) {
    setEmail(event.target.value);
    setError('');
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value);
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    setError('');

    if (!email.trim() || !password) {
      setError('Completa todos los campos.');
      return;
    }

    const success = login(email, password);

    if (!success) {
      setError('El correo electrónico o la contraseña son incorrectos.');
      return;
    }

    navigate('/profile', { replace: true });
  }

  return (
    <form
      className="login-form"
      onSubmit={handleSubmit}
    >
      <div className="form-group">
        <label htmlFor="login-email">
          Correo electrónico
        </label>

        <input
          id="login-email"
          name="email"
          type="email"
          placeholder="correo@ejemplo.com"
          autoComplete="email"
          value={email}
          onChange={handleEmailChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="login-password">
          Contraseña
        </label>

        <div className="password-field">
          <input
            id="login-password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Ingresa tu contraseña"
            autoComplete="current-password"
            value={password}
            onChange={handlePasswordChange}
            required
          />

          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword((current) => !current)}
            aria-controls="login-password"
          >
            {showPassword ? 'Ocultar' : 'Mostrar'}
          </button>
        </div>
      </div>

      {error && (
        <p
          className="form-error"
          role="alert"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        className="login-submit"
      >
        Iniciar sesión
      </button>
    </form>
  );
}

export default LoginForm;