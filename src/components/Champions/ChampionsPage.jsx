import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Crown,
  Gem,
  MapPin,
  RefreshCw,
  Search,
  Share2,
  ShieldAlert,
  Trophy,
} from 'lucide-react';
import '../DncBrutal/DncBrutalStyles.css';
import DncWarliSprites from '../DncBrutal/DncWarliSprites.jsx';
import DncTickets from '../DncBrutal/DncTickets.jsx';
import DncFooter from '../DncBrutal/DncFooter.jsx';
import KonfhubCheckoutModal from '../DncBrutal/KonfhubCheckoutModal.jsx';
import { WhatsAppIcon } from '../ui/SocialIcons.jsx';
import {
  DEFAULT_CHAMPIONS_CAMPAIGN,
  KONFHUB_EVENT_URL,
  fetchKonfhubChampionsData,
} from '../../utils/konfhubApi.js';

const RANK_ICONS = [Crown, Trophy, Award];

export const ChampionsPage = ({ onBack }) => {
  const [campaign, setCampaign] = useState(DEFAULT_CHAMPIONS_CAMPAIGN);
  const [leaderboard, setLeaderboard] = useState({
    referrals: [],
    totalReferees: 0,
    count: 0,
    eventStartDate: '2027-01-02',
    eventEndDate: '2027-01-03',
  });
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedPageLink, setCopiedPageLink] = useState(false);
  const [copiedReferralId, setCopiedReferralId] = useState(null);
  const [selectedTicket, setSelectedTicket] = useState(null);

  const loadChampionsData = async () => {
    const result = await fetchKonfhubChampionsData();
    if (result?.campaign) {
      setCampaign(result.campaign);
    }
    if (result?.leaderboard) {
      setLeaderboard(result.leaderboard);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    const originalTitle = document.title;
    document.title = 'Champions Leaderboard | .NET Conf 2026 Amravati';
    window.scrollTo({ top: 0, behavior: 'smooth' });

    loadChampionsData();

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

  const filteredReferrals = useMemo(() => {
    const rows = Array.isArray(leaderboard.referrals) ? leaderboard.referrals : [];
    const q = searchQuery.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((entry) => entry.name.toLowerCase().includes(q));
  }, [leaderboard.referrals, searchQuery]);

  const handleGoBack = () => {
    if (onBack) {
      onBack();
    } else {
      window.history.pushState({}, '', '/');
      window.location.pathname = '/';
    }
  };

  const handleSharePage = () => {
    if (navigator.share) {
      navigator
        .share({
          title: 'Champions Leaderboard - .NET Conf 2026 Amravati',
          text: 'Check out the .NET Conf 2026 Amravati Referral Contest Leaderboard.',
          url: window.location.href,
        })
        .catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).then(() => {
        setCopiedPageLink(true);
        setTimeout(() => setCopiedPageLink(false), 2000);
      });
    }
  };

  const handleGoToTickets = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const el = document.getElementById('champions-tickets');
    if (el) {
      const top = Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - 84);
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const buildReferralShareUrl = (bookingId) => {
    const base = (campaign.referralRegistrationUrl || KONFHUB_EVENT_URL).replace(/\/?$/, '/');
    return `${base}?referred_by=${encodeURIComponent(bookingId)}`;
  };

  const buildWhatsAppShareUrl = (bookingId) => {
    const base = (campaign.referralRegistrationUrl || KONFHUB_EVENT_URL).replace(/\/?$/, '/');
    const eventDateLabel = leaderboard.eventStartDate || '2027-01-02';
    const text = `I am attending ${campaign.eventName || '.NET Conf 2026 Amravati'} on ${eventDateLabel}. For registration and event details: ${base}?referred_by=${bookingId}&referral_mode=whatsapp`;
    return `https://web.whatsapp.com/send?text=${encodeURIComponent(text)}`;
  };

  const handleCopyChampionLink = (bookingId) => {
    if (!bookingId || !navigator.clipboard) return;
    navigator.clipboard.writeText(buildReferralShareUrl(bookingId)).then(() => {
      setCopiedReferralId(bookingId);
      setTimeout(() => setCopiedReferralId(null), 2000);
    });
  };

  const minQualifier = campaign.minReferralsToQualify || 10;

  return (
    <div className="dnc-fest-canvas champions-page min-h-screen text-[#120838] font-sans selection:bg-[#512BD4] selection:text-white flex flex-col justify-between">
      <div className="grain-overlay" aria-hidden="true"></div>
      <DncWarliSprites />

      {/* Top Sticky Bar */}
      <header className="champions-topbar sticky top-0 z-50 bg-[#FAF8F5]/90 backdrop-blur-md border-b-2 border-black/10 px-3 sm:px-6 lg:px-10 py-2.5 sm:py-3">
        <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={handleGoBack}
            className="btn btn--gold btn--sm champions-btn-back cursor-pointer inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Back to .NET Conf 2026</span>
            <span className="sm:hidden">Back</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <div className="hidden lg:flex items-center gap-2 border-r border-black/15 pr-3 text-xs font-mono font-bold text-stone-600">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#512BD4]" />
                January 2–3, 2027
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#512BD4]" />
                PRPCEM, Amravati
              </span>
            </div>

            <button
              type="button"
              onClick={handleSharePage}
              className="btn btn--ghost btn--sm champions-btn-share cursor-pointer whitespace-nowrap shrink-0"
              title="Share Champions Leaderboard"
            >
              {copiedPageLink ? (
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              ) : (
                <Share2 className="w-3.5 h-3.5 shrink-0" />
              )}
              <span className="hidden sm:inline">{copiedPageLink ? 'Copied!' : 'Share'}</span>
            </button>

            <a
              href="#champions-tickets"
              onClick={handleGoToTickets}
              className="btn btn--primary btn--sm champions-btn-join cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Join Contest</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        {/* 1. LEADERBOARD FIRST */}
        <section
          className="section band--gradient-space"
          id="leaderboard"
          style={{ paddingTop: 'clamp(2.25rem, 4.5vw, 3.5rem)', paddingBottom: '3.5rem' }}
        >
          <div className="wrap">
            <div className="mb-6">
              <p className="eyebrow">Referral Contest</p>
              <h1 className="h-sec" style={{ marginBlock: '0.25rem 0' }}>
                Champions <span style={{ color: 'var(--purple)' }}>Leaderboard</span>
              </h1>
            </div>

            {(campaign.notice || campaign.specialButton) && (
              <div className="mb-5 sticker p-4 bg-[#FFF4C2] border-2 border-[#120838] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                {campaign.notice && (
                  <p className="text-xs sm:text-sm font-sans font-semibold text-[#120838]">
                    {campaign.notice}
                  </p>
                )}
                {campaign.specialButton && (
                  <a
                    href={campaign.specialButton.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--sm shrink-0"
                  >
                    <span>{campaign.specialButton.text}</span>
                  </a>
                )}
              </div>
            )}

            <div
              className="sticker bg-white overflow-hidden"
              style={{ borderColor: '#120838', boxShadow: '6px 6px 0 #512BD4' }}
            >
              <div className="p-4 sm:p-5 border-b-2 border-black/10 bg-[#FAF8FF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative w-full sm:max-w-xs">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    aria-label="Search champion name"
                    className="w-full pl-9 pr-3 py-2 bg-white border-2 border-[#120838]/25 rounded-md font-sans text-xs sm:text-sm text-[#120838] focus:outline-none focus:border-[#512BD4]"
                  />
                </div>

                <div className="font-mono text-xs text-stone-600">
                  Total Referrals: <strong className="text-[#512BD4]">{leaderboard.totalReferees}</strong>
                </div>
              </div>

              {isLoading ? (
                <div className="p-10 text-center space-y-3">
                  <RefreshCw className="w-6 h-6 text-[#512BD4] animate-spin mx-auto" />
                  <p className="font-mono text-xs sm:text-sm font-bold text-[#120838]">
                    Loading leaderboard...
                  </p>
                </div>
              ) : leaderboard.referrals.length === 0 ? (
                <div className="p-8 sm:p-10 text-center max-w-md mx-auto space-y-3">
                  <Trophy className="w-10 h-10 text-[#512BD4] mx-auto" />
                  <h2 className="font-display text-xl font-extrabold text-[#120838]">
                    No Referrals Made
                  </h2>
                  <p className="text-sm text-[#332B4A]">
                    Book your pass below to receive your referral link and appear here.
                  </p>
                  <div className="pt-1">
                    <a
                      href="#champions-tickets"
                      onClick={handleGoToTickets}
                      className="btn btn--primary btn--sm cursor-pointer"
                    >
                      <span>Get Your Pass</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ) : filteredReferrals.length === 0 ? (
                <div className="p-8 text-center space-y-2">
                  <p className="font-mono text-sm font-bold text-[#120838]">
                    No matches for &ldquo;{searchQuery}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="btn btn--ghost btn--sm cursor-pointer"
                  >
                    Clear Search
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="champions-leaderboard-table w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#120838] text-white font-mono text-xs uppercase tracking-wider">
                        <th className="py-3.5 px-4 sm:px-6 w-24">Rank</th>
                        <th className="py-3.5 px-4 sm:px-6">Name</th>
                        <th className="py-3.5 px-4 sm:px-6">No. of Referrals</th>
                        <th className="py-3.5 px-4 sm:px-6 text-right">Share</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/10 text-sm">
                      {filteredReferrals.map((entry, idx) => {
                        const numericRank = Number(entry.rank) || idx + 1;
                        const isQualified = entry.referralsCount >= minQualifier;
                        const rankBadgeClass =
                          numericRank === 1
                            ? 'bg-[#E0F2FE] text-[#0B6CFF] border-[#0B6CFF]'
                            : numericRank === 2
                              ? 'bg-[#FEF3C7] text-[#B45309] border-[#F7B548]'
                              : numericRank === 3
                                ? 'bg-[#EEEAFB] text-[#512BD4] border-[#512BD4]'
                                : 'bg-stone-100 text-stone-700 border-stone-300';

                        return (
                          <tr
                            key={`${entry.bookingId || entry.name}-${idx}`}
                            className="hover:bg-[#FAF8FF] transition-colors"
                          >
                            <td className="py-3.5 px-4 sm:px-6">
                              <span
                                className={`inline-flex items-center justify-center min-w-[2.5rem] px-2.5 py-1 rounded border font-mono text-xs font-black ${rankBadgeClass}`}
                              >
                                #{numericRank}
                              </span>
                            </td>

                            <td className="py-3.5 px-4 sm:px-6">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-display font-bold text-base text-[#120838]">
                                  {entry.name}
                                </span>
                                {isQualified && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#DCFCE7] text-emerald-800 border border-emerald-600/30 font-mono text-[10px] font-bold uppercase">
                                    <CheckCircle2 className="w-3 h-3" />
                                    <span>Qualified</span>
                                  </span>
                                )}
                              </div>
                            </td>

                            <td className="py-3.5 px-4 sm:px-6 font-mono font-black text-base text-[#512BD4]">
                              {entry.referralsCount}
                            </td>

                            <td className="py-3.5 px-4 sm:px-6 text-right">
                              {entry.bookingId ? (
                                <div className="inline-flex items-center justify-end gap-2">
                                  <a
                                    href={buildWhatsAppShareUrl(entry.bookingId)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-black/25 bg-[#F0FDF4] hover:bg-[#DCFCE7] text-emerald-800 font-mono text-[11px] font-bold transition-colors"
                                    title={`Share ${entry.name}'s referral link via WhatsApp`}
                                  >
                                    <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                                    <span className="hidden sm:inline">WhatsApp</span>
                                  </a>

                                  <button
                                    type="button"
                                    onClick={() => handleCopyChampionLink(entry.bookingId)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border border-black/25 bg-white hover:bg-stone-100 text-[#120838] font-mono text-[11px] font-bold cursor-pointer transition-colors"
                                    title="Copy referral link"
                                  >
                                    {copiedReferralId === entry.bookingId ? (
                                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                                    ) : (
                                      <Copy className="w-3.5 h-3.5" />
                                    )}
                                    <span className="hidden sm:inline">
                                      {copiedReferralId === entry.bookingId ? 'Copied' : 'Copy'}
                                    </span>
                                  </button>
                                </div>
                              ) : (
                                <span className="font-mono text-xs text-stone-400">—</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              <div className="px-4 py-3 sm:px-6 bg-[#FFF5F5] border-t border-rose-200 flex items-center gap-2 text-xs font-mono text-rose-800">
                <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0" />
                <span>
                  Duplicate / non-existent email IDs as referrals will be considered invalid and will lead to disqualification.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. PRIZES & ELIGIBILITY */}
        <section
          className="section band--sun"
          id="rewards"
          style={{ paddingTop: '3rem', paddingBottom: '3.25rem' }}
        >
          <div className="wrap">
            <div className="sechead sechead--center">
              <p className="eyebrow" style={{ justifyContent: 'center' }}>
                Prizes
              </p>
              <h2 className="h-sec">
                Top {campaign.rewards.length} Scorers Rewards
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mt-2">
              {campaign.rewards.map((item, idx) => {
                const IconComp = idx === 0 ? Gem : RANK_ICONS[idx] || Trophy;
                const isWinner = idx === 0;
                return (
                  <div
                    key={item.rank || idx}
                    className={`sticker sticker--hover champions-reward-card p-6 flex flex-col justify-between bg-white relative ${
                      isWinner ? 'border-[2.5px] border-[#512BD4]' : ''
                    }`}
                    style={{
                      boxShadow: `6px 6px 0 ${item.accent || '#512BD4'}`,
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded font-mono text-xs font-extrabold uppercase border border-black/30"
                          style={{ background: item.badgeBg || '#EEEAFB', color: '#120838' }}
                        >
                          <span>#{item.rank || idx + 1}</span>
                        </span>

                        <div
                          className="w-10 h-10 rounded-lg border-2 border-[#120838] flex items-center justify-center shadow-[2px_2px_0px_#120838]"
                          style={{ background: item.badgeBg || '#EEEAFB', color: item.accent || '#512BD4' }}
                        >
                          <IconComp className="w-5 h-5" />
                        </div>
                      </div>

                      <div className="font-mono text-xs font-bold uppercase tracking-wider text-stone-500">
                        {item.position}
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#120838] mt-1.5">
                        {item.reward}
                      </h3>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              className="sticker champions-eligibility-card mt-7 p-5 sm:p-6 bg-[#FFF4C2]"
              style={{ borderColor: '#120838', boxShadow: '5px 5px 0 #120838' }}
            >
              <h3 className="h-sub mb-3" style={{ fontSize: '1.15rem' }}>
                Eligibility Criteria
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-sans text-xs sm:text-sm text-[#120838]">
                {campaign.eligibilityCriteria.map((criterion, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 bg-white/90 border border-black/25 rounded-lg p-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{criterion}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. STEPS & RULES */}
        <section
          className="section band--purple"
          id="how-it-works"
          style={{ paddingTop: '3rem', paddingBottom: '3.5rem' }}
        >
          <div className="wrap">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Steps */}
              <div className="lg:col-span-5 space-y-4">
                <div>
                  <p className="eyebrow">Steps</p>
                  <h2 className="h-sec" style={{ fontSize: 'clamp(1.75rem, 1.3rem + 1.8vw, 2.5rem)', marginBottom: '0.5rem' }}>
                    How to Participate
                  </h2>
                </div>

                <div className="space-y-3">
                  {campaign.steps.map((step, idx) => (
                    <div
                      key={idx}
                      className="sticker p-4 bg-white flex items-start gap-3.5"
                      style={{ boxShadow: '4px 4px 0 #512BD4' }}
                    >
                      <span className="w-8 h-8 rounded-lg bg-[#512BD4] text-white font-mono text-xs font-black flex items-center justify-center shrink-0 shadow-[2px_2px_0px_#120838]">
                        0{idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm text-[#120838] leading-relaxed">
                        {step.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rules */}
              <div className="lg:col-span-7" id="rules">
                <div
                  className="sticker champions-rules-card p-6 sm:p-7 bg-white"
                  style={{ borderColor: '#120838', boxShadow: '6px 6px 0 #120838' }}
                >
                  <h3 className="h-sub mb-4" style={{ fontSize: '1.35rem' }}>
                    Rules
                  </h3>

                  <ol className="space-y-3 font-sans text-xs sm:text-sm text-[#332B4A]">
                    {campaign.rules.map((rule, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 p-3 rounded-lg bg-[#FAF8FF] border border-black/15"
                      >
                        <span className="w-6 h-6 rounded bg-[#FFE89E] border border-black/40 text-[#120838] font-mono text-xs font-black flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed text-[#120838]">{rule}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. PASSES */}
        <DncTickets
          sectionId="champions-tickets"
          bandClass="band--sun"
          hideSoldOut={true}
          eyebrowText="Delegate Passes"
          headingNode={<>Get Your Pass</>}
          ledeText="Book your pass below to receive your referral link."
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

export default ChampionsPage;
