import React, { useEffect, useState } from 'react';
import '../DncBrutal/DncBrutalStyles.css';
import DncWarliSprites from '../DncBrutal/DncWarliSprites.jsx';
import DncTickets from '../DncBrutal/DncTickets.jsx';
import DncFooter from '../DncBrutal/DncFooter.jsx';
import KonfhubCheckoutModal from '../DncBrutal/KonfhubCheckoutModal.jsx';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Database,
  Download,
  Eye,
  FileCheck2,
  FileText,
  FolderGit2,
  Layers,
  MapPin,
  Scale,
  ShieldAlert,
  Terminal,
  Trophy,
  XCircle,
} from 'lucide-react';
import { scrollToSection } from '../../utils/sectionRouter.js';

const MANDATORY_REQUIREMENTS = [
  {
    requirement: 'Participation & Entry',
    condition:
      'Individual participation only (no teams). Open to anyone who buys a .NET Conf 2026 Amravati ticket — no extra fee.',
  },
  {
    requirement: 'IBM Bob',
    condition: 'Must be used actively throughout the software development process (not merely cited).',
  },
  {
    requirement: 'Databricks',
    condition: 'At least one Databricks technology must be meaningfully integrated into the solution.',
  },
  {
    requirement: 'License',
    condition: 'MIT License mandatory (standard LICENSE file committed at the repository root).',
  },
  {
    requirement: 'Repository',
    condition: 'Public GitHub repository accessible to organizers and judges prior to evaluation.',
  },
  {
    requirement: 'Documentation',
    condition: 'Clear README.md with architecture overview, prerequisites, and setup instructions.',
  },
  {
    requirement: 'Demonstration',
    condition: 'Working end-to-end project demonstration (live walkthrough and/or demo video).',
  },
  {
    requirement: 'Originality',
    condition: 'Project must be originally designed and developed solely by the participating individual.',
  },
];

const IBM_BOB_ACTIVITIES = [
  {
    title: 'Requirement Analysis & Project Planning',
    desc: 'Breaking down problem scopes, user flows, technical milestones, and module design.',
  },
  {
    title: 'Code Generation & Implementation',
    desc: 'Authoring core application modules, APIs, backend services, data jobs, or UI workflows.',
  },
  {
    title: 'Debugging & Refactoring',
    desc: 'Diagnosing defects, resolving edge cases, and improving code cleanliness and modularity.',
  },
  {
    title: 'Test Generation',
    desc: 'Creating unit, integration, or pipeline validation tests for critical functionality.',
  },
  {
    title: 'Technical Documentation',
    desc: 'Drafting architecture summaries, API guides, and clear local setup instructions.',
  },
];

const DATABRICKS_TECHNOLOGIES = [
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
  { num: '01', name: 'AI Applications and Agents' },
  { num: '02', name: 'Data Engineering and Analytics' },
  { num: '03', name: 'Developer Productivity Tools' },
  { num: '04', name: 'Automation and Workflow Solutions' },
  { num: '05', name: 'Smart City and Social Impact' },
  { num: '06', name: 'Education and Learning Technologies' },
  { num: '07', name: 'Business Intelligence and Decision Support' },
];

const JUDGING_CRITERIA = [
  {
    criterion: 'Problem-solving and innovation',
    focus: 'Clarity of real-world problem, originality of approach, and practical impact.',
    points: 15,
  },
  {
    criterion: 'Technical implementation',
    focus: 'Engineering execution, architectural soundness, reliability, and functionality.',
    points: 20,
  },
  {
    criterion: 'IBM Bob utilization',
    focus: 'Depth, authenticity, and verifiable evidence of IBM Bob across the build lifecycle.',
    points: 15,
  },
  {
    criterion: 'Databricks integration',
    focus: 'Meaningful, working integration of Databricks technology inside the core solution.',
    points: 20,
  },
  {
    criterion: 'Open-source quality',
    focus: 'MIT License compliance, clean repository structure, modularity, and reusability.',
    points: 15,
  },
  {
    criterion: 'Documentation and architecture',
    focus: 'Clear README, setup steps, architecture explanation, and configuration clarity.',
    points: 5,
  },
  {
    criterion: 'Demo and presentation',
    focus: 'Clarity of live/recorded demonstration, storytelling, and technical Q&A readiness.',
    points: 10,
  },
];

