import { supabase } from './supabase';

/**
 * Solo la web publicada envía eventos: ni el entorno local ni las vistas previas
 * ensucian los datos. El registro en el navegador queda para el panel local.
 */
const REMOTE_ANALYTICS =
  import.meta.env.PROD &&
  typeof window !== 'undefined' &&
  /^(www\.)?urielmonteroseijas\.com$/.test(window.location.hostname);
const LOCAL_ANALYTICS = import.meta.env.DEV;

export type PortalEventType =
  | 'page_view'
  | 'reader_open'
  | 'reader_complete'
  | 'amazon_click'
  | 'social_click'
  | 'video_play'
  | 'pilot_vote_free'
  | 'pilot_back_money';

export interface UtmAttribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
}

export interface PortalEventRecord {
  id: string;
  eventType: PortalEventType;
  pieceId?: string;
  route: string;
  utmSource: string;
  utmMedium?: string;
  utmCampaign?: string;
  meta?: Record<string, string | number | boolean>;
  timestamp: string;
}

export interface LocalFunnelMetrics {
  totalEvents: number;
  pageViews: number;
  readerOpens: number;
  readerCompletes: number;
  completionRatePct: number;
  amazonClicks: number;
  socialClicks: number;
  videoPlays: number;
  bySource: Array<{
    source: string;
    events: number;
    readerOpens: number;
    readerCompletes: number;
    conversions: number;
  }>;
  byCampaign: Array<{
    campaign: string;
    events: number;
    readerOpens: number;
    conversions: number;
  }>;
  byPiece: Array<{
    pieceId: string;
    opens: number;
    completes: number;
    completionRatePct: number;
    amazonClicks: number;
  }>;
}

// En memoria a propósito: el origen de la visita no deja rastro en el navegador.
let currentUtm: UtmAttribution = { utm_source: 'direct' };
const EVENTS_STORAGE_KEY = 'ums_portal_events_v1';
const MAX_LOCAL_EVENTS = 500;

function readLocalEvents(): PortalEventRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(EVENTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as PortalEventRecord[]) : [];
  } catch {
    return [];
  }
}

function writeLocalEvents(events: PortalEventRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      EVENTS_STORAGE_KEY,
      JSON.stringify(events.slice(-MAX_LOCAL_EVENTS)),
    );
  } catch {
    // Ignorar fallos de cuota en modo privado
  }
}

export function captureUtmAttribution(search: string): UtmAttribution | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(search);
  const utm_source = params.get('utm_source')?.trim().toLowerCase() || undefined;
  const utm_medium = params.get('utm_medium')?.trim().toLowerCase() || undefined;
  const utm_campaign = params.get('utm_campaign')?.trim() || undefined;
  const utm_content = params.get('utm_content')?.trim() || undefined;

  if (!utm_source && !utm_medium && !utm_campaign && !utm_content) {
    return null;
  }

  currentUtm = {
    utm_source: utm_source || 'direct',
    utm_medium,
    utm_campaign,
    utm_content,
  };
  return currentUtm;
}

export function getCurrentUtmAttribution(): UtmAttribution {
  return currentUtm;
}

export function trackPortalEvent(
  eventType: PortalEventType,
  opts?: {
    pieceId?: string;
    route?: string;
    meta?: Record<string, string | number | boolean>;
  },
): void {
  if (!REMOTE_ANALYTICS && !LOCAL_ANALYTICS) return;

  const utm = getCurrentUtmAttribution();
  const route = opts?.route || window.location.pathname;

  const record: PortalEventRecord = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    eventType,
    pieceId: opts?.pieceId,
    route,
    utmSource: utm.utm_source || 'direct',
    utmMedium: utm.utm_medium,
    utmCampaign: utm.utm_campaign,
    meta: opts?.meta,
    timestamp: new Date().toISOString(),
  };

  if (LOCAL_ANALYTICS) {
    const current = readLocalEvents();
    current.push(record);
    writeLocalEvents(current);
  }

  if (REMOTE_ANALYTICS) {
    void Promise.resolve(
      supabase.rpc('record_portal_event', {
        p_event_type: eventType,
        p_piece_id: opts?.pieceId ?? null,
        p_route: route,
        p_utm_source: record.utmSource,
        p_utm_medium: record.utmMedium ?? null,
        p_utm_campaign: record.utmCampaign ?? null,
        p_meta: opts?.meta ?? {},
      }),
    ).catch(() => {
      // Degradación silenciosa sin errores de consola visibles
    });
  }
}

