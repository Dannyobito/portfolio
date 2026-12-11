export const ANALYTICS_COLLECTION = {
  uniqueVisitorEstimate: true,
  country: true,
  region: true,
  city: true,
  timezone: true,
  device: true,
  browser: true,
  operatingSystem: true,
  viewport: true,
  scrollDepth: true,
  sectionDwell: true,
  pageDwell: true,
  outboundClicks: true,
  contactEvents: true,
} as const;

export const ANALYTICS_DASHBOARD = {
  estimatedVisitors: true,
  pageViews: true,
  averagePageDwell: true,
  sources: true,
  latestSources: true,
  pages: true,
  landingPages: true,
  referrers: true,
  locations: true,
  devices: true,
  browsers: true,
  operatingSystems: true,
  timezones: true,
  viewports: true,
  scrollDepth: true,
  sections: true,
  interactions: true,
} as const;

export const ANALYTICS_RETENTION_DAYS = 180;
export const ANALYTICS_SESSION_COOKIE = "obito_analytics_session";
export const ANALYTICS_SESSION_MAX_AGE_SECONDS = 7 * 24 * 60 * 60;
