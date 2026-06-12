/*
  Every deploy also answers on Cloudflare's own address, with the same build and production settings as the live site,
  so only the host tells the two apart. Matching the suffix covers version preview URLs as well.
*/
export function isWorkersDevHost(host: string | null | undefined): boolean {
  if (!host) return false;
  return host.toLowerCase().replace(/:\d+$/, "").endsWith(".workers.dev");
}
