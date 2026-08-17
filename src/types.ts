export interface Country {
  code: string; // ISO 2-letter, e.g. 'US', 'GB', 'BD', 'DE'
  name: string;
  dialCode: string; // e.g. '+1', '+44', '+880'
  flag: string; // Flag emoji
  flagSvg?: string; // High quality SVG flag URL
  numberCount: number;
  totalMessages: number;
  featured?: boolean;
}

export interface PhoneNumber {
  id: string;
  countryCode: string; // e.g. 'US'
  countryName: string;
  dialCode: string;
  flag: string;
  phoneNumber: string; // e.g. '+1 (206) 880-1492' or '+12068801492'
  rawNumber: string; // digits only e.g. '12068801492'
  provider: 'Telnyx' | 'Twilio' | 'Carrier VoIP' | 'Custom';
  status: 'active' | 'paused' | 'offline';
  totalMessages: number;
  createdAt: string;
  lastReceivedAt: string;
  lastActive?: string;
  lastMessageSnippet?: string;
  carrier?: string;
  isNew?: boolean;
}

export interface SMSMessage {
  id: string;
  numberId: string;
  phoneNumber: string; // Target phone number
  sender: string; // e.g. 'WhatsApp', 'Google', 'Telegram', '+18005550199'
  senderIcon?: string; // Service key
  body: string;
  message?: string; // body alias
  otpCode?: string; // extracted OTP if any e.g. '482-901'
  receivedAt: string; // ISO date string
  isRead?: boolean;
  provider?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Guides' | 'Privacy & Security' | 'VoIP & Telnyx' | 'SMS Verification';
  imageUrl: string;
  author: string;
  authorRole: string;
  publishedAt: string;
  readTime: string;
  tags: string[];
  views: number;
  metaDescription: string;
}

export interface AdminStats {
  totalNumbers: number;
  activeNumbers: number;
  totalMessages: number;
  totalPageViews: number;
  totalVisitors: number;
  totalBlogs: number;
  totalCountries: number;
  uptime: string;
}

export interface WebhookLog {
  id: string;
  timestamp: string;
  provider: string;
  sourceIp?: string;
  status: 'success' | 'failed' | 'ignored';
  fromNumber: string;
  toNumber: string;
  messageText: string;
  rawPayload?: any;
}
