export type ElevateXEventName =
  | 'Syllabus_Download'
  | 'Seat_Reservation_Submit'
  | 'Audit_Request_Submit'
  | 'WhatsApp_Click';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    ELEVATEX_TRACKING?: {
      gtmId?: string;
      ga4Id?: string;
      metaPixelId?: string;
    };
  }
}

export function trackEvent(
  eventName: ElevateXEventName,
  params: Record<string, unknown> = {}
): void {
  if (typeof window === 'undefined') return;

  const payload = {
    event: eventName,
    timestamp: new Date().toISOString(),
    path: window.location.pathname,
    ...params,
  };

  // 1. Google Tag Manager (GTM dataLayer)
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  // 2. Google Analytics 4 (GA4 gtag)
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }

  // 3. Meta Pixel (fbq custom event)
  if (typeof window.fbq === 'function') {
    window.fbq('trackCustom', eventName, params);
  }
}

export function trackPageView(path: string, title: string): void {
  if (typeof window === 'undefined') return;

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'page_view',
    page_path: path,
    page_title: title,
  });

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_title: title,
    });
  }

  if (typeof window.fbq === 'function') {
    window.fbq('track', 'PageView');
  }
}
