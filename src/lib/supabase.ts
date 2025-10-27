// Mock Supabase client
const mockSupabase = {
  auth: {
    getSession: async () => ({ data: { session: null }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } })
  },
  from: () => ({
    select: () => ({
      eq: () => ({
        single: async () => ({ data: null, error: null }),
        maybeSingle: async () => ({ data: null, error: null })
      }),
      limit: () => ({ data: null, error: null })
    }),
    insert: () => ({ error: null }),
    update: () => ({ eq: () => ({ error: null }) })
  }),
  storage: {
    from: () => ({
      upload: async () => ({ data: null, error: null }),
      getPublicUrl: () => ({ data: { publicUrl: '' } }),
      remove: async () => ({ error: null })
    })
  }
};

export const supabase = mockSupabase;

// Initialize auth state
export const initializeAuth = async () => {
  try {
    return { session: null, error: null };
  } catch (error) {
    console.error('Auth initialization error:', error);
    return { session: null, error };
  }
};