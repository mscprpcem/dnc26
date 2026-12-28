// KonfHub Event & Ticketing Integration Utilities for .NET Conf 2026 Amravati
import { SHOW_XYZ_SPONSORSHIP } from '../config/sponsorshipConfig.js';

export const KONFHUB_SLUG = 'dnc26';
export const KONFHUB_EVENT_URL = 'https://konfhub.com/dnc26';
export const KONFHUB_WIDGET_URL = 'https://konfhub.com/widget/dnc26';
export const KONFHUB_TICKETS_API = 'https://api.konfhub.com/event/url/dnc26/tickets';
export const KONFHUB_CHAMPIONS_CAMPAIGN = '-champions';
export const KONFHUB_CHAMPIONS_URL = 'https://referral.konfhub.com/dnc26/-champions';
export const KONFHUB_CHAMPIONS_DETAILS_API = 'https://api.konfhub.com/referral/dnc26/-champions';
export const KONFHUB_CHAMPIONS_LEADERBOARD_API = 'https://api.konfhub.com/event/referrals/dnc26/-champions';

/**
 * Format UTC timestamp string from KonfHub (e.g. "2026-12-30 12:30:00")
 * into user-friendly localized date (e.g. "Available Till: 30th Dec 2026, 06:00 PM")
 */
export const formatAvailabilityDate = (timestampStr) => {
  if (!timestampStr) return null;
  try {
    const utcDate = new Date(timestampStr.replace(' ', 'T') + 'Z');
    if (isNaN(utcDate.getTime())) return null;

    const day = utcDate.getDate();
    const nth = (d) => {
      if (d > 3 && d < 21) return 'th';
      switch (d % 10) {
        case 1: return 'st';
        case 2: return 'nd';
        case 3: return 'rd';
        default: return 'th';
      }
    };
    const month = utcDate.toLocaleString('en-US', { month: 'short' });
    const year = utcDate.getFullYear();
    const time = utcDate.toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

    return `Available Till: ${day}${nth(day)} ${month} ${year}, ${time}`;
  } catch {
    return null;
  }
};

/**
 * 3 Official Passes kept for .NET Conf 2026:
 * - Early Bird Pass (₹200)
 * - Regular Ticket (₹250)
 * - VIP Pass / Premium (₹500)
 * Note: Scarcity counts (e.g. "Only X tickets left") are populated dynamically from the KonfHub API.
 */
