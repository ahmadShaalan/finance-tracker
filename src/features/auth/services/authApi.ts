import type { User } from '@supabase/supabase-js';
import { supabase } from '../../../lib/supabase';

export const signUpWithEmail = async (
  email: string,
  password: string,
): Promise<User | null> => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data.user;
};

export const loginWithEmail = async (
  email: string,
  password: string,
): Promise<User | null> => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data.user;
};

export const logout = async (): Promise<void> => {
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw new Error(error.message);
  }
};
