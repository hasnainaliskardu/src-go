declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    __srsGaLoadedId?: string;
  }
}

const GA_ID_REGEX = /^G-[A-Z0-9]+$/i;

export function isValidGaMeasurementId(id?: string): boolean {
  return Boolean(id && GA_ID_REGEX.test(id.trim()));
}

export function resolveEffectiveGaId(cmsGaId?: string): string {
  const cleanCms = (cmsGaId || '').trim();
  if (isValidGaMeasurementId(cleanCms)) return cleanCms;
  const envId =
    typeof import.meta !== 'undefined'
      ? ((import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_GA_MEASUREMENT_ID || '').trim()
      : '';
  return isValidGaMeasurementId(envId) ? envId : '';
}

export function ensureGoogleAnalyticsInitialized(measurementId?: string): string | null {
  if (typeof window === 'undefined' || typeof document === 'undefined') return null;
  const cleanId = resolveEffectiveGaId(measurementId);
  if (!cleanId) return null;

  if (window.__srsGaLoadedId !== cleanId) {
    window.dataLayer = window.dataLayer || [];
    if (!window.gtag) {
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
    }

    const existingScript = document.querySelector(`script[data-srs-ga="${cleanId}"]`);
    if (!existingScript) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(cleanId)}`;
      script.setAttribute('data-srs-ga', cleanId);
      document.head.appendChild(script);
    }

    window.gtag('js', new Date());
    window.gtag('config', cleanId, { send_page_view: false });
    window.__srsGaLoadedId = cleanId;
  }

  return cleanId;
}

export function trackPublicPageView(path: string, title: string, measurementId?: string): void {
  if (path === '/admin') return;
  const activeId = ensureGoogleAnalyticsInitialized(measurementId);
  if (!activeId || typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'page_view', {
    page_title: title,
    page_path: path,
    page_location: window.location.href,
  });
}

export function trackLeadConversion(source: string, department: string): void {
  if (typeof window === 'undefined' || !window.gtag || !window.__srsGaLoadedId) return;
  window.gtag('event', 'generate_lead', {
    event_category: source,
    event_label: department,
  });
}
