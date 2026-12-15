export type PartnerCategoryId = 'banking' | 'accommodation' | 'insurance' | 'strategic';

export interface PartnerCategory {
  id: PartnerCategoryId;
  title: string;
  subtitle: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  category: PartnerCategoryId;
  url: string;
  /** Domain used to load official logo icon with clean monogram fallback */
  domain: string;
  /** Optional local logo path under /public if provided */
  logo?: string;
}

export const PARTNER_CATEGORIES: PartnerCategory[] = [
  {
    id: 'banking',
    title: 'Banking & Education Loan Partners',
    subtitle: 'Public sector banks, private banks, and specialised education finance providers.',
  },
  {
    id: 'accommodation',
    title: 'International Student Accommodation Partners',
    subtitle: 'Verified student housing options across major global study destinations.',
  },
  {
    id: 'insurance',
    title: 'International Student Health Insurance Partners',
    subtitle: 'Overseas Student Health Cover (OSHC) and international medical plans.',
  },
  {
    id: 'strategic',
    title: 'Strategic Partnerships',
    subtitle: 'Innovation, robotics, and skill-building collaborations.',
  },
];

export const PARTNERS: PartnerItem[] = [
  // Banking & Education Loan Partners
  { id: 'sbi', name: 'State Bank of India', category: 'banking', url: 'https://sbi.co.in', domain: 'sbi.co.in' , logo: '/partners/sbi.png' },
  { id: 'bob', name: 'Bank of Baroda', category: 'banking', url: 'https://bankofbaroda.bank.in/', domain: 'bankofbaroda.bank.in', logo: '/partners/bob.png' },
  { id: 'boi', name: 'Bank of India', category: 'banking', url: 'https://bankofindia.co.in', domain: 'bankofindia.co.in', logo: '/partners/boi.png' },
  { id: 'ubi', name: 'Union Bank of India', category: 'banking', url: 'https://www.unionbankofindia.bank.in/en/home', domain: 'unionbankofindia.bank.in', logo: '/partners/ubi.png' },
  { id: 'pnb', name: 'Punjab National Bank', category: 'banking', url: 'https://pnb.bank.in/', domain: 'pnb.bank.in', logo: '/partners/pnb.png' },
  { id: 'bom', name: 'Bank of Maharashtra', category: 'banking', url: 'https://bankofmaharashtra.bank.in/', domain: 'bankofmaharashtra.bank.in', logo: '/partners/bom.png' },
  { id: 'saraswat', name: 'Saraswat Bank', category: 'banking', url: 'https://www.saraswat.bank.in/index.aspx', domain: 'saraswat.bank.in', logo: '/partners/saraswat.png' },
  { id: 'axis', name: 'Axis Bank', category: 'banking', url: 'https://www.axisbank.com', domain: 'axisbank.com' , logo: '/partners/axis.png' },
  { id: 'icici', name: 'ICICI Bank', category: 'banking', url: 'https://www.icicibank.com', domain: 'icicibank.com' , logo: '/partners/icici.png' },
  { id: 'idfc', name: 'IDFC FIRST Bank', category: 'banking', url: 'https://www.idfcfirstbank.com', domain: 'idfcfirstbank.com' , logo: '/partners/idfc.png' },
  { id: 'yes', name: 'YES BANK', category: 'banking', url: 'https://www.yesbank.in', domain: 'yesbank.in' , logo: '/partners/yes.png' },
  { id: 'credila', name: 'Credila Financial Services Limited', category: 'banking', url: 'https://www.credila.com', domain: 'credila.com' , logo: '/partners/credila.png' },
  { id: 'avanse', name: 'Avanse Financial Services Limited', category: 'banking', url: 'https://www.avanse.com', domain: 'avanse.com' , logo: '/partners/avanse.png' },
  { id: 'incred', name: 'InCred Finance', category: 'banking', url: 'https://www.incred.com', domain: 'incred.com', logo: '/partners/incred.svg' },
  { id: 'auxilo', name: 'Auxilo Finserve Pvt. Ltd.', category: 'banking', url: 'https://www.auxilo.com', domain: 'auxilo.com' , logo: '/partners/auxilo.png' },
  { id: 'tata-capital', name: 'Tata Capital', category: 'banking', url: 'https://www.tatacapital.com', domain: 'tatacapital.com' , logo: '/partners/tata-capital.png' },
  { id: 'mpower', name: 'MPOWER Financing', category: 'banking', url: 'https://www.mpowerfinancing.com', domain: 'mpowerfinancing.com' , logo: '/partners/mpower.png' },
  { id: 'prodigy', name: 'Prodigy Finance', category: 'banking', url: 'https://prodigyfinance.com', domain: 'prodigyfinance.com' , logo: '/partners/prodigy.png' },
  { id: 'poonawalla', name: 'Poonawalla Fincorp', category: 'banking', url: 'https://poonawallafincorp.com', domain: 'poonawallafincorp.com' , logo: '/partners/poonawalla.png' },
  { id: 'edgro', name: 'Edgro Finance', category: 'banking', url: 'https://www.edgrofin.com/', domain: 'edgrofin.com', logo: '/partners/edgro.png' },
  { id: 'cashkaro', name: 'CashKaro', category: 'banking', url: 'https://cashkaro.com', domain: 'cashkaro.com', logo: '/partners/cashkaro.svg' },

  // International Student Accommodation Partners
  { id: 'casita', name: 'Casita', category: 'accommodation', url: 'https://www.casita.com', domain: 'casita.com' , logo: '/partners/casita.png' },
  { id: 'amber', name: 'Amber', category: 'accommodation', url: 'https://amberstudent.com', domain: 'amberstudent.com' , logo: '/partners/amber.png' },

  // International Student Health Insurance Partners
  { id: 'ahm-oshc', name: 'ahm OSHC', category: 'insurance', url: 'https://www.ahmoshc.com.au', domain: 'ahmoshc.com.au' , logo: '/partners/ahm-oshc.png' },
  { id: 'medibank-oshc', name: 'Medibank OSHC', category: 'insurance', url: 'https://www.medibank.com.au/overseas-health-insurance/oshc/', domain: 'medibank.com.au', logo: '/partners/medibank-oshc.png' },
  { id: 'bupa-oshc', name: 'Bupa OSHC', category: 'insurance', url: 'https://www.bupa.com.au/health-insurance/oshc', domain: 'bupa.com.au' , logo: '/partners/bupa-oshc.png' },

  // Strategic Partnerships
  { id: 'robopreneur', name: 'Robopreneur', category: 'strategic', url: 'https://robopreneur.com', domain: 'robopreneur.com' , logo: '/partners/robopreneur.png' },
];

