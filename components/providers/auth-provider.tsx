// RFC-002: Auth Context Provider

'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { User } from '@supabase/supabase-js';
import { getUserOrganizations } from '@/lib/auth/permissions';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  organizations: any[];
  isOrganizerAnywhere: boolean;
  refreshOrganizations: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  organizations: [],
  isOrganizerAnywhere: false,
  refreshOrganizations: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [organizations, setOrganizations] = useState<any[]>([]);
  const supabase = createClient();

  const loadOrganizations = async (userId: string) => {
    try {
      const orgs = await getUserOrganizations(userId);
      setOrganizations(orgs);
    } catch (error) {
      console.error('Error loading organizations:', error);
      setOrganizations([]);
    }
  };

  useEffect(() => {
    // Get initial session
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      if (user) {
        loadOrganizations(user.id);
      }
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        loadOrganizations(session.user.id);
      } else {
        setOrganizations([]);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const isOrganizerAnywhere = organizations.some(
    (org) => org.role === 'organizer'
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        organizations,
        isOrganizerAnywhere,
        refreshOrganizations: () =>
          user ? loadOrganizations(user.id) : Promise.resolve(),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

