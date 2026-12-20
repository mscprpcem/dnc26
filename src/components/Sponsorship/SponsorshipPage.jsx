import React, { useEffect } from 'react';
import '../DncBrutal/DncBrutalStyles.css';
import DncWarliSprites from '../DncBrutal/DncWarliSprites.jsx';
import DncFooter from '../DncBrutal/DncFooter.jsx';
import { ArrowLeft, Mail, Lock } from 'lucide-react';

export const SponsorshipPage = ({ onBack }) => {
  useEffect(() => {
    const originalTitle = document.title;
    document.title = 'Sponsorships Closed | .NET Conf 2026 Amravati';
    window.scrollTo({ top: 0, behavior: 'smooth' });

    return () => {
      document.title = originalTitle;
    };
  }, []);

  const handleGoBack = () => {
    if (onBack) {
      onBack();
    } else {
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  const handleViewSponsors = (e) => {
    e.preventDefault();
    window.history.pushState({}, '', '/sponsors');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <div className="sponsorship-page min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
      <DncWarliSprites />

      {/* Topbar */}
      <header className="sticky top-0 z-40 border-b-2 border-[#120838] bg-white/95 backdrop-blur-sm">
        <div className="wrap py-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleGoBack}
            className="btn btn--ghost btn--sm inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          <span className="font-mono text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#FFE4E6] text-[#9F1239] border border-[#120838]">
            Sponsorships Closed
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center py-16 px-4">
        <div className="wrap max-w-2xl">
          <div className="sticker bg-white p-6 sm:p-10 text-center space-y-5">
            <div className="w-12 h-12 mx-auto rounded-xl bg-[#EDE9FE] border-2 border-[#120838] shadow-[3px_3px_0px_#120838] flex items-center justify-center">
              <Lock className="w-6 h-6 text-[#512BD4]" />
            </div>

            <div className="space-y-2">
              <p className="eyebrow" style={{ justifyContent: 'center' }}>
                .NET Conf 2026 Amravati
              </p>
              <h1 className="h-sec" style={{ marginBottom: 0 }}>
                Sponsorships Are Closed
              </h1>
            </div>

            <p className="lede" style={{ marginInline: 'auto', maxWidth: '48ch' }}>
              Thank you to everyone who supported and partnered with .NET Conf 2026 Amravati. Sponsorship inquiries and tier applications are no longer open for this edition.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href="/sponsors"
                onClick={handleViewSponsors}
                className="btn btn--primary btn--sm inline-flex items-center gap-1.5"
              >
                <span>View Our Sponsors &amp; Partners</span>
                <svg className="btn__arrow" width="16" height="16" aria-hidden="true">
                  <use href="#i-arrow" />
                </svg>
              </a>

              <a
                href="/press-kit.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost btn--sm inline-flex items-center gap-1.5"
              >
                <span>Official Press Kit (PDF)</span>
              </a>

              <a
                href="mailto:dotnetconfamt@prpotepatilengg.ac.in"
                className="btn btn--ghost btn--sm inline-flex items-center gap-1.5"
              >
                <Mail className="w-4 h-4" />
                <span>General Email</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      <DncFooter />
    </div>
  );
};

export default SponsorshipPage;
