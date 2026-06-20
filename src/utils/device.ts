// Shared by every route that splits counts by device, so one visit can't be a tablet in one report and a phone in another.
export type DeviceType = "tablet" | "mobile" | "desktop" | "tv" | "unknown";

// TV and tablet go first because their UAs often also match the broader mobile/desktop patterns.
export function getDevice(ua: string): DeviceType {
  if (!ua) return "unknown";
  if (/smart.?tv|hbbtv|netcast|nettv|appletv|roku|googletv|crkey|firetv|silk|tv safari/i.test(ua)) return "tv";
  if (/ipad|tablet|kindle|playbook|(android(?!.*mobile))|windows.*touch(?!.*phone)/i.test(ua)) return "tablet";
  if (/mobile|android|iphone|ipod|windows phone|blackberry|opera mini|iemobile|wpdesktop/i.test(ua)) return "mobile";
  if (/windows|macintosh|linux|x11|cros/i.test(ua)) return "desktop";
  return "unknown";
}