export const DEFAULT_KONFHUB_TIERS = [
  {
    id: 127440,
    slug: 'early-bird',
    name: 'Early Bird Pass',
    badge: 'Phase 01 · Sold Out',
    tier: 'Early Bird',
    price: 200,
    currency: 'INR',
    currencySymbol: '₹',
    isSoldOut: true,
    status: 'Sold Out',
    urgencyText: 'Sold Out',
    availableTill: null,
    buttonId: null,
    description: `<ul>
<li><strong>Welcome Kit</strong> and event merchandise</li>
<li>Complimentary <strong>high tea, snacks and food</strong></li>
<li>Certificate of participation</li>
<li>Verifiable Digital Badge</li>
<li>Complimentary <a href="https://www.packtpub.com/en-in/subscribe-free-trial" target="_blank" rel="noopener noreferrer"><strong>1 year Packt subscription worth ₹8000</strong></a></li>
<li><strong>1-Year Free .xyz Domain (Worth $15)</strong> for building personal websites</li>
<li>Participation in <strong>contests, challenges, games, and quizzes</strong></li>
</ul>`,
    perks: [
      'Welcome Kit and event merchandise',
      'Complimentary high tea, snacks and food',
      'Certificate of participation',
      'Verifiable Digital Badge',
      'Complimentary 1 year Packt subscription worth ₹8000',
      '1-Year Free .xyz Domain (Worth $15) for building personal websites',
      'Participation in contests, challenges, games, and quizzes',
    ],
    isPopular: false,
    color: '#00F0FF',
  },
  {
    id: 127439,
    slug: 'regular',
    name: 'Regular Ticket',
    badge: 'Phase 02 · Most Popular',
    tier: 'Regular',
    price: 250,
    currency: 'INR',
    currencySymbol: '₹',
    urgencyText: null,
    availableTill: 'Available Till: 30th Dec 2026, 06:00 PM',
    buttonId: 'btn_43c35e9003f1',
    description: `<ul>
<li><strong>Welcome Kit</strong> and event merchandise</li>
<li>Complimentary <strong>high tea, snacks and food</strong></li>
<li>Certificate of participation</li>
<li>Verifiable Digital Badge</li>
<li>Complimentary <a href="https://www.packtpub.com/en-in/subscribe-free-trial" target="_blank" rel="noopener noreferrer"><strong>1 year Packt subscription worth ₹8000</strong></a></li>
<li><strong>1-Year Free .xyz Domain (Worth $15)</strong> for building personal websites</li>
<li>Participation in <strong>contests, challenges, games, and quizzes</strong></li>
</ul>`,
    perks: [
      'Welcome Kit and event merchandise',
      'Complimentary high tea, snacks and food',
      'Certificate of participation',
      'Verifiable Digital Badge',
      'Complimentary 1 year Packt subscription worth ₹8000',
      '1-Year Free .xyz Domain (Worth $15) for building personal websites',
      'Participation in contests, challenges, games, and quizzes',
    ],
    isPopular: true,
    color: '#512BD4',
  },
  {
    id: 127441,
    slug: 'premium',
    name: 'VIP Pass',
    badge: 'VIP All-Access',
    tier: 'VIP',
    price: 500,
    currency: 'INR',
    currencySymbol: '₹',
    isHidden: true,
    urgencyText: null,
    availableTill: 'Available Till: 30th Dec 2026, 06:00 PM',
    buttonId: 'btn_5ae12750b185',
    description: `<ul>
<li><strong>Welcome Kit</strong> and event merchandise</li>
<li><strong>Front row accommodation &amp; keynote seating</strong></li>
<li><strong>Official Conference T-shirt</strong></li>
<li>Complimentary <strong>high tea, snacks and food</strong></li>
<li>Certificate of participation</li>
<li>Verifiable Digital Badge</li>
<li>Complimentary <a href="https://www.packtpub.com/en-in/subscribe-free-trial" target="_blank" rel="noopener noreferrer"><strong>1 year Packt subscription worth ₹8000</strong></a></li>
<li><strong>1-Year Free .xyz Domain (Worth $15)</strong> for building personal websites</li>
<li>Participation in <strong>contests, challenges, games, and quizzes</strong></li>
</ul>`,
    perks: [
      'Welcome Kit and event merchandise',
      'Front row accommodation & keynote seating',
      'Conference T-shirt included',
      'Complimentary high tea, snacks and food',
      'Certificate of participation',
      'Verifiable Digital Badge',
      'Complimentary 1 year Packt subscription worth ₹8000',
      '1-Year Free .xyz Domain (Worth $15) for building personal websites',
      'Participation in contests, challenges, games, and quizzes',
    ],
    isPopular: false,
    color: '#F7B548',
  },
];

const DEFAULT_TIER_BADGE_STYLES = {
  'early-bird': {
    color: '#0B6CFF',
    badgeColor: '#0369A1',
    badgeBg: '#E0F2FE',
    badgeBorder: '#0284C7',
  },
  regular: {
    color: '#512BD4',
    badgeColor: '#512BD4',
    badgeBg: '#EEEAFB',
    badgeBorder: '#512BD4',
  },
  premium: {
    color: '#F7B548',
    badgeColor: '#92400E',
    badgeBg: '#FEF3C7',
    badgeBorder: '#D97706',
  },
};

const normalizeTicketCopy = (value) =>
  String(value || '')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\baccomodation\b/gi, 'accommodation')
    .trim();

const parseTicketHtmlDocument = (html) => {
  if (!html || typeof DOMParser === 'undefined') return null;
  try {
    return new DOMParser().parseFromString(html, 'text/html');
  } catch {
    return null;
  }
};

const shouldIncludePerk = (text) =>
  Boolean(text) && (SHOW_XYZ_SPONSORSHIP || !/\.xyz\b/i.test(text));

