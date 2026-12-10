import React, { useEffect, useState } from 'react';
import '../DncBrutal/DncBrutalStyles.css';
import DncWarliSprites from '../DncBrutal/DncWarliSprites.jsx';
import DncTickets from '../DncBrutal/DncTickets.jsx';
import DncFooter from '../DncBrutal/DncFooter.jsx';
import KonfhubCheckoutModal from '../DncBrutal/KonfhubCheckoutModal.jsx';
import { ArrowLeft, ArrowRight, Check, Download } from 'lucide-react';

const MANDATORY_REQUIREMENTS = [
  ['Participation & Entry', 'Individual participation only (no teams). Anyone who buys a .NET Conf 2026 Amravati ticket is eligible — ₹0 extra fee.'],
  ['IBM Bob', 'Must be used actively throughout the development process (planning, code, debugging, tests, or docs).'],
  ['Databricks', 'At least one Databricks technology must be meaningfully integrated into the functional solution.'],
  ['License', 'MIT License mandatory (standard LICENSE file committed at the repository root).'],
  ['Repository', 'Public GitHub repository accessible to organizers and judges prior to evaluation.'],
  ['Documentation', 'Clear README.md with project overview, architecture, and local setup instructions.'],
  ['Demonstration', 'Working end-to-end project demonstration (live presentation or recorded walkthrough).'],
  ['Originality', 'Project must be originally designed and developed solely by the participating individual.'],
];

const IBM_BOB_ACTIVITIES = [
  'Requirement analysis and project planning',
  'Code generation and feature implementation',
  'Debugging and code refactoring',
  'Test generation and validation',
  'Technical documentation and README authoring',
];

const DATABRICKS_TECH = [
  'Databricks Platform',
  'Apache Spark',
  'Delta Lake',
  'Databricks SQL',
  'MLflow',
  'Mosaic AI',
  'Unity Catalog',
  'Databricks Workflows',
];

const PROJECT_CATEGORIES = [
  '1. AI Applications and Agents',
  '2. Data Engineering and Analytics',
  '3. Developer Productivity Tools',
  '4. Automation and Workflow Solutions',
  '5. Smart City and Social Impact',
  '6. Education and Learning Technologies',
  '7. Business Intelligence and Decision Support',
];

const JUDGING_CRITERIA = [
  ['Problem-solving and innovation', 15],
  ['Technical implementation', 20],
  ['IBM Bob utilization', 15],
  ['Databricks integration', 20],
  ['Open-source quality', 15],
  ['Documentation and architecture', 5],
  ['Demo and presentation', 10],
];

const PRIZE_TIERS = [
  ['First Prize', '₹5,000', '₹3,000 cash + ₹2,000 worth of prizes'],
  ['Second Prize', '₹4,000', '₹2,000 cash + ₹2,000 worth of prizes'],
  ['Third Prize', '₹3,000', '₹1,000 cash + ₹2,000 worth of prizes'],
];

const SUBMISSION_EVIDENCE = [
  'Public GitHub repository URL',
  'IBM Bob development workflow explanation & screenshots/logs',
  'Databricks architecture and integration explanation',
  'Screenshot or video demonstrating Databricks functionality in action',
  'MIT License verification (LICENSE file in repo root)',
  'Working project demonstration',
];

