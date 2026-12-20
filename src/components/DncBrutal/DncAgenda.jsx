import React from 'react';
import { Calendar } from 'lucide-react';

/**
 * Tall Neo-Brutalist curly bracket framing the timeline board.
 */
const TimelineCurlyBrace = ({ side }) => (
  <div
    aria-hidden="true"
    className={`timeline-brace timeline-brace--${side} is-active`}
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

const SCHEDULE_ITEMS = [
  {
    time: '08:30 – 09:00',
    title: 'Doors Open · Registration & Morning Coffee',
    desc: 'Doors open, badges, morning coffee, and delegate check-in at the foyer.',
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
    time: '17:15 – 17:30',
    title: 'Tech Quiz',
    desc: 'Interactive general technology quiz across AI, cloud, data, and developer platforms.',
    isConfirmed: true,
  },
  {
    time: '17:30 – 18:00',
    title: 'Closing Ceremony · Swag & Group Photo',
    desc: 'Certificates of participation, exclusive collectibles, and community group photo.',
    isConfirmed: true,
  },
];

export const DncAgenda = () => {
  return (
    <section className="section band--paper2" id="schedule" style={{ scrollMarginTop: '80px' }}>
      <div className="wrap">
        <div className="sechead sechead--split">
          <div>
            <p className="eyebrow">
              <Calendar className="w-3.5 h-3.5 text-[#512BD4]" />
              <span>Schedule &amp; Agenda · Sunday, 3 January 2027</span>
            </p>
            <h2 className="h-sec" style={{ marginBottom: 0 }}>
              One power-packed day.<br />January 3, 2027.
            </h2>
          </div>
          <p className="lede">
            Everything happens on <strong>Sunday, 3 January 2027</strong> &mdash; welcome kickoff, deep-dive technical sessions across Generative AI, GitHub Copilot, Azure Cloud, and Modern .NET, sponsored talks, Tech Quiz, and closing ceremony.
          </p>
        </div>

        <div className="timeline-stage">
          <TimelineCurlyBrace side="left" />

          <div className="timeline-board">
            <div className="timeline-panels">
              <div className="timeline-panel is-active">
                {SCHEDULE_ITEMS.map((item, idx) => (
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
            </div>
          </div>

          <TimelineCurlyBrace side="right" />
        </div>
      </div>
    </section>
  );
};

export default DncAgenda;
