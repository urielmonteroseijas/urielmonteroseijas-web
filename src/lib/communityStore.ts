import { supabase } from './supabase';
import { SUPABASE_INTERACTIVITY_READY } from '../data/siteConfig';
import { trackPortalEvent } from './portalAnalytics';

const POLL_STORAGE_KEY = 'ums_poll_votes_v1';
const CLUB_STORAGE_KEY = 'ums_club_complice_v1';
const VOTER_TOKEN_KEY = 'ums_voter_token_v1';

interface ClubRecord {
  email: string;
  joinedAt: string;
  source: string;
}

const POLL_SEED_COUNTS: Record<string, Record<string, number>> = {
  'fenicia-hilo': {
    'pacto-1962': 42,
    'ray-salazar-1995': 31,
    'expediente-torremolinos': 27,
  },
  'fenicia-sospechoso': {
    'mario-salazar': 38,
    'klaus-zimmerman': 22,
    'blanca-segura': 24,
    valcarcel: 16,
  },
  'delirios-veredicto': {
    'dedo-acusador': 41,
    'sindrome-bruselas': 23,
    'tres-favores': 19,
    'moral-goma': 17,
  },
  'apocrifa-verdad': {
    spielberg: 18,
    nobel: 29,
    playboy: 14,
    ninguna: 39,
  },
};

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJson(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota / privacy mode failures gracefully
  }
}

