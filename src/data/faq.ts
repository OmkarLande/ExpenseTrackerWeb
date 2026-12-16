export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is Finny free?',
    // TODO: confirm pricing after early testing / Google Play release
    answer:
      'Yes, Finny is free to use during early testing on Android. There are no ads and no paid subscriptions required right now.',
  },
  {
    question: 'Where is my data stored?',
    answer:
      'Your account, transactions, custom categories, and report schedules are stored in PostgreSQL on Finny’s backend server, with passwords hashed using bcrypt. An optional profile photo is stored in Amazon S3, and your phone keeps a local SQLite and storage cache so recent items stay available offline.',
  },
  {
    question: 'Does Finny need access to my bank account?',
    answer:
      'No. Finny never asks for your bank login, net-banking credentials, or UPI PIN, and it blocks Android’s READ_SMS permission so it cannot read your inbox. You log expenses manually in the app, from the home-screen widget, or through a connected AI assistant.',
  },
  {
    question: 'How do scheduled email reports work?',
    answer:
      'Inside the app under Email Reports, you can set up to 10 automatic weekly, monthly, or yearly schedules (on days 1 to 28), or email yourself a report for any custom date range right away. Each report includes your income and expense totals, a breakdown by category, and your 10 largest expenses and income items for that period.',
  },
  {
    question: 'How do I connect my AI assistant?',
    answer:
      'Finny includes a remote MCP server with OAuth 2.1 login. Add Finny’s MCP address in Claude, ChatGPT, Claude Code, Cursor, or VS Code, then sign in with your Finny email and password when prompted. You can disconnect all connected AI apps at once using the sign_out_everywhere tool.',
  },
  {
    question: 'How do I delete my account and data?',
    answer:
      'Visit /delete-account/ for step-by-step instructions to request permanent deletion of your Finny account, transactions, custom categories, report schedules, sessions, and profile photo. You can also ask your AI assistant to run sign_out_everywhere at any time to disconnect AI sessions.',
  },
];
