import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import {
  createClaim,
  fetchClaims,
  fetchPolicies,
  mockLogin,
} from '../services/mockApi';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [policies, setPolicies] = useState([]);
  const [claims, setClaims] = useState([]);

  const login = useCallback(async (email, password) => {
    const auth = await mockLogin(email, password);
    if (!auth.ok) {
      return auth;
    }
    const [nextPolicies, nextClaims] = await Promise.all([
      fetchPolicies(),
      fetchClaims(),
    ]);
    setPolicies(nextPolicies);
    setClaims(nextClaims);
    setUser(auth.user);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setPolicies([]);
    setClaims([]);
  }, []);

  const raiseClaim = useCallback(async draft => {
    const claim = await createClaim(draft);
    setClaims(current => [claim, ...current]);
    return claim;
  }, []);

  const value = useMemo(
    () => ({ user, policies, claims, login, logout, raiseClaim }),
    [user, policies, claims, login, logout, raiseClaim],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return value;
}
