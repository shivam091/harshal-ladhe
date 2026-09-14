/*
  Wider than ContentGroup, so home, contact and the goodies index can be told apart from other pages in reports. A
  list rather than only a type so a route can check a beacon's value, and kept out of lib/analytics so that check
  doesn't pull every post's data into the route.
*/
export const PAGE_TYPES = ["home", "post", "tutorial", "snippet", "series", "contact", "portfolio_index", "listing", "other"] as const;

export type PageType = (typeof PAGE_TYPES)[number];
