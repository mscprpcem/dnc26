import React from 'react';
import { Gift, Package, Sparkles } from 'lucide-react';

const SWAG_PREVIEW_SLOTS = [
  { id: '01', label: 'Swag Drop 01', Icon: Gift },
  { id: '02', label: 'Swag Drop 02', Icon: Sparkles },
  { id: '03', label: 'Swag Drop 03', Icon: Package },
];

export const DncSwags = () => {
  return (
    <section className="section band--sky" id="swags" style={{ scrollMarginTop: '80px' }}>
      <div className="wrap">
        <div className="sechead sechead--split">
          <div>
            <p className="eyebrow">
              <Gift className="w-3.5 h-3.5 text-[#512BD4]" />
              <span>Official Conference Swags</span>
            </p>
            <h2 className="h-sec" style={{ marginBottom: 0 }}>
              Summit Swags.<br />Coming Soon.
            </h2>
          </div>
          <p className="lede">
            Official .NET Conf 2026 Amravati swags will be shared right here soon &mdash; stay tuned for the full drop reveal.
          </p>
        </div>

        <div className="bg-white border-[2.5px] border-[#120838] rounded-2xl p-5 sm:p-8 shadow-[6px_6px_0px_#D600AA]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[#F7B548] text-[#120838] border-2 border-[#120838] shadow-[2px_2px_0px_#120838]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Coming Soon</span>
            </span>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#5C5577]">
              Swag reveal updates on the way
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {SWAG_PREVIEW_SLOTS.map(({ id, label, Icon }) => (
              <div
                key={id}
                className="rounded-xl border-2 border-dashed border-[#512BD4]/40 bg-[#FAF8FF] p-6 flex flex-col items-center justify-center text-center gap-2.5"
              >
                <div className="w-11 h-11 rounded-xl bg-white border-2 border-[#120838] shadow-[2px_2px_0px_#512BD4] flex items-center justify-center text-[#512BD4]">
                  <Icon className="w-5 h-5" />
                </div>
                <p className="font-mono text-xs font-black uppercase tracking-wider text-[#120838]">
                  {label}
                </p>
                <span className="font-mono text-[11px] font-bold uppercase px-2.5 py-0.5 rounded bg-[#EDE9FE] text-[#512BD4]">
                  Coming Soon
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DncSwags;

