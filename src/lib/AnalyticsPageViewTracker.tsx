'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { trackPageView, trackMetaPageView } from './analytics';

/**
 * Analytics Page View Tracker
 * Tracks page views on route changes for both GA4 and Meta Pixel
 */
export function AnalyticsPageViewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '');
    
    // Track page view in both analytics platforms
    trackPageView(url);
    trackMetaPageView();
  }, [pathname, searchParams]);

  return null;
}
