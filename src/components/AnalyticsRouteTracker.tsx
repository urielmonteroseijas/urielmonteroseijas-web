import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { captureUtmAttribution, trackPortalEvent } from '../lib/portalAnalytics';

export default function AnalyticsRouteTracker() {
  const { pathname, search } = useLocation();
  const lastTrackedPathRef = useRef<string | null>(null);

  useEffect(() => {
    captureUtmAttribution(search);
    const routeKey = `${pathname}${search}`;
    if (lastTrackedPathRef.current === routeKey) return;
    lastTrackedPathRef.current = routeKey;
    trackPortalEvent('page_view', { route: pathname });
  }, [pathname, search]);

  return null;
}
