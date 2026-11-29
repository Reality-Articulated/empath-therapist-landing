// Create + launch the landing-hero copy experiment v4 in PostHog, and stop v3.
//
// v3 (flag `landing-hero-copy-3`, 16 arms) ran 2026-08-22 to 2026-11-29 with
// about 730 visitors bucketed (35 to 57 per arm) and no significant winner.
// v4 cuts to four arms so each collects traffic about four times faster: the
// three v3 leaders plus one therapy-focused headline. The page
// (src/pages/JournalingPage.tsx) reads flag `landing-hero-copy-4`; copy lives
// in `heroExperimentV4` (src/i18n/copy/journaling.en.ts).
//
// PostHog needs an arm keyed `control`, so the v3 leader ("Wish your AI
// actually knew you?", v3 key `ai-knows-you`) takes that key.
//
// Usage:
//   POSTHOG_PERSONAL_API_KEY=phx_... node scripts/create-hero-experiment-v4.mjs
//
// The key needs experiment and feature-flag read + write scopes.
// Idempotent-ish: if the v4 flag already exists, it reports and exits instead
// of duplicating; stopping v3 skips if already ended.

const API_KEY = process.env.POSTHOG_PERSONAL_API_KEY;
const HOST = process.env.POSTHOG_API_HOST || 'https://us.posthog.com';
const FLAG_KEY = 'landing-hero-copy-4';
const V3_FLAG_KEY = 'landing-hero-copy-3';
if (!API_KEY) {
  console.error('Set POSTHOG_PERSONAL_API_KEY (phx_...): personal key with experiment + feature-flag write scopes.');
  process.exit(1);
}

// Keep in sync with src/i18n/copy/journaling.en.ts `heroExperimentV4` keys.
const VARIANT_KEYS = ['control', 'venting-chatbot', 'ai-chats-disappear', 'therapy-session-count'];

async function api(path, body, method = body ? 'POST' : 'GET') {
  const res = await fetch(`${HOST}${path}`, {
    method,
    headers: { Authorization: `Bearer ${API_KEY}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${path} → ${res.status}: ${await res.text()}`);
  return res.json();
}

// 1. Stop v3. The page no longer reads its flag, so leaving it running only
// muddies the flags UI. Looked up by flag key, since its id is not recorded.
try {
  const experiments = await api('/api/projects/@current/experiments/?limit=200');
  const v3 = (experiments.results || []).find((e) => e.feature_flag_key === V3_FLAG_KEY);
  if (!v3) {
    console.warn(`No experiment found for flag ${V3_FLAG_KEY}; nothing to stop.`);
  } else if (v3.end_date) {
    console.log(`v3 experiment ${v3.id} already ended ${v3.end_date}, skipping.`);
  } else {
    await api(`/api/projects/@current/experiments/${v3.id}/`, { end_date: new Date().toISOString() }, 'PATCH');
    console.log(`Stopped v3 experiment ${v3.id} (flag ${V3_FLAG_KEY}). No significant winner.`);
  }
} catch (err) {
  console.warn(`Could not stop the v3 experiment: ${err.message}`);
}

// 2. Bail out early if something with the v4 flag key already exists.
const existingFlags = await api(`/api/projects/@current/feature_flags/?search=${FLAG_KEY}`);
const flagHit = (existingFlags.results || []).find((f) => f.key === FLAG_KEY);
if (flagHit) {
  console.log(`Flag "${FLAG_KEY}" already exists (id ${flagHit.id}, active=${flagHit.active}), nothing created.`);
  console.log('If the experiment is missing or unlaunched, finish it in the UI: Experiments → Landing hero copy v4.');
  process.exit(0);
}

// Even split: four arms at 25% each.
const variants = VARIANT_KEYS.map((key) => ({ key, rollout_percentage: 100 / VARIANT_KEYS.length }));

const experiment = await api('/api/projects/@current/experiments/', {
  name: 'Landing hero copy v4: three v3 leaders + therapy headline',
  description:
    'H1 only, JournalingPage (/ and /app). ' +
    'Control = "Wish your AI actually knew you?" (the v3 leader, v3 key ai-knows-you). ' +
    'venting-chatbot = "Venting into a chatbot that forgets by tomorrow?". ' +
    'ai-chats-disappear = "Your AI chats don\'t have to disappear". ' +
    'therapy-session-count = "Make every therapy session count." ' +
    'v3 ran 16 arms from 2026-08-22 to 2026-11-29 with no significant winner. ' +
    'Success = App Store clicks (primary); channel and call clicks (secondary).',
  feature_flag_key: FLAG_KEY,
  parameters: {
    feature_flag_variants: variants,
  },
  filters: {},
});
console.log(`Created experiment ${experiment.id}: ${experiment.name}`);
console.log(`Variants: ${variants.map((v) => `${v.key}:${v.rollout_percentage}%`).join(', ')}`);

// 3. Attach the same goal metrics v1 to v3 used (shape confirmed working there).
const meanMetric = (event) => ({
  kind: 'ExperimentMetric',
  metric_type: 'mean',
  source: { kind: 'EventsNode', event },
});
await api(
  `/api/projects/@current/experiments/${experiment.id}/`,
  {
    metrics: [meanMetric('journaling_page_app_store_clicked')],
    metrics_secondary: [meanMetric('channel_link_clicked'), meanMetric('journaling_page_call_clicked')],
  },
  'PATCH',
);
console.log('Attached goal metrics: app_store_clicked (primary); channel_link_clicked, call_clicked (secondary).');

// 4. Launch: setting start_date activates the linked flag so it starts serving.
await api(`/api/projects/@current/experiments/${experiment.id}/`, { start_date: new Date().toISOString() }, 'PATCH');
console.log('Launched: flag is now serving all 4 arms.');

const flags = await api(`/api/projects/@current/feature_flags/?search=${FLAG_KEY}`);
const flag = (flags.results || []).find((f) => f.key === FLAG_KEY);
console.log(
  `Flag "${FLAG_KEY}": active=${flag?.active}, variants=${JSON.stringify(
    flag?.filters?.multivariate?.variants?.map((v) => `${v.key}:${v.rollout_percentage}`),
  )}`,
);