export const extractTicketPerks = (descriptionHtml, fallbackPerks = []) => {
  const safeFallback = (fallbackPerks || []).filter((text) => shouldIncludePerk(text));
  const doc = parseTicketHtmlDocument(descriptionHtml);
  if (!doc) {
    return safeFallback.map((text) => ({ text, linkUrl: null, linkText: null }));
  }

  const items = Array.from(doc.querySelectorAll('li'))
    .map((li) => {
      const fullText = normalizeTicketCopy(li.textContent);
      const anchor = li.querySelector('a[href]');
      const href = anchor ? anchor.getAttribute('href') : null;
      const safeHref = href && /^https?:\/\//i.test(href) ? href : null;
      const linkText = safeHref ? normalizeTicketCopy(anchor.textContent) : null;
      return {
        text: fullText,
        linkUrl: safeHref,
        linkText,
      };
    })
    .filter((item) => shouldIncludePerk(item.text));

  if (!items.length) {
    return safeFallback.map((text) => ({ text, linkUrl: null, linkText: null }));
  }

  return items;
};

/**
 * Fetch live ticket details directly from KonfHub REST API.
 * Uses CORS-enabled GET https://api.konfhub.com/event/url/dnc26/tickets
 */
export const fetchKonfhubTickets = async () => {
  const catalog = DEFAULT_KONFHUB_TIERS.map((tier) => ({
    ...tier,
    ...(DEFAULT_TIER_BADGE_STYLES[tier.slug] || {}),
    perks: (tier.perks || []).filter((text) => shouldIncludePerk(text)),
    parsedPerks: extractTicketPerks(tier.description, tier.perks),
  }));
  const fallbackVisible = catalog.filter((tier) => !tier.isHidden);

  try {
    const res = await fetch(KONFHUB_TICKETS_API, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    });

    if (!res.ok) {
      throw new Error(`KonfHub API responded with status ${res.status}`);
    }

    const data = await res.json();
    const rawTickets = [
      ...(data.uncategorized || []),
      ...(data.categorized ? data.categorized.flatMap((c) => c.tickets || []) : []),
    ].filter((t) => t && !t.hidden_ticket && !t.is_deleted);

    if (!rawTickets.length) {
      return {
        success: true,
        source: 'live',
        tickets: [],
        rawTickets: [],
        syncedAt: new Date().toISOString(),
      };
    }

    // Only include tiers that are currently visible/active in KonfHub's live response
    const mapped = catalog
      .map((tier) => {
        const live = rawTickets.find(
          (t) =>
            t.ticket_id === tier.id ||
            (t.ticket_name && t.ticket_name.toLowerCase().includes(tier.slug.replace('-', ' '))) ||
            (t.ticket_name && t.ticket_name.toLowerCase().includes(tier.tier.toLowerCase()))
        );

        if (!live) return null;

        // Dynamic availability & scarcity messaging directly from live KonfHub API
        const isSold = Boolean(live.sold_out) || (live.remaining_count !== undefined && live.remaining_count !== null && live.remaining_count <= 0);
        let dynamicUrgency = null;
        if (isSold) {
          dynamicUrgency = 'Sold Out';
        } else if (live.low_availability_message) {
          dynamicUrgency = live.low_availability_message;
        } else if (live.remaining_count !== undefined && live.remaining_count !== null && live.remaining_count > 0 && live.remaining_count <= 25) {
          dynamicUrgency = `Only ${live.remaining_count} tickets left`;
        }

        const dynamicAvailableTill = isSold
          ? null
          : (live.end_timestamp ? formatAvailabilityDate(live.end_timestamp) : tier.availableTill);

        const resolvedDescription = live.description || tier.description;

        return {
          ...tier,
          isHidden: false,
          id: live.ticket_id || tier.id,
          name: live.ticket_name || tier.name,
          badge: isSold ? `${tier.tier} · Sold Out` : tier.badge,
          price: live.ticket_price !== undefined ? live.ticket_price : tier.price,
          isSoldOut: isSold,
          status: isSold ? 'Sold Out' : 'Available',
          urgencyText: dynamicUrgency,
          remainingCount: live.remaining_count,
          minTickets: live.min_tickets || 1,
          maxTickets: live.max_tickets || 10,
          venue: live.venue || 'Swami Vivekanand Auditorium, PRPCEM, Amravati',
          availableTill: dynamicAvailableTill,
          description: resolvedDescription,
          parsedPerks: extractTicketPerks(resolvedDescription, tier.perks),
          liveRaw: live,
        };
      })
      .filter(Boolean);

    return {
      success: true,
      source: 'live',
      tickets: mapped,
      rawTickets,
      syncedAt: new Date().toISOString(),
    };
  } catch (err) {
    console.warn('[KonfHub API] Live fetch error, using curated passes fallback:', err.message);
    return {
      success: false,
      source: 'fallback',
      tickets: fallbackVisible,
      syncedAt: new Date().toISOString(),
      error: err.message,
    };
  }
};

