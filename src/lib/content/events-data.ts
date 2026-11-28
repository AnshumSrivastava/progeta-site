export interface LaunchpadEvent {
    id: string;
    date: string;
    name: string;
    type: 'workshop' | 'campus-drive' | 'chapter-event' | 'mixer' | 'online';
    typeLabel: string;
    location: string;
    status: 'open' | 'confirmed' | 'soon' | 'invite-only' | 'announcing';
    statusLabel: string;
    action: string;
    actionLink: string;
    description?: string;
}

export const launchpadEvents: LaunchpadEvent[] = [
    {
        id: 'evt-1',
        date: 'MAR 15', name: 'Dark Web Intelligence Workshop',
        type: 'workshop', typeLabel: 'WORKSHOP', location: 'Online',
        status: 'open', statusLabel: 'OPEN', action: 'Register',
        actionLink: '/contact?subject=workshop-cti',
        description: 'A half-day intensive on OSINT and dark web navigation. No prerequisites.',
    },
    {
        id: 'evt-2',
        date: 'MAR 19', name: 'Campus Drive: Amity University Noida',
        type: 'campus-drive', typeLabel: 'CAMPUS DRIVE', location: 'Delhi NCR',
        status: 'confirmed', statusLabel: 'CONFIRMED', action: 'Inquire for Campus Drive',
        actionLink: '/contact?subject=campus',
        description: 'Full-day awareness session and track introduction for 2nd and 3rd year students.',
    },
    {
        id: 'evt-3',
        date: 'MAR 22', name: 'Network Analysis Full-Day Lab',
        type: 'workshop', typeLabel: 'WORKSHOP', location: 'Online',
        status: 'open', statusLabel: 'OPEN', action: 'Register',
        actionLink: '/contact?subject=workshop-network',
        description: 'Hands-on Wireshark and packet analysis. Bring your laptop.',
    },
    {
        id: 'evt-4',
        date: 'APR 5', name: 'Incident Response Simulation',
        type: 'workshop', typeLabel: 'WORKSHOP', location: 'Online',
        status: 'soon', statusLabel: 'REGISTERING SOON', action: 'Notify me',
        actionLink: '/contact?subject=workshop-ir',
        description: 'A 5-hour simulated SOC exercise. Intermediate level.',
    },
    {
        id: 'evt-5',
        date: 'APR 12', name: 'Chapter Founders Meetup',
        type: 'chapter-event', typeLabel: 'CHAPTER EVENT', location: 'Mumbai',
        status: 'invite-only', statusLabel: 'INVITE ONLY', action: 'Apply',
        actionLink: '/contact?subject=campus',
        description: 'Quarterly meeting for Student Chapter leaders. In-person only.',
    },
    {
        id: 'evt-6',
        date: 'MAY 10', name: 'InnerCircle × LaunchPad Founders Mixer',
        type: 'mixer', typeLabel: 'MIXER', location: 'Delhi',
        status: 'announcing', statusLabel: 'ANNOUNCING SOON', action: 'Follow',
        actionLink: '/innercircle',
        description: 'Annual networking event. Details to be announced.',
    },
    {
        id: 'evt-7',
        date: 'ONGOING', name: 'DPDP Act Readiness Briefing for Corporate Offices',
        type: 'workshop', typeLabel: 'CORPORATE BRIEFING', location: 'On-Site / Hybrid',
        status: 'open', statusLabel: 'BOOKING', action: 'Email support@progeta.in',
        actionLink: 'mailto:support@progeta.in?subject=DPDP%20Corporate%20Session%20Inquiry',
        description: 'Executive, legal, and engineering alignment sessions covering consent architecture, retention controls, and breach tabletop drills.',
    },
    {
        id: 'evt-8',
        date: 'ONGOING', name: 'AI Cybersecurity Intensive for Engineering Colleges',
        type: 'campus-drive', typeLabel: 'CAMPUS INTENSIVE', location: 'Pan-India Campuses',
        status: 'open', statusLabel: 'BOOKING', action: 'Email support@progeta.in',
        actionLink: 'mailto:support@progeta.in?subject=AI%20Cybersecurity%20Campus%20Inquiry',
        description: 'Live-fire applied labs on LLM threat modelling, prompt security, adversarial ML hardening, and AI-augmented SOC triage.',
    },
];

export interface OperationalMilestone {
    period: string;
    category: string;
    title: string;
    detail: string;
    href: string;
    ctaLabel: string;
}

export const operationalMilestones: OperationalMilestone[] = [
    {
        period: '2024 · FOUNDATION',
        category: 'ECOSYSTEM',
        title: 'Established Progeta Technologies & Three Core Pillars',
        detail: 'Launched LaunchPad (operational skilling), SelfOS (local-first sovereignty software), and InnerCircle (vetted peer fellowship) with 0% data monetisation.',
        href: '/about',
        ctaLabel: 'Read the Mission',
    },
    {
        period: 'CURRICULUM & TRACKS',
        category: 'LAUNCHPAD',
        title: '54 Operational Modules Across Core Career Tracks',
        detail: 'Structured 24-week engineering and cybersecurity tracks plus 1,250+ community members across 8 active student chapters.',
        href: '/launchpad',
        ctaLabel: 'Explore LaunchPad',
    },
    {
        period: 'CAMPUS DRIVES',
        category: 'UNIVERSITIES',
        title: 'Live Campus Drives & Practitioner Workshops',
        detail: 'Delivered hands-on OSINT, packet analysis, incident response simulations, and Amity University Noida campus awareness drives.',
        href: '/events',
        ctaLabel: 'View Events',
    },
    {
        period: 'FLAGSHIP EXPANSION',
        category: 'ENTERPRISE & CAMPUS',
        title: 'DPDP Corporate Sessions & AI Cybersecurity Labs',
        detail: 'Expanded institutional offerings to align corporate legal/engineering teams on India’s DPDP Act and equip colleges with applied AI security labs.',
        href: '/dpdp',
        ctaLabel: 'Inspect Programmes',
    },
];

export const LINKEDIN_COMPANY_URL = 'https://www.linkedin.com/company/progetatechnologies/';