export function getOrCreateVoterToken(): string {
  if (typeof window === 'undefined') return 'ssr-voter-token';
  try {
    const existing = window.localStorage.getItem(VOTER_TOKEN_KEY);
    if (existing && existing.length >= 8) return existing;
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `ums-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
    window.localStorage.setItem(VOTER_TOKEN_KEY, generated);
    return generated;
  } catch {
    return `ums-fallback-${Date.now()}`;
  }
}

export function getPollVote(pollId: string): string | null {
  if (typeof window === 'undefined') return null;
  const votes = safeReadJson<Record<string, string>>(POLL_STORAGE_KEY, {});
  return votes[pollId] ?? null;
}

export function getPollTotals(pollId: string, optionIds: string[]): Record<string, number> {
  const base = POLL_SEED_COUNTS[pollId] ?? {};
  const userVote = getPollVote(pollId);
  const totals: Record<string, number> = {};
  for (const id of optionIds) {
    totals[id] = (base[id] ?? 0) + (userVote === id ? 1 : 0);
  }
  return totals;
}

export function submitPollVote(
  pollId: string,
  optionId: string,
  optionIds: string[],
): Record<string, number> {
  if (typeof window !== 'undefined') {
    const votes = safeReadJson<Record<string, string>>(POLL_STORAGE_KEY, {});
    votes[pollId] = optionId;
    safeWriteJson(POLL_STORAGE_KEY, votes);
  }
  return getPollTotals(pollId, optionIds);
}

function mergeRemoteWithSeed(
  pollId: string,
  optionIds: string[],
  rows: Array<{ option_id: string; votes: number }>,
): Record<string, number> {
  const remoteMap: Record<string, number> = {};
  let remoteTotal = 0;
  for (const row of rows) {
    const count = Number(row.votes) || 0;
    remoteMap[row.option_id] = count;
    remoteTotal += count;
  }

  // Si aún hay pocos votos reales (<15), combinamos con la distribución editorial base
  // para evitar el "efecto restaurante vacío" en el arranque y siempre mostramos porcentajes.
  const base = POLL_SEED_COUNTS[pollId] ?? {};
  const totals: Record<string, number> = {};
  for (const id of optionIds) {
    totals[id] = (remoteTotal < 15 ? (base[id] ?? 0) : 0) + (remoteMap[id] ?? 0);
  }
  return totals;
}

export async function fetchPollResultsRemote(
  pollId: string,
  optionIds: string[],
): Promise<Record<string, number>> {
  const localFallback = getPollTotals(pollId, optionIds);
  if (!SUPABASE_INTERACTIVITY_READY) {
    return localFallback;
  }
  try {
    const { data, error } = await supabase.rpc('get_portal_poll_results', {
      p_poll_id: pollId,
    });
    if (error || !Array.isArray(data)) {
      return localFallback;
    }
    return mergeRemoteWithSeed(pollId, optionIds, data);
  } catch {
    return localFallback;
  }
}

export async function submitPollVoteRemote(
  pollId: string,
  optionId: string,
  optionIds: string[],
): Promise<{ totals: Record<string, number>; synced: boolean }> {
  const optimistic = submitPollVote(pollId, optionId, optionIds);
  if (!SUPABASE_INTERACTIVITY_READY) {
    return { totals: optimistic, synced: false };
  }
  try {
    const voterToken = getOrCreateVoterToken();
    const { data, error } = await supabase.rpc('vote_portal_poll', {
      p_poll_id: pollId,
      p_option_id: optionId,
      p_voter_token: voterToken,
    });
    if (error || !Array.isArray(data)) {
      return { totals: optimistic, synced: false };
    }
    return {
      totals: mergeRemoteWithSeed(pollId, optionIds, data),
      synced: true,
    };
  } catch {
    return { totals: optimistic, synced: false };
  }
}

export function isCompliceUnlocked(): boolean {
  if (typeof window === 'undefined') return false;
  const record = safeReadJson<ClubRecord | null>(CLUB_STORAGE_KEY, null);
  return Boolean(record?.email);
}

export function getCompliceRecord(): ClubRecord | null {
  if (typeof window === 'undefined') return null;
  return safeReadJson<ClubRecord | null>(CLUB_STORAGE_KEY, null);
}

export function joinClubComplices(
  emailRaw: string,
  consent: boolean,
  source = 'portal',
): { ok: boolean; alreadyJoined?: boolean; message: string } {
  const email = emailRaw.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: 'Introduce un correo electrónico válido.' };
  }
  if (!consent) {
    return {
      ok: false,
      message: 'Marca la casilla de aceptación para enviarte los adelantos inéditos.',
    };
  }

  const existing = getCompliceRecord();
  if (existing && existing.email === email) {
    return {
      ok: true,
      alreadyJoined: true,
      message: 'Ya figuras en el Club de Cómplices. El Expediente I está desbloqueado para ti.',
    };
  }

  const nextRecord: ClubRecord = {
    email,
    joinedAt: new Date().toISOString(),
    source,
  };
  safeWriteJson(CLUB_STORAGE_KEY, nextRecord);
  trackPortalEvent('club_join', { meta: { source } });

  return {
    ok: true,
    message:
      'Bienvenido al Club de Cómplices. Expediente I («La Isla de la Libertad») desbloqueado ahora mismo.',
  };
}

export async function joinClubComplicesRemote(
  emailRaw: string,
  consent: boolean,
  source = 'portal',
): Promise<{ ok: boolean; alreadyJoined?: boolean; synced?: boolean; message: string }> {
  const localResult = joinClubComplices(emailRaw, consent, source);
  if (!localResult.ok) {
    return { ...localResult, synced: false };
  }

  if (!SUPABASE_INTERACTIVITY_READY) {
    return { ...localResult, synced: false };
  }

  try {
    const email = emailRaw.trim().toLowerCase();
    const { data, error } = await supabase.rpc('join_club_complices', {
      p_email: email,
      p_consent: consent,
      p_source: source,
    });
    if (error) {
      return { ...localResult, synced: false };
    }
    const alreadyRemote =
      typeof data === 'object' && data !== null && 'already_joined' in data
        ? Boolean((data as { already_joined?: boolean }).already_joined)
        : localResult.alreadyJoined;

    return {
      ok: true,
      alreadyJoined: alreadyRemote,
      synced: true,
      message: alreadyRemote
        ? 'Tu correo ya constaba en el Club de Cómplices. Expediente I desbloqueado.'
        : 'Alta registrada en el Club de Cómplices. Expediente I («La Isla de la Libertad») desbloqueado ahora mismo.',
    };
  } catch {
    return { ...localResult, synced: false };
  }
}
