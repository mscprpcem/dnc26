import React, { useEffect } from 'react';
import { ArrowRight, Check, FileText, Trophy, X } from 'lucide-react';
import { scrollToSection } from '../../utils/sectionRouter.js';

const PRIZE_SLABS = [
  { place: '1st Prize', total: '₹5,000', note: '₹3k cash + ₹2k prizes' },
  { place: '2nd Prize', total: '₹4,000', note: '₹2k cash + ₹2k prizes' },
  { place: '3rd Prize', total: '₹3,000', note: '₹1k cash + ₹2k prizes' },
];

export const OpenSourceChallengePopup = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const openChallengePage = (withRegisterHash = false) => {
    onClose();
    if (withRegisterHash) {
      window.history.pushState({}, '', '/oss#challenge-register');
      window.dispatchEvent(new PopStateEvent('popstate'));
      return;
    }
    scrollToSection('/oss', true);
  };

  return (
    <div
      className="oss-popup-overlay fixed inset-0 z-[320] bg-black/65 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto overscroll-contain"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="oss-popup-title"
    >
      <div className="oss-popup-card relative w-full max-w-lg bg-white border-[2.5px] border-[#120838] rounded-2xl shadow-[6px_6px_0px_#512BD4] overflow-hidden">
        {/* Top Header */}
        <div className="oss-popup-header flex items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-3.5 bg-[#FEF3C7] border-b-2 border-[#120838]">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-7 h-7 rounded-md bg-[#D97706] text-white border border-[#120838] flex items-center justify-center shrink-0">
              <Trophy className="w-4 h-4" />
            </span>
            <span className="font-mono text-[11px] sm:text-xs font-black uppercase tracking-wider text-[#120838] truncate">
              STACK TRACE &middot; Open Source Challenge
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Open Source Challenge popup"
            className="w-8 h-8 rounded-lg bg-white hover:bg-[#FFE4E6] text-[#120838] border-2 border-[#120838] shadow-[2px_2px_0px_#120838] flex items-center justify-center cursor-pointer shrink-0 transition-colors"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Body */}
        <div className="oss-popup-body p-4 sm:p-6 space-y-4">
          <div>
            <h2
              id="oss-popup-title"
              className="font-display font-black text-2xl sm:text-3xl text-[#120838] tracking-tight leading-tight"
            >
              Win Prizes Worth <span className="text-[#512BD4]">₹12,000</span>
            </h2>
            <p className="font-sans text-xs sm:text-sm text-stone-700 mt-1.5 leading-relaxed">
              Individual open-source challenge included at{' '}
              <strong className="text-[#120838]">₹0 extra fee</strong> for anyone who buys a
              .NET Conf 2026 Amravati ticket.
            </p>
          </div>

          {/* 3 Prize Slabs */}
          <div className="oss-popup-prizes grid grid-cols-3 gap-2.5">
            {PRIZE_SLABS.map((slab) => (
              <div
                key={slab.place}
                className="oss-popup-prize-box rounded-xl bg-[#FAF8FF] border border-[#120838]/30 p-2.5 text-center shadow-[2px_2px_0px_#120838]"
              >
                <div className="font-mono text-[10px] font-bold uppercase text-[#512BD4]">
                  {slab.place}
                </div>
                <div className="font-display font-black text-lg sm:text-xl text-[#120838] mt-0.5">
                  {slab.total}
                </div>
                <div className="font-sans text-[10px] text-stone-600 leading-tight mt-0.5">
                  {slab.note}
                </div>
              </div>
            ))}
          </div>

          {/* Key Requirements */}
          <ul className="space-y-1.5 text-xs sm:text-sm text-stone-700 bg-[#F8F9FE] border border-black/15 rounded-xl p-3">
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#512BD4] shrink-0 mt-0.5 stroke-[2.5]" />
              <span>
                <strong className="text-[#120838]">Individual Only:</strong> Any conference ticket
                holder is eligible (no extra fee).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#512BD4] shrink-0 mt-0.5 stroke-[2.5]" />
              <span>
                <strong className="text-[#120838]">Mandatory Stack:</strong> IBM Bob workflow +
                Databricks integration + MIT License on GitHub.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#512BD4] shrink-0 mt-0.5 stroke-[2.5]" />
              <span>
                <strong className="text-[#120838]">Open Problem Statement:</strong> Build anything
                useful across 7 categories.
              </span>
            </li>
          </ul>

          {/* Actions */}
          <div className="oss-popup-actions flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => openChallengePage(true)}
              className="btn btn--primary btn--sm flex-1 justify-center cursor-pointer inline-flex items-center gap-1.5"
            >
              <span>Register Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => openChallengePage(false)}
              className="btn btn--gold btn--sm flex-1 justify-center cursor-pointer inline-flex items-center gap-1.5"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View Guidelines</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OpenSourceChallengePopup;

