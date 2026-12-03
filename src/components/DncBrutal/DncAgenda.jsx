import React, { useEffect, useRef, useState } from 'react';
import { Calendar } from 'lucide-react';

const STICKY_TOP_PX = 74;
const SWITCH_TO_DAY2 = 0.5;
const SWITCH_TO_DAY1 = 0.42;

/**
 * Tall Neo-Brutalist curly bracket framing the active side of the timeline board.
 */
const TimelineCurlyBrace = ({ side, isActive }) => (
  <div
    aria-hidden="true"
    className={`timeline-brace timeline-brace--${side} ${isActive ? 'is-active' : 'is-inactive'}`}
  >
    <div className="timeline-brace__inner">
      <svg viewBox="0 0 28 24" className="timeline-brace__cap" fill="none">
        <path
          d="M 14 24 L 14 14 C 14 6.5, 17.5 3.5, 25 3.5"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <svg viewBox="0 0 28 10" preserveAspectRatio="none" className="timeline-brace__spine" fill="none">
        <line
          x1="14"
          y1="-1"
          x2="14"
          y2="11"
          stroke="currentColor"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <svg viewBox="0 0 28 40" className="timeline-brace__mid" fill="none">
        <path
          d="M 14 0 C 14 12, 10 17.5, 3 20 C 10 22.5, 14 28, 14 40"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <svg viewBox="0 0 28 10" preserveAspectRatio="none" className="timeline-brace__spine" fill="none">
        <line
          x1="14"
          y1="-1"
          x2="14"
          y2="11"
          stroke="currentColor"
          strokeWidth="3"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <svg viewBox="0 0 28 24" className="timeline-brace__cap" fill="none">
        <path
          d="M 14 0 L 14 10 C 14 17.5, 17.5 20.5, 25 20.5"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  </div>
);

