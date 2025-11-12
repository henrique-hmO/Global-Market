import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  users: {
    id: string;
    email: string;
    password_hash: string;
    plan: 'free' | 'start' | 'growth' | 'pro';
    is_admin: boolean;
    strategies_used: number;
    scale_uses: number;
    clone_uses: number;
    free_trial_used: boolean;
    ip_address: string;
    created_at: string;
    updated_at: string;
  };
  products: {
    id: string;
    name: string;
    description: string;
    category: string;
    country: string;
    image_url: string;
    strategies: any;
    created_at: string;
  };
  testimonials: {
    id: string;
    name: string;
    avatar_url: string;
    content: string;
    result: string;
    created_at: string;
  };
  admin_announcements: {
    id: string;
    title: string;
    content: string;
    type: 'info' | 'warning' | 'success';
    created_at: string;
  };
  payments: {
    id: string;
    user_id: string;
    plan: string;
    amount: number;
    status: 'pending' | 'completed' | 'failed';
    created_at: string;
  };
};