export const OpenSourceChallengePage = ({ onBack }) => {
  const [selectedTicket, setSelectedTicket] = useState(null);

  useEffect(() => {
    const originalTitle = document.title;
    document.title = 'Open Source Challenge Guidelines | .NET Conf 2026 Amravati';

    if (window.location.hash === '#challenge-register') {
      setTimeout(() => {
        const el = document.getElementById('challenge-register');
        if (el) {
          const y = el.getBoundingClientRect().top + window.pageYOffset;
          window.scrollTo({ top: Math.max(0, y - 90), behavior: 'smooth' });
        }
      }, 150);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    return () => {
      document.title = originalTitle;
    };
  }, []);

  useEffect(() => {
    if (!selectedTicket) return;
    const orig = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedTicket(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = orig;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedTicket]);

  const handleGoBack = () => {
    if (onBack) {
      onBack();
    } else {
      window.history.pushState({}, '', '/');
      window.location.pathname = '/';
    }
  };

  const handleScrollToRegister = (e) => {
    e.preventDefault();
    const el = document.getElementById('challenge-register');
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: Math.max(0, y - 90), behavior: 'smooth' });
    }
  };

  const handleNavigateRoute = (e, path) => {
    e.preventDefault();
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="dnc-fest-canvas oss-page min-h-screen text-[#120838] font-sans selection:bg-[#512BD4] selection:text-white">
      <div className="grain-overlay" aria-hidden="true"></div>
      <DncWarliSprites />

      {/* Top Sticky Bar */}
      <div className="oss-topbar sticky top-0 z-50 bg-[#FAF8F5]/90 backdrop-blur-md border-b-2 border-black/10 px-4 sm:px-6 lg:px-10 py-3">
        <div className="oss-container w-full max-w-[1200px] mx-auto flex items-center justify-between gap-2 sm:gap-3">
          <button
            type="button"
            onClick={handleGoBack}
            className="btn btn--gold btn--sm oss-btn-back cursor-pointer inline-flex items-center gap-1.5 sm:gap-2"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span className="oss-back-full">Back to .NET Conf 2026</span>
            <span className="oss-back-short">Back</span>
          </button>

          <div className="oss-topbar-actions flex items-center gap-2 shrink-0">
            <a
              href="/open-source-challenge-guidelines.pdf"
              download="NET-Conf-Amravati-Open-Source-Challenge-Guidelines.pdf"
              className="btn btn--ghost btn--sm inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>PDF</span>
            </a>

            <a
              href="#challenge-register"
              onClick={handleScrollToRegister}
              className="btn btn--primary btn--sm inline-flex items-center gap-1.5"
            >
              <span>Register Now</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>

      <main id="main">
        {/* 1. HERO */}
        <section
          className="section band--gradient-space oss-hero"
          style={{ paddingTop: 'clamp(2.25rem, 4vw, 3.25rem)', paddingBottom: '2.25rem' }}
        >
          <div className="oss-container w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
            <p className="eyebrow">STACK TRACE Zone &middot; Official Guidelines</p>
            <h1 className="h-sec" style={{ marginBottom: '0.75rem' }}>
              Open Source Challenge
              <br />
              <span style={{ color: 'var(--purple)' }}>.NET Conf 2026 Amravati</span>
            </h1>
            <p className="lede" style={{ maxWidth: '48rem' }}>
              An <strong>individual-only</strong>, technology-focused open-source competition with{' '}
              <strong>no restriction on the problem statement</strong>.{' '}
              <strong>Anyone who buys a conference ticket is eligible with no extra fee</strong>{' '}
              &mdash; build any useful solution with <strong>IBM Bob</strong> and{' '}
              <strong>Databricks</strong> and release it under the <strong>MIT License</strong>.
            </p>

            <div className="oss-hero-chips flex flex-wrap items-center gap-2.5 mt-4 font-mono text-xs">
              <span className="bg-white px-3 py-1.5 rounded border border-black/30">
                Individual Only &middot; ₹0 Extra Fee
              </span>
              <span className="bg-[#FEF3C7] text-[#120838] font-bold px-3 py-1.5 rounded border border-black/30">
                Prize Pool: ₹12,000
              </span>
              <span className="bg-[#EDE9FE] text-[#512BD4] font-bold px-3 py-1.5 rounded border border-black/30">
                IBM Bob + Databricks + MIT License
              </span>
            </div>
          </div>
        </section>

        {/* 2. KONFHUB REGISTRATION SECTION FIRST */}
        <DncTickets
          sectionId="challenge-register"
          bandClass="band--purple"
          hideSoldOut={true}
          eyebrowText="KonfHub Registration · Individual Challenge Entry Included"
          headingNode={
            <>
              Register Now.
              <br />
              Join the Challenge.
            </>
          }
          ledeText="Book your .NET Conf 2026 Amravati delegate pass via KonfHub below. Anyone who purchases a ticket is automatically eligible with no extra fee."
          onOpenCheckout={(tier) => setSelectedTicket(tier)}
        />

        {/* 3. BALANCED CHALLENGE GUIDELINES */}
        <section className="section band--sun oss-guidelines-section" style={{ paddingTop: '3rem', paddingBottom: '4rem' }}>
          <div className="oss-container w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
            <div>
              <p className="eyebrow">Challenge Guidelines &amp; Verification</p>
              <h2 className="h-sec" style={{ marginBottom: 0 }}>
                Eligibility, Rules &amp; Judging.
              </h2>
            </div>

            {/* Section 1: Mandatory Eligibility & Requirements */}
            <div className="oss-card bg-white border-2 border-[#120838] rounded-2xl p-5 sm:p-7 shadow-[5px_5px_0px_#120838]">
              <h3 className="font-display font-black text-xl text-[#120838] mb-2">
                1. Mandatory Eligibility &amp; Requirements
              </h3>
              <p className="text-sm text-stone-700 mb-4">
                Every participating project must satisfy all eight requirements below. Both
                mandatory technologies (<strong>IBM Bob</strong> and <strong>Databricks</strong>)
                are verified on a strict <strong>Pass / Fail</strong> basis &mdash; failing either
                results in automatic disqualification regardless of score.
              </p>

              <div className="overflow-x-auto rounded-xl border border-black/25">
                <table className="oss-req-table w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#120838] text-white font-mono text-[11px] uppercase tracking-wider">
                      <th className="oss-req-col py-2.5 px-4 w-48">Requirement</th>
                      <th className="py-2.5 px-4">Condition</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MANDATORY_REQUIREMENTS.map(([req, cond], i) => (
                      <tr key={req} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FAF8FF]'}>
                        <td className="py-2.5 px-4 font-bold text-[#120838] border-t border-black/10 align-top">
                          {req}
                        </td>
                        <td className="py-2.5 px-4 text-stone-700 border-t border-black/10">
                          {cond}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Section 2: IBM Bob, Databricks & Categories */}
            <div className="oss-card bg-white border-2 border-[#120838] rounded-2xl p-5 sm:p-7 shadow-[5px_5px_0px_#512BD4] space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-display font-black text-lg text-[#120838] mb-2">
                    2. IBM Bob Usage
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-700 mb-3">
                    Participants must demonstrate real IBM Bob usage across actual development
                    activities, backed by a short explanation and screenshots/workflow proof:
                  </p>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-stone-700">
                    {IBM_BOB_ACTIVITIES.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#512BD4] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display font-black text-lg text-[#120838] mb-2">
                    3. Databricks Integration
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-700 mb-3">
                    Solutions must meaningfully integrate at least one Databricks technology into
                    working code (mentioning Databricks in the README alone does not qualify):
                  </p>
                  <div className="oss-databricks-grid grid grid-cols-2 gap-2 font-mono text-xs font-bold text-[#14532D]">
                    {DATABRICKS_TECH.map((tech) => (
                      <div
                        key={tech}
                        className="px-2.5 py-2 rounded bg-[#F0FDF4] border border-[#16A34A]/40"
                      >
                        {tech}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <hr className="border-black/10" />

              <div>
                <h3 className="font-display font-black text-lg text-[#120838] mb-2">
                  4. Eligible Project Categories (Open Problem Statement)
                </h3>
                <p className="text-xs sm:text-sm text-stone-700 mb-3">
                  Build any useful solution across these categories with no fixed problem-statement
                  restriction:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs sm:text-sm font-semibold text-[#120838]">
                  {PROJECT_CATEGORIES.map((cat) => (
                    <div key={cat} className="px-3 py-2 rounded bg-[#FAF8FF] border border-black/15">
                      {cat}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Section 3: Judging Criteria & Prizes */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="oss-card lg:col-span-7 bg-white border-2 border-[#120838] rounded-2xl p-5 sm:p-7 shadow-[5px_5px_0px_#120838]">
                <h3 className="font-display font-black text-lg text-[#120838] mb-3">
                  5. Judging Criteria (100 Points + Pass/Fail Gate)
                </h3>
                <div className="overflow-x-auto rounded-xl border border-black/20">
                  <table className="oss-judge-table w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#512BD4] text-white font-mono text-[11px] uppercase">
                        <th className="py-2.5 px-4">Evaluation</th>
                        <th className="py-2.5 px-4 text-right">Points</th>
                      </tr>
                    </thead>
                    <tbody>
                      {JUDGING_CRITERIA.map(([label, pts], i) => (
                        <tr key={label} className={i % 2 === 0 ? 'bg-white' : 'bg-[#FAF8FF]'}>
                          <td className="py-2 px-4 text-[#120838] font-medium border-t border-black/10">
                            {label}
                          </td>
                          <td className="py-2 px-4 text-right font-mono font-bold text-[#512BD4] border-t border-black/10">
                            {pts}
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-[#FEF3C7] border-t border-black/25 font-bold">
                        <td className="py-2.5 px-4 text-[#120838]">Total Score</td>
                        <td className="py-2.5 px-4 text-right font-mono text-[#120838]">100</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="oss-card lg:col-span-5 bg-white border-2 border-[#120838] rounded-2xl p-5 sm:p-7 shadow-[5px_5px_0px_#D97706] flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-black text-lg text-[#120838] mb-3">
                    6. Prize Distribution (₹12,000 Total)
                  </h3>
                  <div className="space-y-2.5">
                    {PRIZE_TIERS.map(([tier, amount, breakdown]) => (
                      <div
                        key={tier}
                        className="oss-prize-row p-3 rounded-xl bg-[#FFFDF5] border border-black/20 flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-bold text-sm text-[#120838]">{tier}</div>
                          <div className="text-xs text-stone-600">{breakdown}</div>
                        </div>
                        <div className="oss-prize-amount font-mono font-black text-lg text-[#D97706] shrink-0">
                          {amount}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-black/10 flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-bold text-[#120838]">
                  <span>TOTAL PRIZE POOL: ₹12,000 (INDIVIDUAL)</span>
                  <span className="text-[#512BD4]">OSS SWAGS COMING SOON</span>
                </div>
              </div>
            </div>

            {/* Section 4: Evidence-Based Verification */}
            <div className="oss-card bg-white border-2 border-[#120838] rounded-2xl p-5 sm:p-7 shadow-[5px_5px_0px_#512BD4]">
              <h3 className="font-display font-black text-lg text-[#120838] mb-2">
                7. Required Submission &amp; Evidence Verification
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 mb-4">
                Every submission must include all six verification documents below:
              </p>

              <div className="oss-evidence-grid grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5 text-xs sm:text-sm text-[#120838]">
                {SUBMISSION_EVIDENCE.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[#FAF8FF] border border-black/15"
                  >
                    <span className="font-mono text-xs font-black text-[#512BD4] shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="oss-footer-bar pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-3">
                <div className="oss-footer-actions flex flex-wrap items-center gap-2.5">
                  <a
                    href="/open-source-challenge-guidelines.pdf"
                    download="NET-Conf-Amravati-Open-Source-Challenge-Guidelines.pdf"
                    className="btn btn--primary btn--sm inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Guidelines PDF</span>
                  </a>
                  <a
                    href="#challenge-register"
                    onClick={handleScrollToRegister}
                    className="btn btn--gold btn--sm inline-flex items-center gap-1.5"
                  >
                    <span>Register Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="oss-footer-links flex flex-wrap items-center gap-4 text-xs font-mono">
                  <a
                    href="/code-of-conduct"
                    onClick={(e) => handleNavigateRoute(e, '/code-of-conduct')}
                    className="underline text-stone-600 hover:text-[#512BD4]"
                  >
                    Code of Conduct
                  </a>
                  <a
                    href="mailto:dotnetconfamt@prpotepatilengg.ac.in?subject=Open%20Source%20Challenge"
                    className="underline text-stone-600 hover:text-[#512BD4]"
                  >
                    dotnetconfamt@prpotepatilengg.ac.in
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <DncFooter />

      <KonfhubCheckoutModal
        isOpen={Boolean(selectedTicket)}
        onClose={() => setSelectedTicket(null)}
        selectedTicketId={selectedTicket?.id || null}
        selectedTicket={selectedTicket}
      />
    </div>
  );
};

export default OpenSourceChallengePage;
