import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import SEO from '../components/SEO';
import TherapistHeader from '../components/therapist/TherapistHeader';
import TherapistFooter from '../components/therapist/TherapistFooter';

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

const promises = [
  {
    title: 'Your data is encrypted',
    description: 'Everything you write or say is encrypted at rest and in transit.',
  },
  {
    title: 'We never train AI on your data',
    description: 'Your entries are never used to train AI models, and never sold to anyone.',
  },
  {
    title: 'You control who sees it',
    description: 'Nothing reaches a therapist unless you choose to share it, and you can take it back.',
  },
];

const privacyPoints = [
  {
    title: 'Personal means private',
    description:
      'Your journal is stored encrypted, with a separate key for each account, and travels over an encrypted connection. Empath reads your entries only to produce the insights you see.',
  },
  {
    title: 'You decide who has access',
    description:
      'By default your data is visible to no one else. If you connect Empath with your therapist, you choose which entries to share, and you can revoke access at any time.',
  },
  {
    title: 'Health data is opt-in',
    description:
      'Steps, sleep, and activity from Apple Health are only read if you allow it in your device settings, to help you see patterns alongside your mood. You can disconnect at any time.',
  },
];

const aiRules = [
  {
    title: 'Good AI is ethical',
    description: 'It respects human rights, diversity, and the people who use it. We put humans first.',
  },
  {
    title: 'Good AI is human-first',
    description: 'It helps people. It should never be used in place of them.',
  },
  {
    title: 'Good AI is trustworthy',
    description: "It respects its user's privacy. We have never sold your data and never will.",
  },
  {
    title: 'Good AI is accessible',
    description: 'No two people are the same. We are building for everyone.',
  },
  {
    title: 'Good AI is quality',
    description: 'Nobody needs another stiff, robotic assistant. It should sound like it understands you.',
  },
  {
    title: 'Good AI is useful',
    description: 'It should solve real problems in a meaningful, effective way.',
  },
  {
    title: 'Good AI is innovative',
    description: 'There is no point in rebuilding what exists. It should push what is possible.',
  },
  {
    title: 'Good AI is delightful',
    description: 'Poorly built AI features are everywhere. Using it should feel good.',
  },
  {
    title: 'Good AI is honest',
    description: 'It is transparent about what it can and cannot do.',
  },
  {
    title: 'Good AI is modern',
    description: 'It should help you based on the world as it is today.',
  },
];

export default function PledgePage() {
  return (
    <div className="flex-grow bg-[#FAF9F6]">
      <SEO
        title="Our Pledge | Empath"
        description="Empath's commitment to user privacy, mental health ethics, and responsible AI."
        path="/pledge"
      />

      <TherapistHeader />

      {/* ============ 1. HERO ============ */}
      <section className="bg-white pt-20 md:pt-28 pb-20 md:pb-24 border-b border-stone-200">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <p className={EYEBROW}>Our privacy pledge</p>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-stone-900 mb-7 leading-[1.08]">
            Privacy is a right,{' '}
            <span className="italic text-[#1b8af1] sm:block">not a privilege.</span>
          </h1>

          <p className="text-lg md:text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
            We built Empath with privacy as a core tenet. Our commitment is to you, and we value your trust above all
            else.
          </p>
        </div>
      </section>

      {/* ============ 2. SUMMARY ============ */}
      <section className="py-24 bg-[#FAF9F6] border-b border-stone-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <p className={EYEBROW}>The short version</p>
            <h2 className={H2}>Three promises</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {promises.map((promise, i) => (
              <div key={promise.title} className={`${CARD} bg-white`}>
                <span className={STEP_LABEL}>Promise {i + 1}</span>
                <h3 className="font-serif text-2xl font-medium text-stone-900 mb-3">{promise.title}</h3>
                <p className="text-stone-600 leading-relaxed">{promise.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 3. HOW WE PROTECT IT ============ */}
      <section className="py-24 bg-white border-b border-stone-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <p className={EYEBROW}>In practice</p>
            <h2 className={H2}>Your journal stays yours</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {privacyPoints.map((point) => (
              <div key={point.title} className={`${CARD} bg-[#FAF9F6]`}>
                <h3 className="text-lg font-semibold text-stone-900 mb-2">{point.title}</h3>
                <p className="text-stone-600 leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 4. AI RULES ============ */}
      <section className="py-24 bg-[#FAF9F6] border-b border-stone-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <p className={EYEBROW}>Responsible AI</p>
            <h2 className={H2}>The rules we follow for building Empath</h2>
          </div>

          <ol className="grid md:grid-cols-2 gap-x-12 max-w-5xl mx-auto">
            {aiRules.map((rule, i) => (
              <li key={rule.title} className="flex items-start gap-4 border-b border-stone-200 py-5">
                <span className="font-serif text-xl text-stone-400 w-7 flex-shrink-0">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-stone-900">{rule.title}</h3>
                  <p className="text-stone-600 leading-relaxed mt-1">{rule.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ 5. MORE DETAIL ============ */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className={H2}>Want the detail?</h2>
          <p className={`${SECTION_SUB} mb-9`}>
            The transparency page shows where your data lives and which providers process it. The privacy policy covers
            everything else.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-xl mx-auto">
            <Link to="/transparency" className={`${PRIMARY_BTN} flex-1`}>
              How your data is handled
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            <Link to="/privacy" className={`${SECONDARY_BTN} flex-1`}>
              Read the privacy policy
            </Link>
          </div>
        </div>
      </section>

      <TherapistFooter />
    </div>
  );
}