const PRIZE_TIERS = [
  {
    place: 'First Prize',
    total: '₹5,000',
    breakdown: '₹3,000 cash + ₹2,000 worth of prizes',
    bg: '#FEF3C7',
    accent: '#D97706',
  },
  {
    place: 'Second Prize',
    total: '₹4,000',
    breakdown: '₹2,000 cash + ₹2,000 worth of prizes',
    bg: '#F3F0FF',
    accent: '#512BD4',
  },
  {
    place: 'Third Prize',
    total: '₹3,000',
    breakdown: '₹1,000 cash + ₹2,000 worth of prizes',
    bg: '#F0FDF4',
    accent: '#15803D',
  },
];

const VERIFICATION_ITEMS = [
  {
    id: 'repo-url',
    title: 'Public GitHub Repository URL',
    desc: 'Publicly accessible GitHub repository containing full source code, commit history, and setup README.',
  },
  {
    id: 'bob-evidence',
    title: 'IBM Bob Development Workflow Evidence',
    desc: 'Concise written explanation plus screenshots or workflow logs showing IBM Bob used during development.',
  },
  {
    id: 'db-arch',
    title: 'Databricks Architecture & Integration Explanation',
    desc: 'Clear technical summary detailing which Databricks technology is used and how it powers the system.',
  },
  {
    id: 'db-proof',
    title: 'Databricks Functionality Proof',
    desc: 'Screenshots or a short video demonstrating the Databricks component running in practice.',
  },
  {
    id: 'mit-license',
    title: 'MIT License Verification',
    desc: 'Valid MIT LICENSE file present at the root of the public GitHub repository.',
  },
  {
    id: 'working-demo',
    title: 'Working Project Demonstration',
    desc: 'Live walkthrough or recorded demonstration proving end-to-end working functionality.',
  },
];

