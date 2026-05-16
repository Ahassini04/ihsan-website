import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Minimal config — no incremental cache, no queue. The site only reads
// from Supabase live and does no ISR, so the defaults are right.
export default defineCloudflareConfig({});
