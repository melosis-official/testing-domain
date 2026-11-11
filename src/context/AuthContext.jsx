import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { initialUsers } from '../data/users';

const AuthContext = createContext(null);

const SESSION_USER_KEY = 'aurelia_auth_user';
const SESSION_USERS_LIST_KEY = 'aurelia_demo_users';

function sanitizeUser(user) {
  if (!user) return null;
  const { password: _removed, ...safeUser } = user;
  return safeUser;
}

function readStoredUsers() {
  try {
    const raw = window.sessionStorage.getItem(SESSION_USERS_LIST_KEY);
    if (!raw) return initialUsers;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch {
    // Fall back to initial in-memory demo users if storage is unavailable
  }
  return initialUsers;
}

function readStoredAuthUser() {
  try {
    const raw =
      window.sessionStorage.getItem(SESSION_USER_KEY) ||
      window.localStorage.getItem(SESSION_USER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.id === 'number' && parsed.email && parsed.role) {
      return sanitizeUser(parsed);
    }
  } catch {
    // Ignore malformed or blocked browser storage
  }
  return null;
}

function persistAuthUser(safeUser, rememberMe = false) {
  try {
    const serialized = JSON.stringify(safeUser);
    window.sessionStorage.setItem(SESSION_USER_KEY, serialized);
    if (rememberMe) {
      window.localStorage.setItem(SESSION_USER_KEY, serialized);
    } else {
      window.localStorage.removeItem(SESSION_USER_KEY);
    }
  } catch {
    // Graceful no-op when storage is restricted
  }
}

function clearPersistedAuthUser() {
  try {
    window.sessionStorage.removeItem(SESSION_USER_KEY);
    window.localStorage.removeItem(SESSION_USER_KEY);
  } catch {
    // Graceful no-op when storage is restricted
  }
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => readStoredUsers());
  const [currentUser, setCurrentUser] = useState(() => readStoredAuthUser());

  const login = useCallback(
    ({ email, password, rememberMe = false }) => {
      const normalizedEmail = email.trim().toLowerCase();
      const matchedUser = users.find(
        (u) => u.email.toLowerCase() === normalizedEmail
      );

      if (!matchedUser || matchedUser.password !== password) {
        return {
          success: false,
          error: 'Invalid email or password. Please verify your credentials and try again.',
        };
      }

      const safeUser = sanitizeUser(matchedUser);
      setCurrentUser(safeUser);
      persistAuthUser(safeUser, rememberMe);
      return { success: true, user: safeUser };
    },
    [users]
  );

  const register = useCallback(
    ({ name, email, mobile, password }) => {
      const normalizedEmail = email.trim().toLowerCase();
      const duplicate = users.some(
        (u) => u.email.toLowerCase() === normalizedEmail
      );

      if (duplicate) {
        return {
          success: false,
          error: 'An account with this email address is already registered in this session.',
        };
      }

      const nextId = users.reduce((max, u) => Math.max(max, u.id), 0) + 1;
      const newUser = {
        id: nextId,
        name: name.trim(),
        email: normalizedEmail,
        mobile: mobile.trim(),
        password,
        role: 'customer',
      };

      const updatedUsers = [...users, newUser];
      setUsers(updatedUsers);
      try {
        window.sessionStorage.setItem(
          SESSION_USERS_LIST_KEY,
          JSON.stringify(updatedUsers)
        );
      } catch {
        // Ignore storage errors
      }

      const safeUser = sanitizeUser(newUser);
      setCurrentUser(safeUser);
      persistAuthUser(safeUser, false);
      return { success: true, user: safeUser };
    },
    [users]
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
    clearPersistedAuthUser();
  }, []);

  const publicUsers = useMemo(
    () => users.map((u) => sanitizeUser(u)),
    [users]
  );

  const value = useMemo(
    () => ({
      currentUser,
      users: publicUsers,
      totalUsersCount: users.length,
      isAuthenticated: Boolean(currentUser),
      isAdmin: currentUser?.role === 'admin',
      login,
      register,
      logout,
    }),
    [currentUser, publicUsers, users.length, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }
  return ctx;
}
