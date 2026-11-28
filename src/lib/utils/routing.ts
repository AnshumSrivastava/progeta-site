/**
 * Subdomain and cross-domain routing helper for Progeta Technologies.
 * Supports local development (localhost:5173) and production (progeta.in).
 */

export type Subdomain = 'www' | 'launchpad' | 'selfos' | 'innercircle' | 'resources' | 'verify' | 'intel' | 'contact';

export function getSubdomainUrl(subdomain: Subdomain, path: string = ''): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  
  if (typeof window === 'undefined') {
    // SSR / Prerender fallback
    if (subdomain === 'www') return cleanPath || '/';
    return `/${subdomain}${cleanPath}`;
  }

  const hostname = window.location.hostname;
  const isProduction = hostname.endsWith('progeta.in');

  if (!isProduction) {
    // In local dev, subdomains are simulated as sub-routes
    if (subdomain === 'www') return cleanPath || '/';
    return `/${subdomain}${cleanPath}`;
  }

  // In production, route to dedicated subdomains
  if (subdomain === 'www') return `https://www.progeta.in${cleanPath}`;
  return `https://${subdomain}.progeta.in${cleanPath}`;
}
