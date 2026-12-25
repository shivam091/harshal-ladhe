// Long enough for the admin to wake up, since its free host puts it to sleep when idle.
const TIMEOUT_MS = 90_000;
const ATTEMPTS = 3;
const RETRY_MS = 5000;

const url = process.env.DEPLOY_WEBHOOK_URL;
const token = process.env.DEPLOY_WEBHOOK_TOKEN;

async function notify() {
  if (!url || !token) return "Skipped: DEPLOY_WEBHOOK_URL or DEPLOY_WEBHOOK_TOKEN isn't set";

  let problem;
  for (let attempt = 1; attempt <= ATTEMPTS; attempt += 1) {
    if (attempt > 1) await new Promise((resolve) => setTimeout(resolve, RETRY_MS));
    try {
      const { ok, status } = await fetch(url, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        signal: AbortSignal.timeout(TIMEOUT_MS)
      });
      if (ok) return "The admin will sync the sitemap and feed";
      problem = `answered ${status}`;
      // A refusal won't change by asking again.
      if (status < 500) break;
    } catch (error) {
      problem = `could not be reached (${error.cause?.code ?? error.name})`;
    }
  }
  return `Failed: the admin ${problem}; its daily sync will catch up`;
}

// Never fails the build, because the site is already live by now.
console.log(`[deploy webhook] ${await notify()}`);