export const CAMPAIGN_STATUS_MAP = {
  1: 'Draft',
  2: 'Scheduled',
  3: 'Live',
  4: 'Stopped',
  5: 'Completed',
};

export const DEFAULT_CHAMPIONS_CAMPAIGN = {
  campaignName: 'Referral Contest - 21st Nov 2026',
  eventName: '.NET Conf 2026 Amravati',
  statusCode: 3,
  statusLabel: 'Live',
  startDatetime: '2026-11-21 14:12:44',
  endDatetime: '2027-01-03 12:30:00',
  startDateDisplay: '21 Nov 2026',
  endDateDisplay: '3 Jan 2027',
  referralRegistrationUrl: 'https://konfhub.com/dnc26/',
  notice: '',
  specialButton: null,
  minReferralsToQualify: 10,
  rewards: [
    {
      rank: 1,
      position: '1st Position (Winner)',
      reward: 'Diamond Swag',
      rawText: '1st Position (Winner) - Diamond Swag',
      accent: '#0B6CFF',
      badgeBg: '#E0F2FE',
    },
    {
      rank: 2,
      position: '2nd Position (Runner Up)',
      reward: 'Gold Swag',
      rawText: '2nd Position (Runner Up) - Gold Swag',
      accent: '#F7B548',
      badgeBg: '#FEF3C7',
    },
    {
      rank: 3,
      position: '3rd Position (2nd Runner Up)',
      reward: 'Silver Swag',
      rawText: '3rd Position (2nd Runner Up) - Silver Swag',
      accent: '#512BD4',
      badgeBg: '#EEEAFB',
    },
  ],
  eligibilityCriteria: [
    'Participants must have a minimum of 10 successful referrals to qualify for any of the swag rewards.',
    'Only genuine and verified referrals will be considered.',
    'To ensure fair participation, winners may be required to share their LinkedIn profile and valid Government-issued ID proof for verification, if necessary.',
    'The organizers reserve the right to verify referral authenticity before announcing the final winners.',
  ],
  steps: [
    {
      text: 'Register for the event at https://konfhub.com/dnc26/ and receive the customised referral link in the confirmation email.',
      linkUrl: 'https://konfhub.com/dnc26/',
      linkText: 'https://konfhub.com/dnc26/',
    },
    {
      text: 'Share the referral link in your circle / professional network and encourage them to register for the event.',
    },
    {
      text: 'Ensure participation of those you have referred during the event day.',
    },
    {
      text: 'Check the leaderboard to see your score and be among the top leaders.',
    },
  ],
  rules: [
    'Only professionals (who are working in the IT industry) will be counted as part of referrals.',
    'Duplicate / invalid registrations, emails, & phone numbers will be disqualified without any prior notice.',
    'Eligibility criteria for participating in this referral contest - you (a) must be a resident citizen in India (b) must be 18+ years of age.',
    'The Prize and the right to the Prize are non-transferable and cannot be exchanged for other goods or services.',
    'Referees must ensure that participation (and acceptance of any prize awarded) is lawful in accordance with the laws of India. All Indian laws and regulations apply.',
    "The organizing team's decision will be final in case of any dispute.",
  ],
  rulesNote: 'Note: To ensure genuine referrals win the contest, the referrers might need to share their LinkedIn profile and Govt. ID proof when required.',
};

const normalizeSwagText = (value) =>
  String(value || '')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\bDaimond\b/gi, (match) => (match[0] === 'D' ? 'Diamond' : 'diamond'))
    .trim();

export const formatCampaignDateDisplay = (timestampStr) => {
  if (!timestampStr) return null;
  try {
    const normalized = timestampStr.includes('T')
      ? timestampStr
      : `${timestampStr.replace(' ', 'T')}Z`;
    const date = new Date(normalized);
    if (isNaN(date.getTime())) return null;
    const day = date.toLocaleString('en-IN', { day: 'numeric', timeZone: 'Asia/Kolkata' });
    const month = date.toLocaleString('en-IN', { month: 'short', timeZone: 'Asia/Kolkata' });
    const year = date.toLocaleString('en-IN', { year: 'numeric', timeZone: 'Asia/Kolkata' });
    return `${day} ${month} ${year}`;
  } catch {
    return null;
  }
};

