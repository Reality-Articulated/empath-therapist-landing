import { useEffect, useState } from 'react';
import { Mail, X } from 'lucide-react';
import { SUPPORT_CHAT_BLOCKED_EVENT, SUPPORT_EMAIL } from '../utils/supportChat';

/**
 * Shown when the Crisp support chat cannot load (ad blockers and privacy
 * browsers commonly block it). Without this a Support button would appear to
 * do nothing. Mounted once in App.tsx; supportChat.ts raises the event.
 */
export default function SupportChatFallback() {
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const show = () => {
      setCopied(false);
      setVisible(true);
    };
    window.addEventListener(SUPPORT_CHAT_BLOCKED_EVENT, show);
    return () => window.removeEventListener(SUPPORT_CHAT_BLOCKED_EVENT, show);
  }, []);

  if (!visible) return null;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="alert"
      className="fixed bottom-5 right-5 left-5 sm:left-auto z-50 sm:w-96 rounded-3xl border border-stone-200 bg-white shadow-lift p-5"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-semibold text-stone-900">Chat could not open</p>
          <p className="text-sm text-stone-600 mt-1 leading-relaxed">
            Your browser or an ad blocker is blocking our chat. Email us instead and we will reply there.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="text-stone-400 hover:text-stone-900 rounded-full p-1 -mr-1 -mt-1 transition-colors cursor-pointer flex-shrink-0"
          aria-label="Dismiss"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-3 mt-4">
        <a
          href={`mailto:${SUPPORT_EMAIL}`}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-stone-900 text-white text-sm font-semibold hover:bg-[#1b8af1] transition-colors"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          {SUPPORT_EMAIL}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="text-sm font-semibold text-stone-700 hover:text-stone-900 transition-colors cursor-pointer"
        >
          {copied ? 'Copied' : 'Copy address'}
        </button>
      </div>
    </div>
  );
}
