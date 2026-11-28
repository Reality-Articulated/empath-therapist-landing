import posthog from 'posthog-js';

declare global {
  interface Window {
    $crisp?: unknown[];
    CRISP_WEBSITE_ID?: string;
  }
}

// Same Crisp website as the iOS app and therapist dashboard so every support
// conversation lands in one shared inbox.
const CRISP_WEBSITE_ID = 'e44f6f89-4729-442a-a39d-8f2c933e384d';

export const SUPPORT_EMAIL = 'support@myempath.co';
// Raised on window when the chat cannot load; SupportChatFallback (mounted in
// App.tsx) listens for it and shows the email address instead.
export const SUPPORT_CHAT_BLOCKED_EVENT = 'empath:support-chat-blocked';
// How long to wait for Crisp to take over the command queue before treating
// it as blocked. Some blockers let l.js load and then stop the rest silently.
const CRISP_START_TIMEOUT_MS = 10000;

function reportChatBlocked(reason: 'script_error' | 'timeout') {
  // After a script error the next click should try loading again. After a
  // timeout the queue is kept, so the chat still opens if Crisp is only slow.
  if (reason === 'script_error') delete window.$crisp;
  posthog.capture('support_chat_blocked_fallback_email', { reason });
  window.dispatchEvent(new Event(SUPPORT_CHAT_BLOCKED_EVENT));
}

// The widget is loaded lazily on first use instead of on page load: this is a
// marketing site where Core Web Vitals matter, and most visitors never open
// support chat. Crisp queues $crisp.push commands made before l.js finishes
// loading, so opening the chat immediately after injection works.
function ensureCrispLoaded() {
  if (window.$crisp) return;

  window.$crisp = [];
  window.CRISP_WEBSITE_ID = CRISP_WEBSITE_ID;
  // Distinguish marketing-site visitors from iOS clients and dashboard
  // therapists in the shared inbox.
  window.$crisp.push(['set', 'session:segments', [['marketing-site']]]);

  const script = document.createElement('script');
  script.src = 'https://client.crisp.chat/l.js';
  script.async = true;
  // Ad blockers commonly block client.crisp.chat; without this the support
  // button would silently do nothing. Show the email address instead.
  script.onerror = () => reportChatBlocked('script_error');
  document.head.appendChild(script);

  // Until Crisp starts, window.$crisp is still the plain array created above.
  window.setTimeout(() => {
    if (Array.isArray(window.$crisp)) reportChatBlocked('timeout');
  }, CRISP_START_TIMEOUT_MS);
}

/**
 * Opens the Crisp support chat, loading the widget on first call.
 * @param prefill Optional draft message placed in the visitor's composer,
 *   e.g. a topic hint like "Science & research inquiry: ".
 */
export function openSupportChat(prefill?: string) {
  posthog.capture('support_chat_opened', {
    path: window.location.pathname,
    prefill: prefill ?? null,
  });
  ensureCrispLoaded();
  const crisp = window.$crisp!;
  if (prefill) crisp.push(['set', 'message:text', [prefill]]);
  crisp.push(['do', 'chat:show']);
  crisp.push(['do', 'chat:open']);
}
