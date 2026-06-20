// Each step includes the ones before it, so any of them reads as "at least this much" without adding others up.
export const ENGAGEMENT_STEPS = ["time", "scroll", "move", "action"] as const;

export type EngagementStep = (typeof ENGAGEMENT_STEPS)[number];