const parseHtmlDocument = (html) => {
  if (!html || typeof DOMParser === 'undefined') return null;
  try {
    return new DOMParser().parseFromString(html, 'text/html');
  } catch {
    return null;
  }
};

const extractRewardsAndEligibility = (prizeHtml) => {
  const doc = parseHtmlDocument(prizeHtml);
  if (!doc) {
    return {
      rewards: DEFAULT_CHAMPIONS_CAMPAIGN.rewards,
      eligibilityCriteria: DEFAULT_CHAMPIONS_CAMPAIGN.eligibilityCriteria,
    };
  }

  const rewardItems = Array.from(doc.querySelectorAll('ol li'))
    .map((li) => normalizeSwagText(li.textContent))
    .filter(Boolean);

  const rewardStyles = [
    { accent: '#0B6CFF', badgeBg: '#E0F2FE' },
    { accent: '#F7B548', badgeBg: '#FEF3C7' },
    { accent: '#512BD4', badgeBg: '#EEEAFB' },
  ];

  const rewards = rewardItems.length
    ? rewardItems.map((rawText, idx) => {
        const dashParts = rawText.split(/\s+[-–—]\s+/);
        const position = dashParts[0] || `Position #${idx + 1}`;
        const reward = dashParts.slice(1).join(' - ') || rawText;
        const style = rewardStyles[idx] || { accent: '#28C2D1', badgeBg: '#CFFAFE' };
        return {
          rank: idx + 1,
          position,
          reward,
          rawText,
          ...style,
        };
      })
    : DEFAULT_CHAMPIONS_CAMPAIGN.rewards;

  const eligibilityCriteria = Array.from(doc.querySelectorAll('ul li'))
    .map((li) => normalizeSwagText(li.textContent))
    .filter(Boolean);

  return {
    rewards,
    eligibilityCriteria: eligibilityCriteria.length
      ? eligibilityCriteria
      : DEFAULT_CHAMPIONS_CAMPAIGN.eligibilityCriteria,
  };
};

const extractSteps = (stepsHtml) => {
  const doc = parseHtmlDocument(stepsHtml);
  if (!doc) return DEFAULT_CHAMPIONS_CAMPAIGN.steps;

  const items = Array.from(doc.querySelectorAll('ol li, ul li'))
    .map((li) => {
      const text = normalizeSwagText(li.textContent);
      const anchor = li.querySelector('a[href]');
      const href = anchor ? anchor.getAttribute('href') : null;
      const safeHref = href && /^https?:\/\//i.test(href) ? href : null;
      return {
        text,
        linkUrl: safeHref,
        linkText: safeHref ? normalizeSwagText(anchor.textContent) : null,
      };
    })
    .filter((item) => item.text);

  return items.length ? items : DEFAULT_CHAMPIONS_CAMPAIGN.steps;
};

const extractRules = (rulesHtml) => {
  const doc = parseHtmlDocument(rulesHtml);
  if (!doc) {
    return {
      rules: DEFAULT_CHAMPIONS_CAMPAIGN.rules,
      rulesNote: DEFAULT_CHAMPIONS_CAMPAIGN.rulesNote,
    };
  }

  const rules = Array.from(doc.querySelectorAll('ol li, ul li'))
    .map((li) => normalizeSwagText(li.textContent))
    .filter(Boolean);

  const paragraphs = Array.from(doc.querySelectorAll('p'))
    .map((p) => normalizeSwagText(p.textContent))
    .filter(Boolean);

  const noteParagraph = paragraphs.find((p) => /^note:/i.test(p)) || DEFAULT_CHAMPIONS_CAMPAIGN.rulesNote;

  return {
    rules: rules.length ? rules : DEFAULT_CHAMPIONS_CAMPAIGN.rules,
    rulesNote: noteParagraph,
  };
};

/**
 * Fetch live Champions Referral Contest details & leaderboard from KonfHub CORS APIs.
 * Endpoints:
 * - GET https://api.konfhub.com/referral/dnc26/-champions
 * - GET https://api.konfhub.com/event/referrals/dnc26/-champions
 */
