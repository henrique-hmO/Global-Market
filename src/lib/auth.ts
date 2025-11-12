import { supabase } from './supabase';
import bcrypt from 'bcryptjs';

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createUser(email: string, password: string, ipAddress: string) {
  const passwordHash = await hashPassword(password);
  
  const { data, error } = await supabase
    .from('users')
    .insert({
      email,
      password_hash: passwordHash,
      plan: 'free',
      is_admin: email === 'henriquemoraesh@gmail.com',
      strategies_used: 0,
      scale_uses: 0,
      clone_uses: 0,
      free_trial_used: false,
      ip_address: ipAddress,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function loginUser(email: string, password: string) {
  const { data: user, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .single();

  if (error || !user) {
    throw new Error('Credenciais inválidas');
  }

  const isValid = await verifyPassword(password, user.password_hash);
  if (!isValid) {
    throw new Error('Credenciais inválidas');
  }

  return user;
}

export async function getUserByEmail(email: string) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .single();

  if (error) return null;
  return data;
}

export function canAccessFeature(user: any, feature: 'strategies' | 'scale' | 'clone'): boolean {
  if (user.is_admin) return true;
  
  if (feature === 'strategies') {
    if (user.plan === 'free' && !user.free_trial_used) return true;
    if (user.plan === 'start' && user.strategies_used < 5) return true;
    if (user.plan === 'growth' && user.strategies_used < 10) return true;
    if (user.plan === 'pro') return true;
    return false;
  }
  
  if (feature === 'scale' || feature === 'clone') {
    if (user.plan === 'growth' && user.scale_uses < 10) return true;
    if (user.plan === 'pro') return true;
    return false;
  }
  
  return false;
}
