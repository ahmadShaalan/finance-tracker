import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://sirpzilraxbdwcxswhfp.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNpcnB6aWxyYXhiZHdjeHN3aGZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk0OTkwMjYsImV4cCI6MjA4NTA3NTAyNn0.NZZrOUad7ULecb_Ofmd7Eu7hLexgCHz0dpStT6j5FWg';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
