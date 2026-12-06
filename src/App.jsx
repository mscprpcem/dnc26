import React, { Suspense, lazy, useState, useEffect } from 'react';
import { DncBrutalPage } from './components/DncBrutal/DncBrutalPage.jsx';
import { isKnownRoute, normalizePath, scrollToSection } from './utils/sectionRouter.js';

const CodeOfConductPage = lazy(() => import('./components/CodeOfConduct/CodeOfConductPage.jsx'));
const PrivacyPolicyPage = lazy(() => import('./components/PrivacyPolicy/PrivacyPolicyPage.jsx'));
const SchedulePage = lazy(() => import('./components/Schedule/SchedulePage.jsx'));
const SponsorshipPage = lazy(() => import('./components/Sponsorship/SponsorshipPage.jsx'));
const AttendeeBadgePage = lazy(() => import('./components/AttendeeBadge/AttendeeBadgePage.jsx'));
const ChampionsPage = lazy(() => import('./components/Champions/ChampionsPage.jsx'));
const OpenSourceChallengePage = lazy(() => import('./components/OpenSourceChallenge/OpenSourceChallengePage.jsx'));
const NotFoundPage = lazy(() => import('./components/NotFound/NotFoundPage.jsx'));

const SubpageLoader = () => (
  <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center p-6">
    <div className="inline-flex items-center gap-3 px-5 py-3 bg-white border-2 border-[#120838] rounded-xl shadow-[4px_4px_0px_#512BD4] font-mono text-xs font-bold text-[#120838]">
      <span className="w-3 h-3 rounded-full bg-[#512BD4] animate-ping" aria-hidden="true" />
      <span>Loading page...</span>
    </div>
  </div>
);

const resolveViewFromLocation = (loc) => {
  if (!loc) return 'dnc-brutal';
  const path = normalizePath(loc.pathname);
  if (!isKnownRoute(path)) return 'not-found';

  const search = (loc.search || '').toLowerCase();
  const hash = (loc.hash || '').toLowerCase();

  if (search.includes('view=coc') || hash.includes('coc') || hash.includes('code-of-conduct') || path.includes('code-of-conduct')) {
    return 'coc';
  }
  if (search.includes('view=privacy') || hash.includes('privacy') || path.includes('privacy')) {
    return 'privacy';
  }
  if (search.includes('view=schedule') || hash.includes('schedule-view') || hash.includes('schedule-page') || path === '/schedule-page') {
    return 'schedule';
  }
  if (search.includes('view=sponsorship') || search.includes('view=sponshirp') || hash.includes('sponsorship') || hash.includes('sponshirp') || path === '/sponsorship' || path === '/sponshirp' || path === '/sponsorships') {
    return 'sponsorship';
  }
  if (search.includes('view=badge') || path === '/badge-studio' || path === '/badge-page') {
    return 'badge';
  }
  if (
    search.includes('view=champions') ||
    search.includes('view=referral') ||
    hash.includes('champions') ||
    path === '/champions' ||
    path === '/referral' ||
    path === '/referrals' ||
    path === '/referral-contest' ||
    path === '/leaderboard'
  ) {
    return 'champions';
  }
  if (
    search.includes('view=oss') ||
    search.includes('view=opensource') ||
    search.includes('view=open-source-challenge') ||
    search.includes('view=stack-trace') ||
    search.includes('view=challenge') ||
    hash.includes('open-source-challenge') ||
    hash.includes('opensource') ||
    path === '/oss' ||
    path === '/opensource' ||
    path === '/open-source' ||
    path === '/open-source-challenge' ||
    path === '/stack-trace' ||
    path === '/challenge' ||
    path === '/challenge-guidelines' ||
    path === '/oss-challenge'
  ) {
    return 'open-source-challenge';
  }
  return 'dnc-brutal';
};

export const App = () => {
  const [currentView, setCurrentView] = useState(() => {
    if (typeof window !== 'undefined') {
      return resolveViewFromLocation(window.location);
    }
    return 'dnc-brutal';
  });

  useEffect(() => {
    const checkAndHandleRoute = () => {
      setCurrentView(resolveViewFromLocation(window.location));
    };

    checkAndHandleRoute();

    window.addEventListener('hashchange', checkAndHandleRoute);
    window.addEventListener('popstate', checkAndHandleRoute);
    return () => {
      window.removeEventListener('hashchange', checkAndHandleRoute);
      window.removeEventListener('popstate', checkAndHandleRoute);
    };
  }, []);

  const switchToDncBrutal = () => {
    setCurrentView('dnc-brutal');
    window.location.hash = '';
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 0. 404 / Not Found Interstitial Page
  if (currentView === 'not-found') {
    return (
      <Suspense fallback={<SubpageLoader />}>
        <NotFoundPage
          onRedirectHome={switchToDncBrutal}
          onNavigateToSection={(target) => {
            switchToDncBrutal();
            setTimeout(() => {
              scrollToSection(target);
            }, 150);
          }}
        />
      </Suspense>
    );
  }

  // 1. Code of Conduct Page
  if (currentView === 'coc') {
    return (
      <Suspense fallback={<SubpageLoader />}>
        <CodeOfConductPage onBack={switchToDncBrutal} />
      </Suspense>
    );
  }

  // 1.1 Privacy Policy Page
  if (currentView === 'privacy') {
    return (
      <Suspense fallback={<SubpageLoader />}>
        <PrivacyPolicyPage onBack={switchToDncBrutal} />
      </Suspense>
    );
  }

  // 2. Standalone Schedule Page
  if (currentView === 'schedule') {
    return (
      <Suspense fallback={<SubpageLoader />}>
        <SchedulePage onBack={switchToDncBrutal} />
      </Suspense>
    );
  }

  // 2.1 Standalone Sponsorship & Benefits Page
  if (currentView === 'sponsorship') {
    return (
      <Suspense fallback={<SubpageLoader />}>
        <SponsorshipPage onBack={switchToDncBrutal} />
      </Suspense>
    );
  }

  // 2.2 Dedicated Attendee Badge Studio Page
  if (currentView === 'badge') {
    return (
      <Suspense fallback={<SubpageLoader />}>
        <AttendeeBadgePage onBack={switchToDncBrutal} />
      </Suspense>
    );
  }

  // 2.3 Champions Referral Contest & Leaderboard Page
  if (currentView === 'champions') {
    return (
      <Suspense fallback={<SubpageLoader />}>
        <ChampionsPage onBack={switchToDncBrutal} />
      </Suspense>
    );
  }

  // 2.4 Open Source Challenge Guidelines Page (STACK TRACE Zone)
  if (currentView === 'open-source-challenge') {
    return (
      <Suspense fallback={<SubpageLoader />}>
        <OpenSourceChallengePage onBack={switchToDncBrutal} />
      </Suspense>
    );
  }

  // 3. Main Conference DevFest Experience (Permanent Default)
  return <DncBrutalPage />;
};

export default App;
