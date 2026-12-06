import React, { useState } from 'react';
import {
  Network,
  Users,
  Gamepad2,
  BookOpen,
  RotateCw,
  ArrowRight,
  Download,
  FileCheck2,
} from 'lucide-react';
import { scrollToSection } from '../../utils/sectionRouter.js';

const experienceZones = [
  {
    id: 'tcp-handshake',
    name: 'TCP HANDSHAKE',
    category: 'Networking Zone',
    icon: Network,
    themeColor: '#0284C7',
    accentBg: '#E0F2FE',
    accentBorder: '#0284C7',
    badgeText: '#0369A1',
    cardBackBg: '#F0F9FF',
    description: 'Networking zone for attendees and developers to connect and collaborate.',
  },
  {
    id: 'peer-to-peer',
    name: 'PEER TO PEER',
    category: 'Community Zone',
    icon: Users,
    themeColor: '#16A34A',
    accentBg: '#DCFCE7',
    accentBorder: '#16A34A',
    badgeText: '#15803D',
    cardBackBg: '#F0FDF4',
    description: 'Community zone to connect with community members and peers.',
  },
  {
    id: 'respawn-point',
    name: 'RESPAWN POINT',
    category: 'Gaming Zone',
    icon: Gamepad2,
    themeColor: '#D600AA',
    accentBg: '#FCE7F3',
    accentBorder: '#D600AA',
    badgeText: '#BE185D',
    cardBackBg: '#FDF2F8',
    description: 'Gaming zone to relax, play games, and take a break.',
  },
  {
    id: 'stack-trace',
    name: 'STACK TRACE',
    category: 'Open Source & Knowledge',
    icon: BookOpen,
    themeColor: '#D97706',
    accentBg: '#FEF3C7',
    accentBorder: '#D97706',
    badgeText: '#B45309',
    cardBackBg: '#FFFDF5',
    description:
      'Individual Open Source Challenge (IBM Bob + Databricks · MIT). Included with any ticket at no extra fee — ₹12,000 pool.',
    ctaLabel: 'Challenge Guidelines',
    ctaHref: '/oss',
  },
];

const CHALLENGE_HIGHLIGHTS = [
  { label: 'Format & Eligibility', value: 'Individual Only · Any Ticket Holder' },
  { label: 'Challenge Entry Fee', value: '₹0 Extra (Included with Ticket)' },
  { label: 'Mandatory Tech Stack', value: 'IBM Bob + Databricks (Pass/Fail)' },
  { label: 'License & Prize Pool', value: 'MIT License · ₹12,000 Pool' },
];