export type WebinarStatus = 'upcoming' | 'past';

export interface WebinarEvent {
  id: string;
  title: string;
  /** ISO date YYYY-MM-DD used for automatic upcoming vs past categorization */
  date: string;
  dateDisplay: string;
  timeDisplay: string;
  speaker?: string;
  platform?: string;
  description: string;
  ctaLabel: string;
  url: string;
  /** Optional manual override; when omitted, status is derived from date */
  status?: WebinarStatus;
}

export const WEBINARS_AND_EVENTS: WebinarEvent[] = [
  {
    id: 'beyond-grades-2026-11-29',
    title: 'Beyond Grades: The Art of Telling Your Story',
    date: '2026-11-29',
    dateDisplay: '29 November 2026 (Sunday)',
    timeDisplay: '6:00 PM onwards',
    speaker: 'Dr. Radhika Jadhav',
    description:
      'Learn how to craft compelling personal narratives, SOPs, and profile stories that stand out beyond academic scores.',
    ctaLabel: 'Register Now',
    url: 'https://forms.zohopublic.in/ori6ineducationprivatelimited1/form/WebinarRegistrationBeyondGrades/formperma/Bj2vMA7QcAF_H37jrojhsINsjmIxrWFsgJzyuqNaQck',
  },
  {
    id: 'study-in-us-myths-vs-facts-2026-12-13',
    title: 'Study in the U.S.: Myths vs. Facts',
    date: '2026-12-13',
    dateDisplay: '13 December 2026 (Sunday)',
    timeDisplay: '6:00 PM – 7:00 PM IST',
    platform: 'Zoom',
    description:
      'An interactive session separating common misconceptions from reality for students planning undergraduate or graduate studies in the United States.',
    ctaLabel: 'Join Webinar',
    url: 'https://slu.zoom.us/j/98479342892',
  },
];

export function resolveWebinarStatus(event: WebinarEvent, referenceDate = new Date()): WebinarStatus {
  if (event.status) return event.status;
  const todayIso = referenceDate.toISOString().slice(0, 10);
  return event.date >= todayIso ? 'upcoming' : 'past';
}