export function getLocalFunnelMetrics(): LocalFunnelMetrics {
  const events = readLocalEvents();
  const countByType = (t: PortalEventType) =>
    events.filter((e) => e.eventType === t).length;

  const pageViews = countByType('page_view');
  const readerOpens = countByType('reader_open');
  const readerCompletes = countByType('reader_complete');
  const amazonClicks = countByType('amazon_click');
  const socialClicks = countByType('social_click');
  const videoPlays = countByType('video_play');
  const completionRatePct =
    readerOpens > 0 ? Math.round((readerCompletes / readerOpens) * 100) : 0;

  const sourceMap = new Map<
    string,
    { source: string; events: number; readerOpens: number; readerCompletes: number; conversions: number }
  >();
  const campaignMap = new Map<
    string,
    { campaign: string; events: number; readerOpens: number; conversions: number }
  >();
  const pieceMap = new Map<
    string,
    { pieceId: string; opens: number; completes: number; amazonClicks: number }
  >();

  for (const ev of events) {
    const src = ev.utmSource || 'direct';
    const srcRow = sourceMap.get(src) ?? {
      source: src,
      events: 0,
      readerOpens: 0,
      readerCompletes: 0,
      conversions: 0,
    };
    srcRow.events += 1;
    if (ev.eventType === 'reader_open') srcRow.readerOpens += 1;
    if (ev.eventType === 'reader_complete') srcRow.readerCompletes += 1;
    if (ev.eventType === 'amazon_click') srcRow.conversions += 1;
    sourceMap.set(src, srcRow);

    if (ev.utmCampaign) {
      const campRow = campaignMap.get(ev.utmCampaign) ?? {
        campaign: ev.utmCampaign,
        events: 0,
        readerOpens: 0,
        conversions: 0,
      };
      campRow.events += 1;
      if (ev.eventType === 'reader_open') campRow.readerOpens += 1;
      if (ev.eventType === 'amazon_click') campRow.conversions += 1;
      campaignMap.set(ev.utmCampaign, campRow);
    }

    if (ev.pieceId) {
      const pieceRow = pieceMap.get(ev.pieceId) ?? {
        pieceId: ev.pieceId,
        opens: 0,
        completes: 0,
        amazonClicks: 0,
      };
      if (ev.eventType === 'reader_open') pieceRow.opens += 1;
      if (ev.eventType === 'reader_complete') pieceRow.completes += 1;
      if (ev.eventType === 'amazon_click') pieceRow.amazonClicks += 1;
      pieceMap.set(ev.pieceId, pieceRow);
    }
  }

  return {
    totalEvents: events.length,
    pageViews,
    readerOpens,
    readerCompletes,
    completionRatePct,
    amazonClicks,
    socialClicks,
    videoPlays,
    bySource: Array.from(sourceMap.values()).sort((a, b) => b.events - a.events),
    byCampaign: Array.from(campaignMap.values()).sort((a, b) => b.events - a.events),
    byPiece: Array.from(pieceMap.values())
      .map((row) => ({
        ...row,
        completionRatePct:
          row.opens > 0 ? Math.round((row.completes / row.opens) * 100) : 0,
      }))
      .sort((a, b) => b.opens + b.amazonClicks - (a.opens + a.amazonClicks)),
  };
}

export function clearLocalFunnelMetrics(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(EVENTS_STORAGE_KEY);
  } catch {
    // Ignorar fallo en almacenamiento local
  }
}
