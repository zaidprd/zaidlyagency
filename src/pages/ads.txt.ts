import type { APIRoute } from "astro";

// ads.txt untuk Google AdSense. ID penayang bersifat publik; bisa diganti lewat PUBLIC_ADSENSE_CLIENT di .env.
export const prerender = true;

const DEFAULT_CLIENT = "ca-pub-7938664692257223";

export const GET: APIRoute = () => {
  const client = (import.meta.env.PUBLIC_ADSENSE_CLIENT || DEFAULT_CLIENT).replace(/^ca-/, "");
  const body = "google.com, " + client + ", DIRECT, f08c47fec0942fa0" + String.fromCharCode(10);
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
