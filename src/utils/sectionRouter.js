const PATH_TO_ID = {
  '/': 'top',
  '/home': 'top',
  '/top': 'top',
  '/about': 'about',
  '/overview': 'about',
  '/speakers': 'speakers',
  '/speakerwall': 'speakers',
  '/cfp': 'cfp',
  '/call-for-proposals': 'cfp',
  '/call-for-speakers': 'cfp',
  '/tickets': 'tickets',
  '/passes': 'tickets',
  '/badge': 'badge',
  '/attendee-badge': 'badge',
  '/badge-studio': 'badge-studio',
  '/badge-page': 'badge-studio',
  '/sponsors': 'sponsors',
  '/partners': 'sponsors',
  '/sponsorship': 'sponsorship-page',
  '/sponshirp': 'sponsorship-page',
  '/sponsorships': 'sponsorship-page',
  '/champions': 'champions-page',
  '/referral': 'champions-page',
  '/referrals': 'champions-page',
  '/referral-contest': 'champions-page',
  '/leaderboard': 'champions-page',
  '/collaborators': 'sponsors',
  '/themes': 'themes',
  '/tracks': 'themes',
  '/zones': 'zones',
  '/experience': 'zones',
  '/stack-trace': 'open-source-challenge',
  '/open-source-challenge': 'open-source-challenge',
  '/challenge': 'open-source-challenge',
  '/challenge-guidelines': 'open-source-challenge',
  '/oss-challenge': 'open-source-challenge',
  '/expect': 'expect',
  '/highlights': 'past',
  '/past': 'past',
  '/recap': 'past',
  '/gallery': 'past',
  '/schedule': 'schedule',
  '/agenda': 'schedule',
  '/schedule-page': 'schedule-page',
  '/community': 'community',
  '/stay-connected': 'community',
  '/connect': 'community',
  '/faq': 'faq',
  '/faqs': 'faq',
  '/swags': 'swags',
  '/swag': 'swags',
  '/register': 'register',
  '/register-interest': 'register',
  '/interest': 'register',
  '/code-of-conduct': 'code-of-conduct',
  '/coc': 'code-of-conduct',
  '/privacy': 'privacy-policy',
  '/privacy-policy': 'privacy-policy',
  '/policy': 'privacy-policy',
  '/venue': 'venue',
  '/location': 'venue',
  '/map': 'venue',
  '/gridsmart': 'schedule',
  '/grid': 'schedule',
  '/sessions': 'schedule',
  '/sessionize': 'schedule',
  '/brutal': 'top',
};

const ID_TO_PATH = {
  'top': '/',
  'about': '/about',
  'overview': '/about',
  'speakers': '/speakers',
  'speakerwall': '/speakers',
  'cfp': '/speakers',
  'call-for-speakers': '/speakers',
  'tickets': '/tickets',
  'passes': '/tickets',
  'attendee-badge': '/badge',
  'badge': '/badge',
  'badge-studio': '/badge',
  'sponsors': '/sponsors',
  'partners': '/sponsors',
  'themes': '/themes',
  'tracks': '/themes',
  'zones': '/zones',
  'expect': '/expect',
  'past': '/highlights',
  'highlights': '/highlights',
  'schedule': '/schedule',
  'agenda': '/schedule',
  'community': '/community',
  'stay-connected': '/community',
  'faq': '/faq',
  'swags': '/swags',
  'swag': '/swags',
  'register': '/register',
  'venue': '/venue',
  'code-of-conduct': '/code-of-conduct',
  'coc': '/code-of-conduct',
  'privacy-policy': '/privacy-policy',
  'privacy': '/privacy-policy',
  'sponsorship-page': '/sponsorship',
  'sponsorship': '/sponsorship',
  'sponshirp': '/sponsorship',
  'champions-page': '/champions',
  'champions': '/champions',
  'open-source-challenge': '/open-source-challenge',
  'stack-trace': '/open-source-challenge',
  'challenge': '/open-source-challenge',
  'challenge-guidelines': '/open-source-challenge',
  'oss-challenge': '/open-source-challenge',
};

export const normalizePath = (p) => {
  if (!p) return '/';
  const clean = p.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return clean === '' ? '/' : clean.toLowerCase();
};

