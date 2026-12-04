import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { defaultSchoolBundle } from '../data/defaultSchoolData';
import { fetchPublicBundle } from '../lib/api';
import type { PublicSiteBundle } from '../types/school';

interface SchoolContextValue {
  bundle: PublicSiteBundle;
  loading: boolean;
  refreshBundle: () => Promise<void>;
}

const SchoolContext = createContext<SchoolContextValue>({
  bundle: defaultSchoolBundle,
  loading: false,
  refreshBundle: async () => {},
});

export function SchoolProvider({ children }: { children: React.ReactNode }) {
  const [bundle, setBundle] = useState<PublicSiteBundle>(defaultSchoolBundle);
  const [loading, setLoading] = useState(true);

  const refreshBundle = useCallback(async () => {
    try {
      const data = await fetchPublicBundle();
      setBundle(data);
    } catch (err) {
      console.error('Could not load live school data, using default content:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshBundle();
  }, [refreshBundle]);

  return (
    <SchoolContext.Provider value={{ bundle, loading, refreshBundle }}>
      {children}
    </SchoolContext.Provider>
  );
}

export function useSchool() {
  return useContext(SchoolContext);
}
