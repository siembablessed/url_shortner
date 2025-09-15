export interface ShortenedUrl {
  id: string;
  originalUrl: string;
  shortCode: string;
  shortUrl: string;
  createdAt: string;
  clicks: number;
  qrCode?: string;
  analytics: {
    clicksByDate: { [date: string]: number };
    referrers: { [referrer: string]: number };
    locations: { [location: string]: number };
    devices: { [device: string]: number };
  };
}

export interface ClickEvent {
  id: string;
  shortCode: string;
  timestamp: string;
  referrer: string;
  userAgent: string;
  location: string;
  ip: string;
}