export const OpenSourceChallengePage = ({ onBack }) => {
  const [checkedItems, setCheckedItems] = useState({});
  const [selectedTicket, setSelectedTicket] = useState(null);

  useEffect(() => {
    const originalTitle = document.title;
    document.title = 'Open Source Challenge Guidelines (STACK TRACE) | .NET Conf 2026 Amravati';

    if (window.location.hash === '#challenge-register') {
      setTimeout(() => {
        const el = document.getElementById('challenge-register');
        if (el) {
          const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
          window.scrollTo({
            top: Math.max(0, elementPosition - 90),
            behavior: 'smooth',
          });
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

  const handleNavigateRoute = (e, path) => {
    e.preventDefault();
    if (path === '/zones') {
      if (onBack) onBack();
      setTimeout(() => scrollToSection('/zones', true), 120);
      return;
    }
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToId = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 90;
      const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: Math.max(0, elementPosition - navOffset),
        behavior: 'smooth',
      });
    }
  };

  const toggleChecklistItem = (id) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const completedCount = VERIFICATION_ITEMS.filter((item) => checkedItems[item.id]).length;

  return (
    <div className="dnc-fest-canvas min-h-screen text-[#120838] font-sans selection:bg-[#512BD4] selection:text-white">
      <div className="grain-overlay" aria-hidden="true"></div>
      <DncWarliSprites />

      {/* 1. TOP STICKY BAR */}
      <div className="sticky top-0 z-50 bg-[#FAF8F5]/90 backdrop-blur-md border-b-2 border-black/10 px-4 sm:px-6 lg:px-10 py-3">
        <div className="w-full max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleGoBack}
            className="btn btn--gold btn--sm cursor-pointer inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to .NET Conf 2026</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <a
              href="/open-source-challenge-guidelines.pdf"
              download="NET-Conf-Amravati-Open-Source-Challenge-Guidelines.pdf"
              className="btn btn--ghost btn--sm cursor-pointer inline-flex items-center gap-1.5"
              title="Download Official Guidelines PDF"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <a
              href="#challenge-register"
              onClick={(e) => handleScrollToId(e, 'challenge-register')}
              className="btn btn--primary btn--sm cursor-pointer inline-flex items-center gap-1.5"
            >
              <span>Register Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* 2. MAIN DOCUMENT FLOW */}
      <main id="main">
        {/* HERO SECTION */}
        <section
          className="section band--gradient-space"
          style={{ paddingTop: 'clamp(2.5rem, 5vw, 4rem)', paddingBottom: '2.5rem' }}
        >
          <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="sechead sechead--split" style={{ alignItems: 'flex-start' }}>
              <div>
                <p className="eyebrow">
                  <BookOpen className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>STACK TRACE Zone · Official Participant Guidelines</span>
                </p>
                <h1 className="h-sec">
                  Open Source Challenge
                  <br />
                  <span style={{ color: 'var(--purple)' }}>.NET Conf 2026 Amravati</span>
                </h1>
              </div>
              <p className="lede">
                An <strong>individual-only</strong> open-source engineering challenge hosted inside
                the <strong>STACK TRACE Zone</strong>.{' '}
                <strong>
                  Anyone who purchases a .NET Conf 2026 Amravati ticket is eligible at no extra fee
                </strong>{' '}
                &mdash; build any useful solution with <strong>IBM Bob</strong> and{' '}
                <strong>Databricks</strong> under the <strong>MIT License</strong>.
              </p>
            </div>

            {/* Metadata Strip */}
            <div className="flex flex-wrap items-center gap-3 mt-4 pt-2 font-mono text-xs text-stone-700">
              <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded border border-black/30 shadow-[1px_1px_0px_#120838]">
                <MapPin className="w-3.5 h-3.5 text-[#512BD4]" />
                Zone: STACK TRACE · PRPCEM, Amravati (Jan 2–3, 2027)
              </span>
              <span className="flex items-center gap-1.5 bg-[#DCFCE7] text-[#15803D] font-bold px-3 py-1.5 rounded border border-black/40 shadow-[1px_1px_0px_#120838]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D]" />
                Individual Only · Any Ticket Holder · No Extra Fee
              </span>
              <span className="flex items-center gap-1.5 bg-[#FEF3C7] text-[#120838] font-bold px-3 py-1.5 rounded border border-black/40 shadow-[1px_1px_0px_#120838]">
                <Trophy className="w-3.5 h-3.5 text-[#D97706]" />
                Prize Pool: ₹12,000 (₹5,000 · ₹4,000 · ₹3,000)
              </span>
              <span className="flex items-center gap-1.5 bg-[#EDE9FE] text-[#512BD4] font-bold px-3 py-1.5 rounded border border-black/40 shadow-[1px_1px_0px_#120838]">
                <FileCheck2 className="w-3.5 h-3.5 text-[#512BD4]" />
                Mandatory: IBM Bob + Databricks + MIT License
              </span>
            </div>
          </div>
        </section>

        {/* DOCUMENT BODY WITH STICKY SIDEBAR */}
        <section className="section band--sun" style={{ paddingTop: '2.5rem', paddingBottom: '4rem' }}>
          <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Sticky Sidebar TOC (3 Cols) */}
              <aside className="lg:col-span-3 sticky top-20 hidden lg:block space-y-4">
                <div className="sticker" style={{ background: '#FFFFFF', padding: '1.25rem' }}>
                  <p className="eyebrow" style={{ fontSize: '.72rem', marginBottom: '.65rem' }}>
                    Guideline Sections
                  </p>
                  <nav className="space-y-1.5 font-sans text-xs font-bold" aria-label="Guideline Sections">
                    <a
                      href="#mandatory"
                      onClick={(e) => handleScrollToId(e, 'mandatory')}
                      className="block p-2 rounded hover:bg-[#FAF8FF] text-stone-700 hover:text-[#512BD4] transition-colors border border-transparent hover:border-black/20"
                    >
                      1. Mandatory Requirements
                    </a>
                    <a
                      href="#ibm-bob"
                      onClick={(e) => handleScrollToId(e, 'ibm-bob')}
                      className="block p-2 rounded hover:bg-[#FAF8FF] text-stone-700 hover:text-[#512BD4] transition-colors border border-transparent hover:border-black/20"
                    >
                      2. IBM Bob Usage Guide
                    </a>
                    <a
                      href="#databricks"
                      onClick={(e) => handleScrollToId(e, 'databricks')}
                      className="block p-2 rounded hover:bg-[#FAF8FF] text-stone-700 hover:text-[#512BD4] transition-colors border border-transparent hover:border-black/20"
                    >
                      3. Databricks Integration
                    </a>
                    <a
                      href="#categories"
                      onClick={(e) => handleScrollToId(e, 'categories')}
                      className="block p-2 rounded hover:bg-[#FAF8FF] text-stone-700 hover:text-[#512BD4] transition-colors border border-transparent hover:border-black/20"
                    >
                      4. Project Categories
                    </a>
                    <a
                      href="#judging"
                      onClick={(e) => handleScrollToId(e, 'judging')}
                      className="block p-2 rounded hover:bg-[#FAF8FF] text-stone-700 hover:text-[#512BD4] transition-colors border border-transparent hover:border-black/20"
                    >
                      5. Judging Criteria (100 Pts)
                    </a>
                    <a
                      href="#prizes"
                      onClick={(e) => handleScrollToId(e, 'prizes')}
                      className="block p-2 rounded hover:bg-[#FEF3C7] text-stone-900 transition-colors border border-transparent hover:border-black/20"
                    >
                      6. Prize Distribution (₹12,000)
                    </a>
                    <a
                      href="#verification"
                      onClick={(e) => handleScrollToId(e, 'verification')}
                      className="block p-2 rounded hover:bg-[#FAF8FF] text-stone-700 hover:text-[#512BD4] transition-colors border border-transparent hover:border-black/20"
                    >
                      7. Evidence Verification &amp; Rules
                    </a>
                    <a
                      href="#challenge-register"
                      onClick={(e) => handleScrollToId(e, 'challenge-register')}
                      className="block p-2 rounded bg-[#EDE9FE] hover:bg-[#512BD4] text-[#512BD4] hover:text-white transition-colors border border-black/20"
                    >
                      8. Register Now (KonfHub)
                    </a>
                  </nav>
                </div>

                {/* Participant Handout Download Card */}
                <div
                  className="sticker"
                  style={{ background: '#FEF3C7', padding: '1.25rem', borderColor: '#120838' }}
                >
                  <div className="flex items-center gap-2 mb-2 font-mono text-xs font-black uppercase text-[#120838]">
                    <FileText className="w-4 h-4 text-[#D97706]" />
                    <span>Registration Handout</span>
                  </div>
                  <p className="font-sans text-xs text-stone-800 mb-3 leading-relaxed">
                    Download the official 2-page PDF participant guideline handbook. Included with
                    any conference ticket &mdash; individual participation only, ₹0 extra fee.
                  </p>
                  <a
                    href="#challenge-register"
                    onClick={(e) => handleScrollToId(e, 'challenge-register')}
                    className="btn btn--primary btn--sm w-full text-center mb-2"
                    style={{ justifyContent: 'center' }}
                  >
                    <span>Register Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="/open-source-challenge-guidelines.pdf"
                    download="NET-Conf-Amravati-Open-Source-Challenge-Guidelines.pdf"
                    className="btn btn--ghost btn--sm w-full text-center mb-2"
                    style={{ justifyContent: 'center', background: '#FFFFFF' }}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Official PDF</span>
                  </a>
                  <a
                    href="mailto:dotnetconfamt@prpotepatilengg.ac.in?subject=Open%20Source%20Challenge%20Query%20-%20.NET%20Conf%202026"
                    className="btn btn--ghost btn--sm w-full text-center"
                    style={{ justifyContent: 'center', background: '#FFFFFF' }}
                  >
                    <span>Ask Challenge Desk</span>
                  </a>
                </div>
              </aside>

              {/* Main Content Column (9 Cols) */}
              <div className="lg:col-span-9 space-y-6">
                {/* Mobile Quick Jump Bar */}
                <div
                  className="lg:hidden sticker overflow-x-auto"
                  style={{ background: '#FFFFFF', padding: '.75rem' }}
                >
                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold whitespace-nowrap min-w-max">
                    <span className="text-[#512BD4] uppercase flex items-center gap-1 mr-1">
                      <Eye className="w-3.5 h-3.5" />
                      <span>JUMP:</span>
                    </span>
                    <a
                      href="#mandatory"
                      onClick={(e) => handleScrollToId(e, 'mandatory')}
                      className="px-2 py-1 bg-stone-100 hover:bg-[#512BD4] hover:text-white rounded border border-black/30"
                    >
                      1. Mandatory
                    </a>
                    <a
                      href="#ibm-bob"
                      onClick={(e) => handleScrollToId(e, 'ibm-bob')}
                      className="px-2 py-1 bg-stone-100 hover:bg-[#512BD4] hover:text-white rounded border border-black/30"
                    >
                      2. IBM Bob
                    </a>
                    <a
                      href="#databricks"
                      onClick={(e) => handleScrollToId(e, 'databricks')}
                      className="px-2 py-1 bg-stone-100 hover:bg-[#512BD4] hover:text-white rounded border border-black/30"
                    >
                      3. Databricks
                    </a>
                    <a
                      href="#categories"
                      onClick={(e) => handleScrollToId(e, 'categories')}
                      className="px-2 py-1 bg-stone-100 hover:bg-[#512BD4] hover:text-white rounded border border-black/30"
                    >
                      4. Categories
                    </a>
                    <a
                      href="#judging"
                      onClick={(e) => handleScrollToId(e, 'judging')}
                      className="px-2 py-1 bg-stone-100 hover:bg-[#512BD4] hover:text-white rounded border border-black/30"
                    >
                      5. Judging
                    </a>
                    <a
                      href="#prizes"
                      onClick={(e) => handleScrollToId(e, 'prizes')}
                      className="px-2 py-1 bg-[#FEF3C7] rounded border border-black/40"
                    >
                      6. Prizes
                    </a>
                    <a
                      href="#verification"
                      onClick={(e) => handleScrollToId(e, 'verification')}
                      className="px-2 py-1 bg-stone-100 hover:bg-[#512BD4] hover:text-white rounded border border-black/30"
                    >
                      7. Verification
                    </a>
                    <a
                      href="#challenge-register"
                      onClick={(e) => handleScrollToId(e, 'challenge-register')}
                      className="px-2 py-1 bg-[#512BD4] text-white rounded border border-black"
                    >
                      Register Now
                    </a>
                  </div>
                </div>

                {/* Section 1: Mandatory Eligibility & Technology Requirements */}
                <section
                  id="mandatory"
                  className="sticker"
                  style={{ background: '#FFFFFF', padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded bg-[#EDE9FE] border border-black flex items-center justify-center text-[#512BD4] font-black shadow-[2px_2px_0px_#120838]">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <h2 className="h-sub" style={{ fontSize: '1.4rem' }}>
                      1. Mandatory Eligibility &amp; Technology Requirements
                    </h2>
                  </div>

                  <p className="font-sans text-stone-800 text-sm leading-relaxed mb-4">
                    Participation is strictly <strong>individual</strong> and included at{' '}
                    <strong>no extra fee</strong> for anyone holding a .NET Conf 2026 Amravati
                    ticket. Every participating project must satisfy all eight requirements below:
                  </p>

                  <div className="overflow-x-auto rounded-xl border-2 border-[#120838] shadow-[3px_3px_0px_#120838] mb-4">
                    <table className="w-full text-left border-collapse font-sans text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[#120838] text-white font-mono uppercase text-[11px] tracking-wider">
                          <th className="py-3 px-4 w-44">Requirement</th>
                          <th className="py-3 px-4">Mandatory Condition</th>
                        </tr>
                      </thead>
                      <tbody>
                        {MANDATORY_REQUIREMENTS.map((row, idx) => (
                          <tr
                            key={row.requirement}
                            className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF8FF]'}
                          >
                            <td className="py-3 px-4 font-bold text-[#120838] border-t border-black/10 align-top">
                              {row.requirement}
                            </td>
                            <td className="py-3 px-4 text-stone-700 border-t border-black/10 leading-relaxed">
                              {row.condition}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="p-4 bg-[#FEF3C7] border-2 border-[#D97706] rounded-xl flex items-start gap-3">
                    <ShieldAlert className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                    <p className="font-sans text-xs sm:text-sm text-[#120838] leading-relaxed">
                      <strong>Mandatory Pass / Fail Verification Gate:</strong> Both mandatory
                      technology requirements (<strong>IBM Bob</strong> and{' '}
                      <strong>Databricks</strong>) undergo an independent Pass/Fail check before
                      scoring. Any project that fails either requirement will be disqualified
                      regardless of its total numerical score out of 100.
                    </p>
                  </div>
                </section>

                {/* Section 2: IBM Bob Usage */}
                <section
                  id="ibm-bob"
                  className="sticker"
                  style={{ background: '#FFFFFF', padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded bg-[#E0F2FE] border border-black flex items-center justify-center text-[#0284C7] font-black shadow-[2px_2px_0px_#120838]">
                      <Terminal className="w-5 h-5" />
                    </div>
                    <h2 className="h-sub" style={{ fontSize: '1.4rem' }}>
                      2. IBM Bob Usage Guidelines
                    </h2>
                  </div>

                  <p className="font-sans text-stone-800 text-sm leading-relaxed mb-4">
                    Participants must demonstrate how <strong>IBM Bob</strong> was genuinely used
                    throughout real development activities &mdash; not merely listed in project
                    descriptions. Examples of qualifying activities include:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                    {IBM_BOB_ACTIVITIES.map((act) => (
                      <div
                        key={act.title}
                        className="p-3.5 rounded-xl bg-[#FAF8FF] border border-black/25 shadow-[2px_2px_0px_#120838]"
                      >
                        <h3 className="font-sans font-bold text-sm text-[#120838] mb-1">
                          {act.title}
                        </h3>
                        <p className="font-sans text-xs text-stone-700 leading-relaxed">
                          {act.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="p-3.5 bg-[#EFF6FF] border border-[#0284C7]/50 rounded-xl font-sans text-xs sm:text-sm text-[#120838]">
                    <strong>Required Evidence:</strong> Participants must submit a short written
                    explanation accompanied by screenshots, prompt/session outputs, or workflow
                    evidence showing IBM Bob actively assisting development.
                  </div>
                </section>

                {/* Section 3: Databricks Integration */}
                <section
                  id="databricks"
                  className="sticker"
                  style={{ background: '#FFFFFF', padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded bg-[#DCFCE7] border border-black flex items-center justify-center text-[#15803D] font-black shadow-[2px_2px_0px_#120838]">
                      <Database className="w-5 h-5" />
                    </div>
                    <h2 className="h-sub" style={{ fontSize: '1.4rem' }}>
                      3. Databricks Technology Integration
                    </h2>
                  </div>

                  <p className="font-sans text-stone-800 text-sm leading-relaxed mb-4">
                    Participants must meaningfully integrate <strong>at least one</strong>{' '}
                    Databricks technology into their functional architecture. Qualified
                    technologies include:
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
                    {DATABRICKS_TECHNOLOGIES.map((tech) => (
                      <div
                        key={tech}
                        className="px-3 py-2.5 rounded-lg bg-[#F0FDF4] border border-[#16A34A]/50 font-mono text-xs font-bold text-[#14532D] text-center shadow-[1px_1px_0px_#120838]"
                      >
                        {tech}
                      </div>
                    ))}
                  </div>

                  <div className="p-3.5 bg-[#FEF2F2] border border-[#DC2626]/50 rounded-xl flex items-start gap-2.5 font-sans text-xs sm:text-sm text-[#7F1D1D]">
                    <XCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                    <p>
                      <strong>Non-Qualifying Submission Warning:</strong> Simply mentioning a
                      Databricks product in the <code className="font-mono font-bold">README.md</code>{' '}
                      or presentation slides without functional execution inside the codebase will
                      not qualify.
                    </p>
                  </div>
                </section>

                {/* Section 4: Eligible Project Categories */}
                <section
                  id="categories"
                  className="sticker"
                  style={{ background: '#FFFFFF', padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded bg-[#FCE7F3] border border-black flex items-center justify-center text-[#D600AA] font-black shadow-[2px_2px_0px_#120838]">
                      <Layers className="w-5 h-5" />
                    </div>
                    <h2 className="h-sub" style={{ fontSize: '1.4rem' }}>
                      4. Eligible Project Categories
                    </h2>
                  </div>

                  <p className="font-sans text-stone-800 text-sm leading-relaxed mb-4">
                    With no fixed problem-statement restrictions, individual participants may build
                    any valuable open-source solution across these seven categories:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PROJECT_CATEGORIES.map((cat) => (
                      <div
                        key={cat.num}
                        className="flex items-center gap-3 p-3.5 rounded-xl bg-[#FAF8FF] border border-black/25 shadow-[2px_2px_0px_#512BD4]"
                      >
                        <span className="font-mono text-xs font-black px-2 py-1 rounded bg-[#512BD4] text-white shrink-0">
                          {cat.num}
                        </span>
                        <span className="font-sans font-bold text-sm text-[#120838]">
                          {cat.name}
                        </span>
                      </div>
                    ))}
                    <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#FEF3C7] border border-[#D97706] shadow-[2px_2px_0px_#120838]">
                      <span className="font-mono text-xs font-black px-2 py-1 rounded bg-[#D97706] text-white shrink-0">
                        OPEN
                      </span>
                      <span className="font-sans font-bold text-xs sm:text-sm text-[#120838]">
                        Open Problem Statement &mdash; Build anything useful that meets the stack
                      </span>
                    </div>
                  </div>
                </section>

                {/* Section 5: Judging Criteria */}
                <section
                  id="judging"
                  className="sticker"
                  style={{ background: '#FFFFFF', padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded bg-[#EDE9FE] border border-black flex items-center justify-center text-[#512BD4] font-black shadow-[2px_2px_0px_#120838]">
                      <Scale className="w-5 h-5" />
                    </div>
                    <h2 className="h-sub" style={{ fontSize: '1.4rem' }}>
                      5. Judging Criteria &amp; Scoring Rubric (100 Points)
                    </h2>
                  </div>

                  <p className="font-sans text-stone-800 text-sm leading-relaxed mb-4">
                    Submissions that pass mandatory IBM Bob, Databricks, and MIT License
                    verification are evaluated out of <strong>100 total points</strong>:
                  </p>

                  <div className="overflow-x-auto rounded-xl border-2 border-[#120838] shadow-[3px_3px_0px_#512BD4]">
                    <table className="w-full text-left border-collapse font-sans text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-[#512BD4] text-white font-mono uppercase text-[11px] tracking-wider">
                          <th className="py-3 px-4">Evaluation Criterion</th>
                          <th className="py-3 px-4">Assessment Focus</th>
                          <th className="py-3 px-4 text-right">Points</th>
                        </tr>
                      </thead>
                      <tbody>
                        {JUDGING_CRITERIA.map((row, idx) => (
                          <tr
                            key={row.criterion}
                            className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF8FF]'}
                          >
                            <td className="py-3 px-4 font-bold text-[#120838] border-t border-black/10 align-top">
                              {row.criterion}
                            </td>
                            <td className="py-3 px-4 text-stone-700 border-t border-black/10">
                              {row.focus}
                            </td>
                            <td className="py-3 px-4 text-right font-mono font-black text-[#512BD4] border-t border-black/10">
                              {row.points}
                            </td>
                          </tr>
                        ))}
                        <tr className="bg-[#FEF3C7] border-t-2 border-[#120838]">
                          <td className="py-3 px-4 font-black text-[#120838]">Total Score</td>
                          <td className="py-3 px-4 font-bold text-stone-800 text-xs">
                            Plus mandatory Pass/Fail verification for IBM Bob &amp; Databricks
                          </td>
                          <td className="py-3 px-4 text-right font-mono font-black text-[#120838]">
                            100
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Section 6: Prize Distribution */}
                <section
                  id="prizes"
                  className="sticker"
                  style={{ background: '#FFFFFF', padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 rounded bg-[#FEF3C7] border border-black flex items-center justify-center text-[#D97706] font-black shadow-[2px_2px_0px_#120838]">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <h2 className="h-sub" style={{ fontSize: '1.4rem' }}>
                      6. Prize Distribution (₹12,000 Total Pool)
                    </h2>
                  </div>

                  <p className="font-sans text-stone-800 text-sm leading-relaxed mb-4">
                    The top three verified individual winners share a combined prize pool of{' '}
                    <strong>₹12,000</strong>:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    {PRIZE_TIERS.map((tier) => (
                      <div
                        key={tier.place}
                        className="rounded-xl border-2 border-[#120838] p-4 flex flex-col justify-between"
                        style={{
                          background: tier.bg,
                          boxShadow: `4px 4px 0px ${tier.accent}`,
                        }}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span
                              className="font-mono text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded bg-white border border-black/30"
                              style={{ color: tier.accent }}
                            >
                              {tier.place}
                            </span>
                            <Award className="w-4 h-4" style={{ color: tier.accent }} />
                          </div>
                          <div className="font-display font-black text-3xl text-[#120838] mb-1">
                            {tier.total}
                          </div>
                        </div>
                        <p className="font-sans text-xs font-semibold text-stone-700 pt-2 border-t border-black/10">
                          {tier.breakdown}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#120838] text-white font-mono text-xs sm:text-sm flex flex-wrap items-center justify-between gap-2">
                    <span>TOTAL CHALLENGE PRIZE POOL</span>
                    <span className="font-black text-[#F7B548]">
                      ₹12,000 (₹6,000 Cash + ₹6,000 Worth of Prizes)
                    </span>
                  </div>
                </section>

                {/* Section 7: Evidence-Based Verification & Disqualification */}
                <section
                  id="verification"
                  className="sticker"
                  style={{ background: '#FFFFFF', padding: 'clamp(1.5rem, 3vw, 2.25rem)' }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded bg-[#EDE9FE] border border-black flex items-center justify-center text-[#512BD4] font-black shadow-[2px_2px_0px_#120838]">
                        <ClipboardCheck className="w-5 h-5" />
                      </div>
                      <h2 className="h-sub" style={{ fontSize: '1.4rem' }}>
                        7. Evidence-Based Verification Checklist
                      </h2>
                    </div>

                    <span className="font-mono text-xs font-bold px-3 py-1 rounded-md bg-[#FAF8FF] border border-black/30 text-[#512BD4]">
                      {completedCount} / {VERIFICATION_ITEMS.length} Ready
                    </span>
                  </div>

                  <p className="font-sans text-stone-800 text-sm leading-relaxed mb-4">
                    To prevent superficial claims and ensure fair evaluation, every submission must
                    provide all six verification documents below. Click items to track your
                    submission readiness:
                  </p>

                  <div className="space-y-2.5 mb-6">
                    {VERIFICATION_ITEMS.map((item, idx) => {
                      const checked = !!checkedItems[item.id];
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleChecklistItem(item.id)}
                          className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border-2 transition-all cursor-pointer ${
                            checked
                              ? 'bg-[#F0FDF4] border-[#16A34A] shadow-[2px_2px_0px_#16A34A]'
                              : 'bg-[#FAF8FF] border-black/20 hover:border-[#512BD4]'
                          }`}
                          aria-pressed={checked}
                        >
                          <span
                            className={`w-6 h-6 rounded-md border-2 flex items-center justify-center font-mono text-xs font-black shrink-0 mt-0.5 ${
                              checked
                                ? 'bg-[#16A34A] border-[#120838] text-white'
                                : 'bg-white border-[#120838] text-[#120838]'
                            }`}
                          >
                            {checked ? '✓' : `0${idx + 1}`}
                          </span>
                          <div>
                            <strong className="block font-sans text-sm text-[#120838]">
                              {item.title}
                            </strong>
                            <p className="font-sans text-xs text-stone-700 mt-0.5 leading-relaxed">
                              {item.desc}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Integrity & Disqualification */}
                  <div className="p-4 rounded-xl bg-[#FEF2F2] border-2 border-[#DC2626] mb-6">
                    <h3 className="font-mono text-xs font-black uppercase tracking-wider text-[#B91C1C] mb-1.5 flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4" />
                      <span>Disqualification &amp; Open-Source Integrity Policy</span>
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-[#7F1D1D] leading-relaxed">
                      Participation is strictly individual (no team entries; any conference ticket
                      holder may enter with no extra fee). Projects will be disqualified if they
                      lack verifiable IBM Bob workflow evidence, fail to functionally integrate
                      Databricks, omit an MIT License or public GitHub repository, submit
                      pre-existing unmodified or plagiarized code, or violate the{' '}
                      <a
                        href="/code-of-conduct"
                        onClick={(e) => handleNavigateRoute(e, '/code-of-conduct')}
                        className="font-bold underline text-[#120838] hover:text-[#512BD4]"
                      >
                        .NET Conf 2026 Amravati Code of Conduct
                      </a>
                      .
                    </p>
                  </div>

                  {/* Action Footer Inside Document */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-black/15">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href="/open-source-challenge-guidelines.pdf"
                        download="NET-Conf-Amravati-Open-Source-Challenge-Guidelines.pdf"
                        className="btn btn--primary btn--sm"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download Guidelines (PDF)</span>
                      </a>
                      <a
                        href="/zones"
                        onClick={(e) => handleNavigateRoute(e, '/zones')}
                        className="btn btn--ghost btn--sm"
                      >
                        <FolderGit2 className="w-3.5 h-3.5" />
                        <span>View STACK TRACE Zone</span>
                      </a>
                    </div>

                    <a
                      href="#challenge-register"
                      onClick={(e) => handleScrollToId(e, 'challenge-register')}
                      className="btn btn--gold btn--sm"
                    >
                      <span>Register Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </section>

        {/* 3. KONFHUB REGISTRATION SECTION */}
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
          ledeText="Book your .NET Conf 2026 Amravati delegate pass via KonfHub below. Anyone who buys a ticket is eligible for the individual Open Source Challenge with no extra fee."
          onOpenCheckout={(tier) => setSelectedTicket(tier)}
        />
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
