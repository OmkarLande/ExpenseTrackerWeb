export const WAITLIST_ENDPOINT = process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT ?? '';
export const TESTERS_GROUP_URL = ''; // TODO: set Google Group URL for early testers

export const SITE = {
  name: 'Finny',
  tagline: 'Log an expense in seconds. Know where it went.',
  domain: 'finny.ogom.in',
  url: 'https://finny.ogom.in',
  mcpEndpoint: 'https://finny.ogom.in/mcp', // TODO: confirm MCP host if separate from static site
  supportEmail: 'support@finny.ogom.in', // TODO: replace with published Play Store support email
  playStoreUrl: '', // TODO: add Google Play URL once live
  ogomUrl: 'https://ogom.in', // TODO: confirm OGOM umbrella site URL
  androidPackage: 'com.ogom.FunckyExpenseTracker',
} as const;