export const DncAgenda = () => {
  const [activeDay, setActiveDay] = useState(1);
  const trackRef = useRef(null);
  const pinRef = useRef(null);
  const boardRef = useRef(null);
  const activeDayRef = useRef(1);
  const lockUntilRef = useRef(0);

  activeDayRef.current = activeDay;

  useEffect(() => {
    let rafId = null;

    const syncFromScroll = () => {
      rafId = null;
      const trackEl = trackRef.current;
      const pinEl = pinRef.current;
      if (!trackEl || !pinEl) return;

      const travel = trackEl.offsetHeight - pinEl.offsetHeight;
      if (travel <= 160) {
        boardRef.current?.style.setProperty('--agenda-progress', '0');
        return;
      }

      const rect = trackEl.getBoundingClientRect();
      const rawProgress = (STICKY_TOP_PX - rect.top) / travel;
      const clampedProgress = Math.max(0, Math.min(1, rawProgress));
      boardRef.current?.style.setProperty('--agenda-progress', clampedProgress.toFixed(4));

      if (performance.now() < lockUntilRef.current) return;

      const current = activeDayRef.current;
      if (current === 1 && clampedProgress >= SWITCH_TO_DAY2) {
        activeDayRef.current = 2;
        setActiveDay(2);
      } else if (current === 2 && clampedProgress <= SWITCH_TO_DAY1) {
        activeDayRef.current = 1;
        setActiveDay(1);
      }
    };

    const scheduleSync = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(syncFromScroll);
    };

    syncFromScroll();
    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
    };
  }, []);

  const handleDaySelect = (day) => {
    activeDayRef.current = day;
    setActiveDay(day);

    const trackEl = trackRef.current;
    const pinEl = pinRef.current;
    if (!trackEl || !pinEl) return;

    const travel = trackEl.offsetHeight - pinEl.offsetHeight;
    if (travel <= 160) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const trackDocTop = window.scrollY + trackEl.getBoundingClientRect().top;
    const targetRatio = day === 1 ? 0.14 : 0.72;
    const targetScrollY = Math.max(0, trackDocTop - STICKY_TOP_PX + travel * targetRatio);

    lockUntilRef.current = reducedMotion ? 0 : performance.now() + 650;
    window.scrollTo({
      top: targetScrollY,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const scheduleDays = {
    1: [
      {
        time: '08:30',
        title: 'Gates open · Registration & Morning Coffee',
        desc: 'Doors open, badges, and delegate check-in at the foyer.',
        isConfirmed: true,
      },
      {
        time: '-- : --',
        isConfirmed: false,
        barWidth: '76%',
      },
      {
        time: '-- : --',
        isConfirmed: false,
        barWidth: '54%',
      },
      {
        time: '-- : --',
        isConfirmed: false,
        barWidth: '82%',
      },
      {
        time: '13:00 – 14:00',
        title: 'Delegate Buffet Lunch & Networking',
        desc: 'Catered auditorium lunch and networking discussions at the campus lounge.',
        isConfirmed: true,
      },
      {
        time: '-- : --',
        isConfirmed: false,
        barWidth: '66%',
      },
      {
        time: '-- : --',
        isConfirmed: false,
        barWidth: '50%',
      },
      {
        time: '17:15 – 17:30',
        title: 'Tech Quiz',
        desc: 'Interactive general technology quiz across AI, cloud, data, and developer platforms.',
        isConfirmed: true,
      },
      {
        time: '17:30',
        title: 'Day 1 Closing · Wrap-up & Networking',
        desc: 'Day 1 session recap, community discussions, and preview for Day 2.',
        isConfirmed: true,
      },
    ],
    2: [
      {
        time: '08:30 – 09:00',
        title: 'Day 2 Doors Open · Morning Coffee',
        desc: 'Doors open, morning coffee, and delegate check-in at the foyer.',
        isConfirmed: true,
      },
      {
        time: '09:00 – 09:15',
        title: 'Welcome Note, Ice-breaker & MSC PRPCEM Overview',
        desc: 'Welcome note, interactive community ice-breaker, and MSC PRPCEM overview by speaker Rutuja Ghongade.',
        isConfirmed: true,
      },
      {
        time: '-- : --',
        isConfirmed: false,
        barWidth: '72%',
      },
      {
        time: '-- : --',
        isConfirmed: false,
        barWidth: '58%',
      },
      {
        time: '-- : --',
        isConfirmed: false,
        barWidth: '80%',
      },
      {
        time: '13:00 – 14:00',
        title: 'Delegate Buffet Lunch & Networking',
        desc: 'Catered auditorium lunch and networking discussions at the campus lounge.',
        isConfirmed: true,
      },
      {
        time: '14:00 – 14:20',
        title: 'Sponsored Talk · Packt Team',
        desc: 'Special presentation with the Packt team on developer learning pathways, technical publishing, and activating your 1-year complimentary subscription.',
        isConfirmed: true,
      },
      {
        time: '-- : --',
        isConfirmed: false,
        barWidth: '64%',
      },
      {
        time: '-- : --',
        isConfirmed: false,
        barWidth: '52%',
      },
      {
        time: '17:30 – 18:00',
        title: 'Closing Ceremony · Swag & Group Photo',
        desc: 'Certificates of participation, exclusive collectibles, and community group photo.',
        isConfirmed: true,
      },
    ],
  };

  const dayTabs = [
    { day: 1, label: 'Day 1', subtitle: 'Inauguration Day' },
    { day: 2, label: 'Day 2', subtitle: 'Conference Day' },
  ];

  return (
    <section className="section band--paper2" id="schedule" style={{ scrollMarginTop: '80px' }}>
      <div className="wrap">
        <div className="sechead sechead--split">
          <div>
            <p className="eyebrow">
              <Calendar className="w-3.5 h-3.5 text-[#512BD4]" />
              <span>Schedule &amp; Agenda · 2-Day Timeline</span>
            </p>
            <h2 className="h-sec" style={{ marginBottom: 0 }}>
              Two power-packed days.<br />Inauguration &amp; Conference.
            </h2>
          </div>
          <p className="lede">
            <strong>Day 1 is Inauguration Day</strong> with ceremonial grand openings, dignitary addresses, and keynote kickoff. <strong>Day 2 is Conference Day</strong> packed with deep-dive technical sessions across Generative AI, GitHub Copilot, Azure Cloud, and Modern .NET.
          </p>
        </div>
      </div>

      <div ref={trackRef} className="agenda-scroll-track">
        <div ref={pinRef} className="wrap agenda-pin-wrap">
          {/* Day 1 to 2 Switch Control */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Conference schedule days"
              className="inline-flex p-1.5 bg-white border-[2.5px] border-black rounded-2xl shadow-[4px_4px_0px_#120838] select-none"
            >
              {dayTabs.map(({ day, label, subtitle }) => {
                const isSelected = activeDay === day;
                return (
                  <button
                    key={day}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleDaySelect(day)}
                    className={`px-3.5 sm:px-6 py-1.5 sm:py-2 rounded-xl font-mono text-xs sm:text-sm font-black transition-all duration-300 ease-out cursor-pointer flex items-center gap-2 ${
                      isSelected
                        ? 'bg-[#512BD4] text-white shadow-[2px_2px_0px_#120838]'
                        : 'bg-transparent text-stone-700 hover:text-black'
                    }`}
                  >
                    <span>{label}</span>
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded transition-colors duration-300 ease-out ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-600'
                      }`}
                    >
                      {subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fixed-position, fixed-height timeline stage with smooth cross-fade */}
          <div className="timeline-stage">
            <TimelineCurlyBrace side="left" isActive={activeDay === 1} />

            <div ref={boardRef} className="timeline-board">
              <div className="timeline-panels">
                {[1, 2].map((day) => {
                  const isActive = activeDay === day;
                  const stateClass = isActive
                    ? 'is-active'
                    : day === 1
                      ? 'is-hidden-left'
                      : 'is-hidden-right';

                  return (
                    <div
                      key={day}
                      role="tabpanel"
                      aria-hidden={!isActive}
                      className={`timeline-panel ${stateClass}`}
                    >
                      {scheduleDays[day].map((item, idx) => (
                        <div key={idx} className="timeline-row">
                          {/* Left Column: Time */}
                          <div className={`timeline-time ${!item.isConfirmed ? 'is-placeholder' : ''}`}>
                            {item.time}
                          </div>

                          {/* Middle Column: Details or Skeleton Bar */}
                          <div className="timeline-content">
                            {item.isConfirmed ? (
                              <div>
                                <h3 className="timeline-title">{item.title}</h3>
                                <p className="timeline-desc">{item.desc}</p>
                              </div>
                            ) : (
                              <div className="py-2">
                                <span
                                  className="timeline-bar"
                                  style={{ width: item.barWidth }}
                                />
                              </div>
                            )}
                          </div>

                          {/* Right Column: Pill Badge */}
                          <div className="timeline-badge">
                            {item.isConfirmed ? (
                              <span className="timeline-badge--confirmed">
                                CONFIRMED
                              </span>
                            ) : (
                              <span className="timeline-badge--aging">
                                TBA
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>

            <TimelineCurlyBrace side="right" isActive={activeDay === 2} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DncAgenda;
