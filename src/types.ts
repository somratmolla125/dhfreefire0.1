export type TeamType = 'Solo' | 'Duo' | 'Squad';

export interface Registration {
  id: string;
  ticketCode: string;
  ign: string;
  uid: string;
  whatsapp: string;
  teamType: TeamType;
  teamName?: string;
  gameMode?: string;
  registeredAt: string;
  status: 'Pending' | 'Verified' | 'Rejected';
}

export interface PrizeItem {
  rank: 1 | 2 | 3;
  title: string;
  bengaliTitle: string;
  diamonds: string;
  valueString: string;
  color: string;
  glowColor: string;
  bgGradient: string;
  tagline: string;
  badge: string;
}
