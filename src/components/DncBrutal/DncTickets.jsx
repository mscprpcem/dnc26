import React, { useState, useEffect } from 'react';
import { WhatsAppIcon } from '../ui/SocialIcons.jsx';
import {
  fetchKonfhubTickets,
  KONFHUB_EVENT_URL,
} from '../../utils/konfhubApi.js';
import { Calendar, Check, Sparkles, Ticket } from 'lucide-react';
import { KonfhubWidgetButton } from './KonfhubWidgetButton.jsx';

export const DncTickets = ({
  onOpenCheckout,
  isStandalonePage = false,
  hideSoldOut = false,
  sectionId = 'tickets',
  bandClass = '',
  eyebrowText = 'Official Delegate Passes · Jan 3, 2027',
  headingNode = null,
  ledeText = "Select your pass below to attend Central India's largest Microsoft developer summit at PRPCEM Amravati.",
}) => {
  const [tiers, setTiers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch live ticket details from KonfHub API on mount so hidden/removed passes never flash
  useEffect(() => {
    let isMounted = true;
    fetchKonfhubTickets()
      .then((result) => {
        if (isMounted && result && Array.isArray(result.tickets)) {
          setTiers(result.tickets);
        }
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const handleBookTicket = (tier) => {
    if (onOpenCheckout) {
      onOpenCheckout(tier);
    } else {
      window.open(KONFHUB_EVENT_URL, '_blank', 'noopener,noreferrer');
    }
  };

  const visibleTiers = hideSoldOut
    ? tiers.filter(
        (f) =>
          !(
            f.isSoldOut ||
            f.status === 'Sold Out' ||
            f.urgencyText?.toLowerCase() === 'sold out'
          )
      )
    : tiers;

  return (
    <section
      className={isStandalonePage ? 'py-2' : `section ${bandClass}`.trim()}
      id={sectionId}
      style={{ scrollMarginTop: '80px' }}
    >
      <div className={isStandalonePage ? 'w-full' : 'wrap'}>
        {!isStandalonePage && (
          <div className="sechead sechead--center">
            <p className="eyebrow" style={{ justifyContent: 'center' }}>
              {eyebrowText}
            </p>
            <h2 className="h-sec">
              {headingNode || (
                <>
                  Delegate Passes &amp;
                  <br />
                  Registration.
                </>
              )}
            </h2>
            <p className="lede" style={{ marginInline: 'auto' }}>
              {ledeText}
            </p>
          </div>
        )}

        {/* Passes Grid */}
        {isLoading ? (
          <div className="fares dnc-passes-grid fares--two" id="fares" aria-busy="true">
            {[0, 1].slice(0, hideSoldOut ? 1 : 2).map((n) => (
              <div
                key={n}
                className="fcard border-2 border-stone-200 bg-white/80 animate-pulse"
                style={{ minHeight: '360px' }}
              />
            ))}
          </div>
        ) : visibleTiers.length === 0 ? (
          <div className="text-center py-10 px-6 rounded-2xl border-2 border-[#120838]/20 bg-white max-w-xl mx-auto mb-8">
            <p className="font-mono text-sm font-bold text-[#120838] mb-3">
              Passes are currently unavailable online. Check KonfHub for live ticket status.
            </p>
            <a
              href={KONFHUB_EVENT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--md inline-flex items-center gap-2"
            >
              <Ticket className="w-4 h-4 shrink-0" />
              <span>Open KonfHub</span>
            </a>
          </div>
        ) : (
        <div
          className={`fares dnc-passes-grid ${
            visibleTiers.length === 1
              ? 'fares--one'
              : visibleTiers.length === 2
                ? 'fares--two'
                : ''
          }`}
          id="fares"
        >
          {visibleTiers.map((f) => {
            const isFeatured = Boolean(f.isPopular);
            const isVip = f.slug === 'premium' || f.tier === 'VIP';
            const isSoldOut = Boolean(
              f.isSoldOut ||
                f.status === 'Sold Out' ||
                f.urgencyText?.toLowerCase() === 'sold out'
            );

            const perksList =
              f.parsedPerks && f.parsedPerks.length
                ? f.parsedPerks
                : (f.perks || []).map((text) => ({ text, linkUrl: null, linkText: null }));

            const badgeStyle = !isSoldOut
              ? {
                  color: f.badgeColor || (isVip ? '#92400E' : f.color || '#512BD4'),
                  borderColor: f.badgeBorder || f.color || '#512BD4',
                  background: f.badgeBg || (isVip ? '#FEF3C7' : '#EEEAFB'),
                }
              : undefined;

            return (
              <div
                key={f.id || f.name}
                className={`fcard ${
                  isFeatured
                    ? 'is-featured relative border-[3px] border-[#512BD4] shadow-[8px_8px_0px_#512BD4]'
                    : ''
                } ${isVip ? 'fcard--vip border-[2.5px] border-[#D97706] shadow-[6px_6px_0px_#F7B548]' : ''} ${
                  isSoldOut ? 'border-2 border-stone-300 bg-stone-50/60 opacity-90' : ''
                }`}
                style={{
                  '--tc': f.color,
                  background: isSoldOut
                    ? '#FCFAFA'
                    : isFeatured
                      ? '#FAF8FF'
                      : isVip
                        ? '#FFFDF5'
                        : '#FFFFFF',
                  zIndex: isFeatured ? 2 : 1,
                }}
              >
                {/* Popular Badge Flag */}
                {isFeatured && !isSoldOut && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#512BD4] text-white px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider shadow-[2px_2px_0px_#120838] flex items-center gap-1.5 whitespace-nowrap">
                    <Sparkles className="w-3.5 h-3.5 text-[#FFD13B]" />
                    <span>Most Popular</span>
                  </div>
                )}

                {/* Card Header */}
                <div className="flex items-center justify-between gap-2 mb-2 pt-1">
                  <span
                    className={`fcard__badge text-[11px] font-mono font-bold px-2.5 py-1 rounded-md border ${
                      isSoldOut ? 'bg-rose-50 text-rose-700 border-rose-300' : ''
                    }`}
                    style={badgeStyle}
                  >
                    {isSoldOut ? `${f.tier} · Sold Out` : f.badge}
                  </span>
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#5C5577]">
                    {f.tier}
                  </span>
                </div>

                {/* Price & Availability Display */}
                <div className="my-2 pb-3 border-b-2 border-stone-200/80">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className={`text-3xl sm:text-4xl font-mono font-black ${
                          isSoldOut ? 'text-stone-400 line-through' : 'text-[#120838]'
                        }`}
                      >
                        {f.currencySymbol}
                        {f.price}
                      </span>
                      <span className="text-xs font-mono text-stone-500 uppercase">
                        / Full-Day Pass
                      </span>
                    </div>
                    {isSoldOut && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-600 text-white font-mono font-black text-[10px] uppercase tracking-wider shadow-[1px_1px_0px_#120838]">
                        Sold Out
                      </span>
                    )}
                  </div>

                  <h3 className="fcard__title mt-1.5">
                    <span className="text-lg sm:text-xl font-bold">{f.name}</span>
                  </h3>

                  {!isSoldOut && (
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 text-[10.5px] font-mono text-stone-600 bg-stone-100 px-2 py-0.5 rounded border border-stone-200/80">
                        <Calendar className="w-3 h-3 text-[#512BD4]" />
                        <span>{f.availableTill || 'Available Till: 30th Dec 2026, 06:00 PM'}</span>
                      </span>
                      {f.urgencyText && (
                        <span className="text-[11px] font-mono font-bold text-rose-600">
                          {f.urgencyText}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Pass Perks */}
                <div className="my-3.5 flex-1">
                  <ul className="space-y-2 text-xs text-stone-700">
                    {perksList.map((perk, idx) => {
                      const hasLink = Boolean(perk.linkUrl && perk.linkText && perk.text.includes(perk.linkText));
                      if (hasLink) {
                        const [before, ...afterParts] = perk.text.split(perk.linkText);
                        const after = afterParts.join(perk.linkText);
                        return (
                          <li key={idx} className="flex items-start gap-2 leading-snug">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]" />
                            <span>
                              {before}
                              <a
                                href={perk.linkUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#512BD4] font-bold underline hover:text-[#4122AA]"
                              >
                                {perk.linkText}
                              </a>
                              {after}
                            </span>
                          </li>
                        );
                      }

                      return (
                        <li key={idx} className="flex items-start gap-2 leading-snug">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5 stroke-[2.5]" />
                          <span>{perk.text}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Action */}
                <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column' }}>
                  {isSoldOut ? (
                    <button
                      type="button"
                      disabled
                      className="w-full justify-center flex items-center gap-2 py-3 px-4 rounded-xl font-mono font-bold text-xs sm:text-sm uppercase tracking-wider bg-stone-200 text-stone-500 border-2 border-stone-300 cursor-not-allowed select-none shadow-none"
                    >
                      <span>Passes Sold Out</span>
                    </button>
                  ) : f.buttonId ? (
                    <KonfhubWidgetButton
                      buttonId={f.buttonId}
                      ticketName={f.name}
                      onClickFallback={() => handleBookTicket(f)}
                    />
                  ) : (
                    <button
                      type="button"
                      className="btn btn--primary btn--md w-full justify-center cursor-pointer"
                      onClick={() => handleBookTicket(f)}
                    >
                      <Ticket className="w-4 h-4 shrink-0" />
                      <span>Book {f.name}</span>
                      <svg className="btn__arrow shrink-0" width="14" height="14" aria-hidden="true">
                        <use href="#i-arrow" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        )}

        {/* Offer Bar */}
        <div className="offerbar">
          <div className="flex items-center gap-3">
            <span className="offerbar__tag">
              <span>Group Delegation</span>
            </span>
            <p>
              Bringing 10 or more student developers from your college or team? Contact us directly for bulk institutional discount passes.
            </p>
          </div>
          <a
            className="offerbar__cta"
            href="https://wa.me/919359982959?text=Hi%20MSC%20PRPCEM!%20We're%20a%20group%20of%2010%2B%20planning%20to%20attend%20.NET%20Conf%202026."
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
            <span>Message on WhatsApp</span>
            <svg className="btn__arrow" width="15" height="15" aria-hidden="true">
              <use href="#i-arrow" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default DncTickets;