export const fetchKonfhubChampionsData = async () => {
  try {
    const [campaignRes, leaderboardRes] = await Promise.allSettled([
      fetch(KONFHUB_CHAMPIONS_DETAILS_API, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      }),
      fetch(KONFHUB_CHAMPIONS_LEADERBOARD_API, {
        method: 'GET',
        headers: { Accept: 'application/json' },
      }),
    ]);

    let campaign = { ...DEFAULT_CHAMPIONS_CAMPAIGN };
    let hasLiveCampaign = false;

    if (campaignRes.status === 'fulfilled' && campaignRes.value.ok) {
      const payload = await campaignRes.value.json();
      const details = payload?.campaign_details;
      if (details) {
        hasLiveCampaign = true;
        const { rewards, eligibilityCriteria } = extractRewardsAndEligibility(details.prize);
        const steps = extractSteps(details.steps);
        const { rules, rulesNote } = extractRules(details.rules);
        const statusCode = Number(details.status) || DEFAULT_CHAMPIONS_CAMPAIGN.statusCode;

        campaign = {
          ...DEFAULT_CHAMPIONS_CAMPAIGN,
          campaignName: details.campaign_name || DEFAULT_CHAMPIONS_CAMPAIGN.campaignName,
          eventName: details.event_name || DEFAULT_CHAMPIONS_CAMPAIGN.eventName,
          statusCode,
          statusLabel: CAMPAIGN_STATUS_MAP[statusCode] || 'Completed',
          startDatetime: details.start_datetime || DEFAULT_CHAMPIONS_CAMPAIGN.startDatetime,
          endDatetime: details.end_datetime || DEFAULT_CHAMPIONS_CAMPAIGN.endDatetime,
          startDateDisplay:
            formatCampaignDateDisplay(details.start_datetime) || DEFAULT_CHAMPIONS_CAMPAIGN.startDateDisplay,
          endDateDisplay:
            formatCampaignDateDisplay(details.end_datetime) || DEFAULT_CHAMPIONS_CAMPAIGN.endDateDisplay,
          referralRegistrationUrl:
            details.referral_registration_url || DEFAULT_CHAMPIONS_CAMPAIGN.referralRegistrationUrl,
          notice: normalizeSwagText(details.notice),
          specialButton:
            details.special_button &&
            details.special_button.text?.trim() &&
            /^https?:\/\//i.test(details.special_button.url || '')
              ? {
                  text: details.special_button.text.trim(),
                  url: details.special_button.url.trim(),
                }
              : null,
          rewards,
          eligibilityCriteria,
          steps,
          rules,
          rulesNote,
        };
      }
    }

    let leaderboard = {
      referrals: [],
      totalReferees: 0,
      count: 0,
      eventStartDate: '2027-01-03',
      eventEndDate: '2027-01-03',
    };
    let hasLiveLeaderboard = false;

    if (leaderboardRes.status === 'fulfilled' && leaderboardRes.value.ok) {
      const lbPayload = await leaderboardRes.value.json();
      hasLiveLeaderboard = true;
      const rawReferrals = Array.isArray(lbPayload?.referrals) ? lbPayload.referrals : [];
      leaderboard = {
        referrals: rawReferrals.map((entry, idx) => ({
          rank: entry.rank ?? idx + 1,
          name: entry.name || 'Community Champion',
          referralsCount: Number(entry.no_of_referrals ?? 0),
          bookingId: entry.booking_id || null,
        })),
        totalReferees: Number(lbPayload?.total_referees ?? 0),
        count: Number(lbPayload?.count ?? rawReferrals.length),
        eventStartDate: lbPayload?.event_start_date || '2027-01-03',
        eventEndDate: lbPayload?.event_end_date || '2027-01-03',
      };
    }

    return {
      success: hasLiveCampaign || hasLiveLeaderboard,
      source: hasLiveCampaign || hasLiveLeaderboard ? 'live' : 'fallback',
      campaign,
      leaderboard,
      syncedAt: new Date().toISOString(),
    };
  } catch (err) {
    console.warn('[KonfHub Champions API] Live fetch error, using fallback data:', err.message);
    return {
      success: false,
      source: 'fallback',
      campaign: DEFAULT_CHAMPIONS_CAMPAIGN,
      leaderboard: {
        referrals: [],
        totalReferees: 0,
        count: 0,
        eventStartDate: '2027-01-03',
        eventEndDate: '2027-01-03',
      },
      syncedAt: new Date().toISOString(),
      error: err.message,
    };
  }
};

