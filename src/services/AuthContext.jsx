import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from './supabase.js';
import { setStorageUser, syncHomeCity } from './storage.js';

const AuthContext = createContext({ user: null, loading: false });

/** Превключва локалните данни (любими) към текущия потребител и добавя града му от профила. */
function applyUser(user) {
  setStorageUser(user?.id);
  syncHomeCity(user);
}

/** Следи сесията на потребителя в Supabase Auth и я предоставя на всички страници. */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(supabase));

  useEffect(() => {
    if (!supabase) return undefined;
    supabase.auth.getSession().then(({ data }) => {
      const u = data.session?.user ?? null;
      applyUser(u);
      setUser(u);
      setLoading(false);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const u = session?.user ?? null;
      applyUser(u);
      // Нов обект само при смяна на потребителя – иначе страниците не се презареждат излишно.
      setUser((prev) => (prev?.id === u?.id ? prev : u));
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return <AuthContext.Provider value={{ user, loading }}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
