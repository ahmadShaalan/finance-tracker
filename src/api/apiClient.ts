import axios from 'axios';
import { supabase } from '../lib/supabase';

const SUPABASE_URL = 'https://sirpzilraxbdwcxswhfp.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNpcnB6aWxyYXhiZHdjeHN3aGZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk0OTkwMjYsImV4cCI6MjA4NTA3NTAyNn0.NZZrOUad7ULecb_Ofmd7Eu7hLexgCHz0dpStT6j5FWg';

if (!SUPABASE_URL) {
  console.error('Missing VITE_SUPABASE_URL in .env.local');
}
if (!SUPABASE_ANON_KEY) {
  console.error('Missing VITE_SUPABASE_ANON_KEY in .env.local');
}

const apiClient = axios.create({
  baseURL: `${SUPABASE_URL}/rest/v1`,
  headers: {
    'Content-Type': 'application/json',
    apikey: SUPABASE_ANON_KEY,
    Prefer: 'return=representation',
  },
});

// Interceptor: attach the user's JWT token to every request
apiClient.interceptors.request.use(async (config) => {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    config.headers.Authorization = `Bearer ${SUPABASE_ANON_KEY}`;
  }

  return config;
});

export default apiClient;
