export interface Chapter {
    id: string;
    institution: string;
    location: string;
    memberCount: number;
    status: 'active' | 'forming' | 'invite-only';
    statusLabel: string;
}

export const chapters: Chapter[] = [
    {
        id: 'chap-1',
        institution: 'Amity University',
        location: 'Noida, UP',
        memberCount: 42,
        status: 'active',
        statusLabel: 'ACTIVE',
    },
    {
        id: 'chap-2',
        institution: 'VIT',
        location: 'Vellore, TN',
        memberCount: 28,
        status: 'active',
        statusLabel: 'ACTIVE',
    },
    {
        id: 'chap-3',
        institution: 'SRM Institute',
        location: 'Chennai, TN',
        memberCount: 15,
        status: 'forming',
        statusLabel: 'FORMING',
    },
    {
        id: 'chap-4',
        institution: 'Delhi University (North)',
        location: 'New Delhi',
        memberCount: 0,
        status: 'invite-only',
        statusLabel: 'INVITE ONLY',
    }
];

export const communityMetrics = {
    totalMembers: 1250,
    activeChapters: 8,
    upcomingEvents: 12,
    countries: 3
};
