"use server";

import { after } from "next/server";
import { cookies, headers } from "next/headers";
import { unsubscribe } from "@/lib/newsletter-subscribers";
import { mixpanelReaderId, mixpanelVisitor, setMixpanelProfile } from "@/lib/mixpanel-server";

export type UnsubscribeState =
  | { status: "unsubscribed"; email: string }
  | { status: "gone" }
  | { status: "error" }
  | null;

// Bound to the link's token, so the form posts nothing a visitor could change. The previous state useActionState
// passes along isn't needed: each attempt starts afresh.
export async function unsubscribeAction(token: string): Promise<UnsubscribeState> {
  try {
    const email = await unsubscribe(token, "link");
    if (!email) return { status: "gone" };

    // Without the reader's cookie no profile is touched, as a profile mustn't be made for a reader Mixpanel doesn't track.
    const cookieStore = await cookies();
    const mixpanel = mixpanelVisitor({ cookies: cookieStore, headers: await headers() });
    const readerId = mixpanel ? mixpanelReaderId(email) : null;
    after(() => setMixpanelProfile(mixpanel, readerId, { subscribed: false, unsubscribed_at: new Date().toISOString() }));
    return { status: "unsubscribed", email };
  } catch (err) {
    console.error("Unsubscribe action error:", err);
    return { status: "error" };
  }
}
