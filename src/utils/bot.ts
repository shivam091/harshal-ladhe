// Deliberately rough — enough to keep common crawlers and link previewers out of the human metrics.
export const BOT_PATTERN = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|meta-externalagent|embedly|quora|pinterest|vkshare|whatsapp|telegram|preview|monitor|lighthouse|headless/i;

// Decided in one place, or the same visit could count as a bot in one set of figures and a reader in another.
export function isBotVisit(ua: string, webdriver: boolean): boolean {
  return webdriver || BOT_PATTERN.test(ua);
}
