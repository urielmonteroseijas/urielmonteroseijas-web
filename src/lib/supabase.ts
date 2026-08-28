import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://uospwkeipycoodqduall.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVvc3B3a2VpcHljb29kcWR1YWxsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIyMzM0NjgsImV4cCI6MjA3NzgwOTQ2OH0.wejFwh8rVzz5mMtAucMQhCeaMMXXZPKdiv1cfneFQp8';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type UserRole = 'admin' | 'suscriptor' | 'usuario_basico';

export interface Profile {
  id: string;
  email: string;
  name: string | null;
  avatar_url: string | null;
  role: UserRole;
}

export interface Novela {
  id: string;
  titulo: string;
  sinopsis: string | null;
  portada_url: string | null;
  fecha_publicacion: string | null;
  enlaces_compra: Record<string, string>;
  orden_lectura: number | null;
}

export interface EventoTimeline {
  id: string;
  year: number;
  titulo: string;
  descripcion: string | null;
  tipo: string;
  novela_id: string | null;
  imagen_url: string | null;
}

export interface FanContent {
  id: string;
  user_id: string;
  titulo: string;
  descripcion: string | null;
  tipo: string;
  imagen_url: string | null;
  estado: 'pendiente' | 'aprobado' | 'rechazado';
  created_at: string;
}
