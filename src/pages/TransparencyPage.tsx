import { Lock, Ban, HandCoins, UserCheck, MessageSquare, Mail } from 'lucide-react';
import SEO from '../components/SEO';
import FAQItem from '../components/FAQItem';
import TherapistHeader from '../components/therapist/TherapistHeader';
import TherapistFooter from '../components/therapist/TherapistFooter';
import { openSupportChat } from '../utils/supportChat';

const CONTACT_EMAIL = 'div@myempath.co';

// Same class strings as the therapist landing page (HomePage.tsx): cream and
// white bands, hairline stone borders, soft shadows, serif headlines at
// medium weight, pill buttons, #1b8af1 as the single accent.
const PRIMARY_BTN =
  'px-7 py-3.5 bg-stone-900 text-white rounded-full hover:bg-[#1b8af1] transition-colors duration-200 font-semibold inline-flex items-center justify-center gap-2 text-base cursor-pointer';
const SECONDARY_BTN =
  'px-7 py-3.5 bg-white text-stone-900 rounded-full border border-stone-300 hover:border-stone-900 transition-colors duration-200 font-semibold inline-flex items-center justify-center gap-2 text-base cursor-pointer';
const H2 = 'font-serif text-3xl md:text-[2.75rem] font-medium tracking-tight leading-[1.12] text-stone-900 mb-6';
const SECTION_SUB = 'text-lg text-stone-600 leading-relaxed max-w-2xl mx-auto';
const EYEBROW = 'text-xs font-semibold uppercase tracking-[0.18em] text-[#1b8af1] mb-5';
const CARD = 'p-8 rounded-3xl border border-stone-200 shadow-soft';
const STEP_LABEL = 'inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#1b8af1] mb-4';

const commitments = [
  {
    icon: Lock,
    title: 'Encrypted at rest and in transit',
    description: 'Your entries are stored encrypted, with a separate key for each account, and travel over TLS.',
  },
  {
    icon: Ban,
    title: 'Never used to train AI',
    description: 'What you write or say is never used to train or improve AI models.',
  },
  {
    icon: HandCoins,
    title: 'Never sold',
    description: 'We do not sell your data or share it with advertisers.',
  },
  {
    icon: UserCheck,
    title: 'Shared only when you choose',
    description: 'A therapist sees an entry only if you share it, and you can unshare it at any time.',
  },
];

const journey = [
  {
    title: 'You write or speak',
    description:
      'An entry starts in the Empath app, a chat app such as WhatsApp or Telegram, or a phone call. It reaches Empath over an encrypted connection.',
  },
  {
    title: 'Stored encrypted',
    description: 'Entries are stored encrypted on cloud infrastructure in the United States, with a separate key for each account.',
  },
  {
    title: 'Processed for insights',
    description:
      'Empath sends the text it needs to an AI provider to produce titles, emotions, summaries, and patterns. The results are stored encrypted as well.',
  },
  {
    title: 'Shared if you choose',
    description: 'Your therapist sees only the entries you share, through their Empath dashboard.',
  },
];

// Keep in step with what the backend actually calls. No model version
// numbers: they change often and go stale here.
const providers = [
  {
    name: 'OpenAI',
    role: 'Language models',
    detail: 'Summaries, emotions, insights, and the AI chat.',
  },
  {
    name: 'Deepgram',
    role: 'Speech',
    detail: 'Speech recognition and voice on phone calls.',
  },
  {
    name: 'Amazon Web Services',
    role: 'Hosting',
    detail: 'Servers, database, and file storage, in the United States.',
  },
];

const notClaimed = [
  {
    title: 'Not end-to-end encrypted',
    description:
      'Encryption is applied on our servers. Empath has to process your entries to produce insights, so they are not locked to your device alone.',
  },
  {
    title: 'Not HIPAA certified',
    description:
      'Empath is not currently HIPAA certified. For therapists it is a supplementary tool, not a system of record.',
  },
];

const controls = [
  {
    title: 'Journal sharing',
    description:
      'You decide which entries to share with your therapist. Unshare any entry and it stops being visible to them immediately.',
  },
  {
    title: 'Deletion',
    description: `Delete individual entries any time in the app. To delete your whole account, email ${CONTACT_EMAIL}. Data is removed within 30 days and backups are purged within 90 days.`,
  },
  {
    title: 'California residents (CCPA)',
    description: `Under the California Consumer Privacy Act you can ask us to delete all of your personal data. We comply within 45 days, as the law requires. Email ${CONTACT_EMAIL} to make a request.`,
  },
];

const responsibleAI = [
  {
    q: 'Transparency',
    a: 'We say plainly which AI systems we use, what they do, and what data they process. This page is part of that commitment.',
  },
  {
    q: 'Data minimization and retention',
    a: 'We collect and process only what is needed to give you insights. Entries are kept while your account is active. You control what you share, and you can unshare or delete at any time.',
  },
  {
    q: 'Human judgment stays in charge',
    a: 'Empath captures and organizes. It never diagnoses. Therapists make every clinical decision, and the AI only offers them a starting point.',
  },
];

