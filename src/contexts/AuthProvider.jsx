import { useState, useEffect } from 'react';
import { AuthContext } from './AuthContext.js';
import { users } from '../mocks/users.js';

const AUTH_STORAGE_KEY = 'relatos-de-papel-auth';

function getPublicUser(user) {
  return {
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone,
    address: user.address,
    city: user.city,
    country: user.country,
    avatar: user.avatar,
  };
}

function getStoredUser() {
  try {
    const storedUserId = localStorage.getItem(AUTH_STORAGE_KEY);

    if (!storedUserId) {
      return null;
    }

    const foundUser = users.find(
      (user) => user.id === Number(storedUserId)
    );

    return foundUser ? getPublicUser(foundUser) : null;
  } catch {
    return null;
  }
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(
          AUTH_STORAGE_KEY,
          String(user.id)
        );
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // La sesión permanece en memoria si el almacenamiento falla.
    }
  }, [user]);

  function login(email, password) {
    const normalizedEmail = email.trim().toLowerCase();

    const foundUser = users.find(
      (user) =>
        user.email.toLowerCase() === normalizedEmail &&
        user.password === password
    );

    if (!foundUser) {
      return false;
    }

    setUser(getPublicUser(foundUser));

    return true;
  }

  function logout() {
    setUser(null);
  }

  const isAuthenticated = user !== null;

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;