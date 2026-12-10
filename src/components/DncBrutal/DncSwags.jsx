import React from 'react';
import { ArrowRight, Gift, Package, Trophy } from 'lucide-react';
import { scrollToSection } from '../../utils/sectionRouter.js';

const QUIZ_SWAG_ITEMS = [
  {
    id: 'hoodie',
    name: '.NET Conf Hoodie',
    rankTag: 'Quiz · 1st Rank Prize',
    tagBg: '#FEF3C7',
    tagColor: '#B45309',
    image: '/swags/swag-hoodie.jpg',
    description: 'Matte black pullover hoodie with crisp .NET Conf Amravati </> chest branding.',
  },
  {
    id: 'tshirt',
    name: '.NET Conf T-Shirt',
    rankTag: 'Quiz · 2nd Rank Prize',
    tagBg: '#EDE9FE',
    tagColor: '#512BD4',
    image: '/swags/swag-tshirt.jpg',
    description: 'Signature .NET purple crew-neck cotton tee featuring .NET Conf Amravati </> print.',
  },
  {
    id: 'notebook',
    name: 'Hardcover Dev Notebook',
    rankTag: 'Quiz · 3rd Rank Prize',
    tagBg: '#E0F2FE',
    tagColor: '#0369A1',
    image: '/swags/swag-notebook.jpg',
    description: 'Matte black hardcover journal with elastic strap and .NET Conf Amravati </> cover.',
  },
  {
    id: 'bottle',
    name: 'Insulated Sipper Bottle',
    rankTag: 'Quiz · Top 3 Ranks',
    tagBg: '#DCFCE7',
    tagColor: '#15803D',
    image: '/swags/swag-bottle.jpg',
    description: 'Matte black stainless steel insulated bottle with brushed cap and </> emblem.',
  },
  {
    id: 'stickers',
    name: 'Developer Sticker Pack',
    rankTag: 'Quiz Prize Kit',
    tagBg: '#FCE7F3',
    tagColor: '#BE185D',
    image: '/swags/swag-stickers.jpg',
    description: 'Glossy die-cut .NET, Apache Kafka, </> code, and MSC-PRPCEM Microsoft Student Club vinyl stickers.',
  },
  {
    id: 'pen',
    name: 'GitHub Workflow Pens',
    rankTag: 'Quiz Prize Kit',
    tagBg: '#F1F5F9',
    tagColor: '#334155',
    image: '/swags/swag-pen.jpg',
    description: 'Official GitHub COMMIT · MERGE · FORK developer pens.',
  },
];

const QUIZ_PRIZE_KITS = [
  {
    rank: '1st Rank · Champion',
    bundle: 'Hoodie + Bottle + Sticker Pack + GitHub Pens',
  },
  {
    rank: '2nd Rank · Runner-up',
    bundle: 'Purple T-Shirt + Bottle + Sticker Pack + GitHub Pens',
  },
  {
    rank: '3rd Rank · Achiever',
    bundle: 'Hardcover Notebook + Bottle + Sticker Pack + GitHub Pens',
  },
];