export default function TransparencyPage() {
  return (
    <div className="flex-grow bg-[#FAF9F6]">
      <SEO
        title="AI Transparency | Empath"
        description="Where Empath stores your data, which AI providers process it, and what you control."
        path="/transparency"
      />

      <TherapistHeader />

      {/* ============ 1. HERO ============ */}
      <section className="bg-white pt-20 md:pt-28 pb-20 md:pb-24 border-b border-stone-200">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <p className={EYEBROW}>Transparency pledge</p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-stone-900 mb-7 leading-[1.08]">
            Where your data lives,{' '}
            <span className="italic text-[#1b8af1] sm:block">and who handles it.</span>
          </h1>

          <p className="text-lg md:text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
            How Empath stores your entries, which providers process them, and what you control. Plain statements, and
            nothing we cannot back up.
          </p>
        </div>
      </section>

      {/* ============ 2. COMMITMENTS ============ */}
      <section className="py-24 bg-[#FAF9F6] border-b border-stone-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <p className={EYEBROW}>Our commitments</p>
            <h2 className={H2}>What we promise</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {commitments.map((item) => (
              <div key={item.title} className={`${CARD} bg-white`}>
                <span className="w-11 h-11 rounded-full bg-blue-50 flex items-center justify-center mb-5">
                  <item.icon className="w-5 h-5 text-[#1b8af1]" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold text-stone-900 mb-2">{item.title}</h3>
                <p className="text-stone-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 3. DATA JOURNEY ============ */}
      <section className="py-24 bg-white border-b border-stone-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <p className={EYEBROW}>Your data journey</p>
            <h2 className={H2}>From your words to your insights</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {journey.map((step, i) => (
              <div key={step.title} className={`${CARD} bg-[#FAF9F6]`}>
                <span className={STEP_LABEL}>Step {i + 1}</span>
                <h3 className="font-serif text-2xl font-medium text-stone-900 mb-3">{step.title}</h3>
                <p className="text-stone-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 4. PROVIDERS ============ */}
      <section className="py-24 bg-[#FAF9F6] border-b border-stone-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <p className={EYEBROW}>Current stack</p>
            <h2 className={H2}>Who processes your data</h2>
            <p className={SECTION_SUB}>The AI providers and hosting Empath runs on today.</p>
          </div>

          <div className="max-w-3xl mx-auto rounded-3xl border border-stone-200 bg-white shadow-soft divide-y divide-stone-200">
            {providers.map((provider) => (
              <div key={provider.name} className="p-6 md:px-8 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6">
                <div className="sm:w-56 flex-shrink-0">
                  <h3 className="font-semibold text-stone-900">{provider.name}</h3>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1b8af1] mt-1">{provider.role}</p>
                </div>
                <p className="text-stone-600 leading-relaxed">{provider.detail}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-stone-500 mt-6 max-w-2xl mx-auto">
            Entries sent through WhatsApp, Telegram, or a phone call also pass through those networks on their way to
            Empath.
          </p>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mt-14">
            {notClaimed.map((item) => (
              <div key={item.title} className="rounded-3xl border border-stone-200 bg-white p-7">
                <span className={STEP_LABEL}>What we do not claim</span>
                <h3 className="text-lg font-semibold text-stone-900 mb-2">{item.title}</h3>
                <p className="text-stone-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 5. YOUR CONTROL ============ */}
      <section className="py-24 bg-white border-b border-stone-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <p className={EYEBROW}>Your data, your control</p>
            <h2 className={H2}>Share it, take it back, delete it</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {controls.map((item) => (
              <div key={item.title} className={`${CARD} bg-[#FAF9F6]`}>
                <h3 className="text-lg font-semibold text-stone-900 mb-2">{item.title}</h3>
                <p className="text-stone-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <p className="text-stone-600 leading-relaxed max-w-3xl mx-auto mt-10 text-center">
            <span className="font-semibold text-stone-900">A note about shared entries.</span> A therapist may keep
            their own clinical notes about entries you shared with them. Unsharing or deleting removes their access in
            Empath immediately, but Empath cannot delete records a therapist has kept separately.
          </p>
        </div>
      </section>

      {/* ============ 6. RESPONSIBLE AI ============ */}
      <section className="py-24 bg-[#FAF9F6] border-b border-stone-200">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-medium text-center text-stone-900 mb-12 font-serif tracking-tight">
            How we use AI responsibly
          </h2>
          <div className="max-w-3xl mx-auto">
            {responsibleAI.map((item) => (
              <FAQItem key={item.q} question={item.q} answer={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ 7. CONTACT ============ */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className={H2}>Questions or concerns?</h2>
          <p className={`${SECTION_SUB} mb-9`}>
            Reach Div, Empath's founder, directly. If a security incident ever affects your data, we will notify you
            within 15 days.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-xl mx-auto">
            <a href={`mailto:${CONTACT_EMAIL}`} className={`${PRIMARY_BTN} flex-1`}>
              <Mail className="w-5 h-5" aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
            <button
              type="button"
              onClick={() => openSupportChat('Question about privacy and security: ')}
              className={`${SECONDARY_BTN} flex-1`}
            >
              <MessageSquare className="w-5 h-5 text-[#1b8af1]" aria-hidden="true" />
              Chat with us
            </button>
          </div>
        </div>
      </section>

      <TherapistFooter />
    </div>
  );
}
