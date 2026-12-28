import React, { useState } from 'react';
import {
  Gamepad2,
  BookOpen,
  RotateCw,
  ArrowRight,
  Download,
  FileCheck2,
  ExternalLink,
} from 'lucide-react';
import { scrollToSection } from '../../utils/sectionRouter.js';

const experienceZones = [
  {
    id: 'ibm-ug-booth',
    name: 'IBM UG Amravati',
    category: 'Community Booth',
    logo: '/logos/User-Groups-page-promo.png',
    logoClass: 'w-16 h-16 sm:w-20 sm:h-20 object-contain',
    themeColor: '#0F62FE',
    accentBg: '#EFF6FF',
    accentBorder: '#0F62FE',
    badgeText: '#1D4ED8',
    cardBackBg: '#F0F6FF',
    description:
      'Visit the IBM User Group Amravati booth for IBM Bob, IBM Cloud, meetups, swags, and organizer Q&A.',
    ctaLabel: 'Visit IBM UG',
    ctaHref: 'https://ibmugamt.tech/',
    isExternal: true,
  },
  {
    id: 'databricks-ug-booth',
    name: 'Databricks UG Amravati',
    category: 'Community Booth',
    logo: '/logos/databricks-user-group-amravati.png',
    logoClass: 'w-full h-14 sm:h-16 object-contain px-2',
    isWideLogo: true,
    themeColor: '#FF3621',
    accentBg: '#FEF2F2',
    accentBorder: '#FF3621',
    badgeText: '#B91C1C',
    cardBackBg: '#FFF5F5',
    description:
      'Visit the Databricks UG Amravati booth for Spark, Delta Lake, MLflow, Mosaic AI, Open Source Challenge help, and swags.',
    ctaLabel: 'Visit Databricks UG',
    ctaHref: 'https://usergroups.databricks.com/amravati-databricks-user-group/',
    isExternal: true,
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
      'Individual Open Source Challenge (Databricks · MIT). Included with any ticket at no extra fee — ₹12,000 pool.',
    ctaLabel: 'Challenge Guidelines',
    ctaHref: '/oss',
  },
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
            <span>Campus Experience Zones &amp; Booths</span>
          </p>
          <h2 className="h-sec" style={{ marginBottom: 0 }}>
            Zones &amp; Community Booths.<br />Flip to Explore.
          </h2>
        </div>

        {/* 4 Flip Cards Grid */}
        <div className="zones-grid" aria-label="Campus Experience Zones and Booth Flip Cards">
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
                  {/* FRONT FACE: Icon or Logo & Title */}
                  <div className="zone-flip__front">
                    {zone.logo ? (
                      <div
                        className={`${
                          zone.isWideLogo ? 'w-full max-w-[230px] px-3' : 'w-20 h-20 sm:w-24 sm:h-24'
                        } h-20 sm:h-24 rounded-2xl border-2 border-black bg-white flex items-center justify-center mb-4 transition-transform duration-300`}
                        style={{
                          boxShadow: `3px 3px 0px ${zone.themeColor}`,
                        }}
                      >
                        <img
                          src={zone.logo}
                          alt={zone.name}
                          className={zone.logoClass}
                          loading="lazy"
                        />
                      </div>
                    ) : (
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
                    )}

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
                      zone.isExternal ? (
                        <a
                          href={zone.ctaHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#120838] hover:bg-[#512BD4] text-white font-mono text-[11px] font-bold border border-black transition-colors"
                          style={{ boxShadow: `2px 2px 0px ${zone.themeColor}` }}
                        >
                          <span>{zone.ctaLabel}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <a
                          href={zone.ctaHref}
                          onClick={handleOpenGuidelines}
                          className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#120838] hover:bg-[#512BD4] text-white font-mono text-[11px] font-bold border border-black shadow-[2px_2px_0px_#D97706] transition-colors"
                        >
                          <span>{zone.ctaLabel}</span>
                          <ArrowRight className="w-3 h-3" />
                        </a>
                      )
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
          className="stack-trace-spotlight mt-8 bg-white border-[2.5px] border-[#120838] rounded-2xl p-5 sm:p-7 shadow-[6px_6px_0px_#D97706]"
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
                Individual participation only &mdash; free with any conference ticket. Build with{' '}
                <strong className="text-[#120838]">Databricks</strong> under the{' '}
                <strong className="text-[#120838]">MIT License</strong> for a{' '}
                <strong className="text-[#120838]">₹12,000 prize pool</strong>.
              </p>
            </div>

            <div className="stack-trace-actions flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="/tickets"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('/tickets', true);
                }}
                className="btn btn--primary btn--sm stack-trace-cta-primary inline-flex items-center gap-1.5"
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
                <span>Guidelines</span>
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
        </div>
      </div>
    </section>
  );
};

export default DncExperienceZones;
