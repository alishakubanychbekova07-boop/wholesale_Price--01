import { supabase } from './supabase';

export async function fetchProfile(userId) {
  if (!supabase || !userId) return null;
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  if (error) {
    console.error('Error fetching profile:', error);
    return null;
  }
  return data;
}

export async function upsertProfile(userId, profileData) {
  if (!supabase || !userId) return null;
  const { data, error } = await supabase
    .from('profiles')
    .upsert({ id: userId, ...profileData }, { onConflict: 'id' })
    .select()
    .single();

  if (error) {
    console.error('Error updating profile:', error);
    throw error;
  }
  return data;
}

export async function signUpWithProfile({ email, password, fullName = '', phone = '' }) {
  if (!supabase) throw new Error('Supabase не подключен');
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        phone,
      },
    },
  });
  if (error) throw error;
  return data;
}

export async function signInWithProfile(email, password) {
  if (!supabase) throw new Error('Supabase не подключен');
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;

  const profile = data.user ? await fetchProfile(data.user.id) : null;
  return { session: data.session, authUser: data.user, profile };
}

export async function signOutUser() {
  if (!supabase) return;
  await supabase.auth.signOut();
}