export const DncExperienceZones = () => {
  const [flippedCards, setFlippedCards] = useState({});

  const toggleCard = (id) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleOpenGuidelines = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    scrollToSection('/oss', true);
  };

  return (
    <section className="section band--paper2" id="zones" style={{ scrollMarginTop: '80px' }}>
      <div className="wrap">
        {/* Section Header */}
        <div className="sechead">
          <p className="eyebrow">
            <span>Campus Experience Zones</span>
          </p>
          <h2 className="h-sec" style={{ marginBottom: 0 }}>
            The 4 Interactive Zones.<br />Flip to Explore.
          </h2>
        </div>

        {/* 4 Flip Cards Grid */}
        <div className="zones-grid" aria-label="Campus Experience Flip Cards">
          {experienceZones.map((zone) => {
            const IconComponent = zone.icon;
            const isFlipped = !!flippedCards[zone.id];

            return (
              <div
                key={zone.id}
                className={`zone-flip ${isFlipped ? 'is-flipped' : ''}`}
                onClick={() => toggleCard(zone.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleCard(zone.id);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`${zone.name} - ${zone.category}. Click or hover to flip.`}
              >
                <div className="zone-flip__inner">
                  {/* FRONT FACE: Logo & Zone Title Only */}
                  <div className="zone-flip__front">
                    <div
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-2 border-black flex items-center justify-center mb-4 transition-transform duration-300"
                      style={{
                        background: zone.accentBg,
                        borderColor: '#000000',
                        boxShadow: `3px 3px 0px ${zone.themeColor}`,
                      }}
                    >
                      <IconComponent
                        className="w-10 h-10 sm:w-12 sm:h-12"
                        style={{ color: zone.themeColor }}
                        strokeWidth={2.2}
                      />
                    </div>

                    <h3 className="font-sans font-black text-lg sm:text-xl text-[#120838] tracking-tight mb-2">
                      {zone.name}
                    </h3>

                    <div className="mt-auto pt-2 flex items-center gap-1.5 text-stone-400 font-mono text-[11px]">
                      <RotateCw className="w-3 h-3 text-[#512BD4]" />
                      <span>Flip for info</span>
                    </div>
                  </div>

                  {/* BACK FACE: Short Description & Optional Action */}
                  <div
                    className="zone-flip__back"
                    style={{ background: zone.cardBackBg }}
                  >
                    <span
                      className="font-mono text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md border border-black/30 mb-2.5"
                      style={{
                        background: zone.accentBg,
                        color: zone.badgeText,
                      }}
                    >
                      {zone.category}
                    </span>

                    <h4 className="font-sans font-black text-base text-[#120838] tracking-tight mb-2">
                      {zone.name}
                    </h4>

                    <p className="font-sans text-xs sm:text-[13px] text-stone-700 leading-snug font-medium">
                      {zone.description}
                    </p>

                    {zone.ctaHref && (
                      <a
                        href={zone.ctaHref}
                        onClick={handleOpenGuidelines}
                        className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#120838] hover:bg-[#512BD4] text-white font-mono text-[11px] font-bold border border-black shadow-[2px_2px_0px_#D97706] transition-colors"
                      >
                        <span>{zone.ctaLabel}</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    )}

                    <div className="mt-auto pt-2.5 flex items-center gap-1.5 text-stone-400 font-mono text-[10px]">
                      <RotateCw className="w-3 h-3" />
                      <span>Click to flip back</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* STACK TRACE Zone Spotlight: Official Open Source Challenge & Guidelines */}
        <div
          id="stack-trace"
          className="mt-8 bg-white border-[2.5px] border-[#120838] rounded-2xl p-5 sm:p-7 shadow-[6px_6px_0px_#D97706]"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="space-y-2 max-w-3xl">
              <p className="eyebrow" style={{ color: '#B45309', marginBottom: 0 }}>
                STACK TRACE Zone &middot; Individual Challenge &middot; No Extra Fee
              </p>

              <h3 className="font-display font-black text-xl sm:text-2xl text-[#120838] tracking-tight">
                .NET Conf Amravati &mdash; Open Source Challenge Guidelines
              </h3>

              <p className="font-sans text-xs sm:text-sm text-stone-700 leading-relaxed">
                Strictly <strong className="text-[#120838]">individual participation</strong>{' '}
                &mdash; <strong className="text-[#120838]">anyone who buys a conference ticket is eligible with no extra fee</strong>.
                Build any useful open-source project across 7 categories using{' '}
                <strong className="text-[#120838]">IBM Bob</strong> and at least one{' '}
                <strong className="text-[#120838]">Databricks</strong> technology under the{' '}
                <strong className="text-[#120838]">MIT License</strong>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="/tickets"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('/tickets', true);
                }}
                className="btn btn--primary btn--sm inline-flex items-center gap-1.5"
              >
                <span>Register Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="/oss"
                onClick={handleOpenGuidelines}
                className="btn btn--gold btn--sm inline-flex items-center gap-1.5"
              >
                <FileCheck2 className="w-4 h-4" />
                <span>Challenge Guidelines</span>
              </a>
              <a
                href="/open-source-challenge-guidelines.pdf"
                download="NET-Conf-Amravati-Open-Source-Challenge-Guidelines.pdf"
                className="btn btn--ghost btn--sm inline-flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                <span>PDF</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-5 pt-4 border-t border-black/10">
            {CHALLENGE_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-[#FFFDF5] border border-black/20 px-3.5 py-2.5 shadow-[2px_2px_0px_#120838]"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#B45309]">
                  {item.label}
                </p>
                <p className="font-sans text-xs sm:text-sm font-black text-[#120838] mt-0.5">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DncExperienceZones;