export const DncSwags = () => {
  return (
    <section className="section band--sky" id="swags" style={{ scrollMarginTop: '80px' }}>
      <div className="wrap">
        <div className="sechead sechead--split">
          <div>
            <p className="eyebrow">
              <Gift className="w-3.5 h-3.5 text-[#512BD4]" />
              <span>Official Quiz Prizes &amp; Summit Swags</span>
            </p>
            <h2 className="h-sec" style={{ marginBottom: 0 }}>
              Quiz Prizes Revealed.<br />More Swags Coming Soon.
            </h2>
          </div>
          <p className="lede">
            These 6 official collectibles make up the <strong>Quiz Prizes</strong> for top performers at .NET Conf 2026 Amravati &mdash;{' '}
            <strong>Open Source Challenge prizes</strong> and other conference swag drops will be unveiled separately soon.
          </p>
        </div>

        {/* Quiz Prizes Sub-label Bar */}
        <div className="swags-category-bar mb-4 flex flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 rounded-xl bg-white border-2 border-[#120838] shadow-[3px_3px_0px_#512BD4]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-[10px] sm:text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#FEF3C7] text-[#B45309] border border-[#120838]">
              Quiz Prizes Only
            </span>
            <h3 className="font-display font-black text-sm sm:text-base text-[#120838]">
              Tech Quiz Winner Merchandise (Ranks 1&ndash;3)
            </h3>
          </div>
          <span className="font-mono text-[11px] font-bold text-stone-600">
            OSS Challenge &amp; Other Swags Coming Soon
          </span>
        </div>

        {/* 6 Individual Quiz Swag Cards */}
        <div className="swags-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {QUIZ_SWAG_ITEMS.map((item) => (
            <article
              key={item.id}
              className="swags-card bg-white border-[2.5px] border-[#120838] rounded-2xl overflow-hidden shadow-[5px_5px_0px_#120838] hover:shadow-[6px_6px_0px_#512BD4] hover:-translate-y-0.5 transition-all flex flex-col"
            >
              <div className="swags-card__media relative w-full aspect-square bg-[#FAF8FF] border-b-2 border-[#120838] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>

              <div className="swags-card__body p-4 sm:p-5 flex-1 flex flex-col justify-between gap-2.5">
                <div>
                  <span
                    className="inline-block font-mono text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded border border-black/25 mb-2"
                    style={{ background: item.tagBg, color: item.tagColor }}
                  >
                    {item.rankTag}
                  </span>
                  <h3 className="font-display font-black text-lg text-[#120838] leading-snug">
                    {item.name}
                  </h3>
                  <p className="font-sans text-xs sm:text-[13px] text-stone-600 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Quiz Prize Rank Bundles */}
        <div className="swags-winner-box mt-6 bg-white border-[2.5px] border-[#120838] rounded-2xl p-5 sm:p-6 shadow-[5px_5px_0px_#D600AA]">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <div>
              <p className="eyebrow" style={{ marginBottom: '0.2rem' }}>
                Tech Quiz Rewards
              </p>
              <h3 className="font-display font-black text-lg sm:text-xl text-[#120838]">
                Quiz Winner Swag Kits (Top 3 Ranks)
              </h3>
            </div>

            <div className="swags-actions flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="/tickets"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('/tickets', true);
                }}
                className="btn btn--gold btn--sm inline-flex items-center gap-1.5"
              >
                <span>Register for Quiz</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="swags-winner-packs grid grid-cols-1 md:grid-cols-3 gap-3">
            {QUIZ_PRIZE_KITS.map((kit) => (
              <div
                key={kit.rank}
                className="rounded-xl bg-[#FAF8FF] border border-black/20 px-4 py-3 shadow-[2px_2px_0px_#120838]"
              >
                <p className="font-mono text-[11px] font-black uppercase text-[#512BD4]">
                  {kit.rank}
                </p>
                <p className="font-sans text-xs sm:text-sm font-bold text-[#120838] mt-1">
                  {kit.bundle}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Coming Soon: Open Source Challenge Prizes & Other Swags */}
        <div className="swags-coming-grid grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
          {/* OSS Prizes Coming Soon */}
          <div className="swags-coming-card rounded-2xl border-[2.5px] border-dashed border-[#512BD4] bg-white/95 p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[4px_4px_0px_#512BD4]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#EDE9FE] text-[#512BD4] border border-[#120838]">
                  <Trophy className="w-3 h-3" />
                  Open Source Challenge
                </span>
                <span className="font-mono text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#FEF3C7] text-[#B45309] border border-[#120838]">
                  Coming Soon
                </span>
              </div>
              <h3 className="font-display font-black text-lg text-[#120838]">
                Open Source Challenge Prizes &amp; Swags
              </h3>
              <p className="font-sans text-xs sm:text-[13px] text-stone-600 mt-1.5 leading-relaxed">
                Dedicated winner swags for the ₹12,000 STACK TRACE Open Source Challenge (separate from Quiz Prizes) will be revealed soon.
              </p>
            </div>

            <div className="swags-actions flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="/oss"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('/oss', true);
                }}
                className="btn btn--primary btn--sm inline-flex items-center gap-1.5"
              >
                <span>Open Source Challenge</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Other Conference Swags Coming Soon */}
          <div className="swags-coming-card rounded-2xl border-[2.5px] border-dashed border-[#120838]/45 bg-white/95 p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-[4px_4px_0px_#120838]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#E0F2FE] text-[#0369A1] border border-[#120838]">
                  <Package className="w-3 h-3" />
                  Additional Merchandise
                </span>
                <span className="font-mono text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded bg-[#FEF3C7] text-[#B45309] border border-[#120838]">
                  Coming Soon
                </span>
              </div>
              <h3 className="font-display font-black text-lg text-[#120838]">
                More Swags &amp; Conference Goodies
              </h3>
              <p className="font-sans text-xs sm:text-[13px] text-stone-600 mt-1.5 leading-relaxed">
                More attendee swag packs, partner collectibles, and summit goodies will be announced here ahead of 2&ndash;3 Jan 2027.
              </p>
            </div>

            <div className="swags-actions flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href="/tickets"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('/tickets', true);
                }}
                className="btn btn--ghost btn--sm inline-flex items-center gap-1.5"
              >
                <span>Get Delegate Pass</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DncSwags;