export const isKnownRoute = (p) => {
  if (!p) return true;
  const clean = normalizePath(p);
  if (clean === '/' || clean === '') return true;
  if (PATH_TO_ID[clean]) return true;
  // Ignore static assets / files that have extensions (e.g. .html, .ics, .png, etc.)
  if (/\.[a-z0-9]+$/i.test(clean)) return true;
  return false;
};

export const scrollToSection = (target, updateHistory = true) => {
  if (typeof window === 'undefined') return;

  let path = '/';
  let targetId = 'top';

  if (typeof target === 'string') {
    if (target.startsWith('/')) {
      path = normalizePath(target);
      targetId = PATH_TO_ID[path] || path.replace(/^\//, '');
    } else {
      targetId = target.replace(/^#/, '');
      path = ID_TO_PATH[targetId] || `/${targetId}`;
    }
  }

  const standaloneRedirects = {
    'code-of-conduct': '/code-of-conduct',
    'coc': '/code-of-conduct',
    'privacy-policy': '/privacy-policy',
    'privacy': '/privacy-policy',
    'schedule-page': '/schedule-page',
    'badge-studio': '/badge-studio',
    'sponsorship-page': '/sponsorship',
    'sponsorship': '/sponsorship',
    'sponshirp': '/sponsorship',
    'champions-page': '/champions',
    'champions': '/champions',
    'open-source-challenge': '/open-source-challenge',
    'stack-trace': '/open-source-challenge',
    'challenge': '/open-source-challenge',
    'challenge-guidelines': '/open-source-challenge',
    'oss-challenge': '/open-source-challenge',
  };

  const standaloneTarget =
    standaloneRedirects[targetId] || standaloneRedirects[path.replace(/^\//, '')];

  if (standaloneTarget) {
    if (window.location.pathname !== standaloneTarget) {
      window.history.pushState({ path: standaloneTarget, sectionId: targetId }, '', standaloneTarget);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  // Handle smooth scroll
  if (targetId === 'top' || path === '/') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    // Multi-candidate search to guarantee finding the target section in both Brutal and Classic modes
    const candidateIds = [
      targetId,
      path.replace(/^\//, ''),
      targetId.replace(/-/g, ''),
    ];
    if (targetId === 'cfp' || targetId === 'speakers' || targetId === 'call-for-speakers') {
      candidateIds.push('speakers', 'cfp', 'call-for-speakers');
    }
    if (targetId === 'tickets' || targetId === 'passes') {
      candidateIds.push('tickets', 'passes');
    }
    if (targetId === 'sponsors' || targetId === 'partners') {
      candidateIds.push('sponsors', 'partners');
    }
    if (targetId === 'register' || targetId === 'register-interest') {
      candidateIds.push('register', 'register-interest');
    }
    if (targetId === 'community' || targetId === 'stay-connected') {
      candidateIds.push('community', 'stay-connected');
    }
    if (targetId === 'attendee-badge' || targetId === 'badge') {
      candidateIds.push('badge', 'attendee-badge');
    }
    if (targetId === 'overview' || targetId === 'about') {
      candidateIds.push('about', 'overview');
    }
    if (targetId === 'schedule' || targetId === 'agenda') {
      candidateIds.push('schedule', 'agenda');
    }

    let el = null;
    for (const cid of candidateIds) {
      el = document.getElementById(cid);
      if (el) break;
    }

    if (!el && (targetId === 'badge' || targetId === 'attendee-badge')) {
      el = document.querySelector('#badge, #attendee-badge, [data-section="badge"]');
    }

    if (el) {
      // 1. Try native scrollIntoView respecting scroll-margin-top
      try {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } catch (err) {
        // Fallback below
      }

      // 2. Also calculate offset position with exact 80px fixed navbar clearance
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = Math.max(0, elementPosition - navOffset);

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  }

  // Update browser history
  if (updateHistory) {
    if (window.location.pathname !== path) {
      window.history.pushState({ path, sectionId: targetId }, '', path);
    }
    window.dispatchEvent(new CustomEvent('sectionnav', { detail: { path } }));
  }
};
