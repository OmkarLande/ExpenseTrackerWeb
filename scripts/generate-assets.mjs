import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const SCREENS_DIR = path.join(PUBLIC_DIR, 'screens');
const MASCOT_SRC = 'O:\\ExpenseTracker\\assets\\images\\wallet-mascot.png';

const COLORS = {
  bg: '#F5F3EE',
  card: '#FFFFFF',
  text: '#1B1B18',
  muted: '#6B6B65',
  line: '#E8E4DA',
  ink: '#14201B',
  accent: '#1F6F54',
  accentSoft: '#E2F1EC',
  income: '#2E8B57',
  expense: '#C0392B',
  onInkIncome: '#7FE0AE',
  onInkExpense: '#FF9B8E',
  onInkMuted: '#9FB8AA',
};

function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

async function generateMascotsAndOg() {
  await sharp(MASCOT_SRC).resize(512, 512).webp({ quality: 86 }).toFile(path.join(PUBLIC_DIR, 'mascot.webp'));
  await sharp(MASCOT_SRC).resize(512, 512).png({ compressionLevel: 9 }).toFile(path.join(PUBLIC_DIR, 'mascot.png'));

  const mascotBuf = await sharp(MASCOT_SRC).resize(340, 340).png().toBuffer();
  const iconBuf = await sharp(path.join(PUBLIC_DIR, 'icon-192.png')).resize(68, 68).png().toBuffer();

  const bgSvg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="${COLORS.bg}" />
    <circle cx="960" cy="315" r="270" fill="${COLORS.accentSoft}" opacity="0.85" />
    <circle cx="150" cy="570" r="220" fill="${COLORS.line}" opacity="0.7" />

    <text x="166" y="122" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="38" font-weight="700" fill="${COLORS.text}" letter-spacing="-0.8">Finny</text>

    <rect x="76" y="176" width="232" height="36" rx="18" fill="${COLORS.accentSoft}" />
    <text x="98" y="200" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="16" font-weight="600" fill="${COLORS.accent}">Android · Early testing</text>

    <text x="76" y="276" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="52" font-weight="700" fill="${COLORS.text}" letter-spacing="-1.2">Log an expense in seconds.</text>
    <text x="76" y="340" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="52" font-weight="700" fill="${COLORS.accent}" letter-spacing="-1.2">Know where it went.</text>

    <text x="76" y="410" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="24" fill="${COLORS.muted}">Quick add, monthly tracking, scheduled inbox reports,</text>
    <text x="76" y="444" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="24" fill="${COLORS.muted}">and an AI assistant via MCP.</text>

    <text x="76" y="556" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="20" font-weight="600" fill="${COLORS.accent}">finny.ogom.in</text>
  </svg>`;

  await sharp(Buffer.from(bgSvg))
    .composite([
      { input: iconBuf, left: 76, top: 76 },
      { input: mascotBuf, left: 790, top: 145 },
    ])
    .png()
    .toFile(path.join(PUBLIC_DIR, 'og-image.png'));
}

function phoneSvg(title, subtitle, bodySvg, activeTab = 'Home') {
  const tabs = ['Home', 'History', 'Reports', 'Profile'];
  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="540" height="1170" viewBox="0 0 540 1170">
    <defs>
      <filter id="s" x="-6%" y="-6%" width="112%" height="120%">
        <feDropShadow dx="0" dy="4" stdDeviation="8" flood-color="#14201B" flood-opacity="0.06" />
      </filter>
    </defs>
    <rect width="540" height="1170" fill="${COLORS.bg}" />
    <text x="36" y="42" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="17" font-weight="600" fill="${COLORS.text}">09:41</text>
    <circle cx="436" cy="35" r="3.5" fill="${COLORS.muted}" />
    <path d="M446 39 L454 31 M454 39 L454 29" stroke="${COLORS.muted}" stroke-width="2" stroke-linecap="round" />
    <rect x="466" y="27" width="40" height="16" rx="4" fill="none" stroke="${COLORS.muted}" stroke-width="1.8" />
    <rect x="470" y="31" width="28" height="8" rx="1.5" fill="${COLORS.accent}" />

    <text x="36" y="100" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="14" font-weight="700" fill="${COLORS.accent}" letter-spacing="1">${esc(subtitle)}</text>
    <text x="36" y="144" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="32" font-weight="700" fill="${COLORS.text}" letter-spacing="-0.6">${esc(title)}</text>

    ${bodySvg}

    <rect x="0" y="1062" width="540" height="108" fill="${COLORS.card}" />
    <line x1="0" y1="1062" x2="540" y2="1062" stroke="${COLORS.line}" stroke-width="1" />
    ${tabs
      .map((t, idx) => {
        const cx = 68 + idx * 135;
        const on = t === activeTab;
        return `
          ${on ? `<rect x="${cx - 40}" y="1076" width="80" height="30" rx="15" fill="${COLORS.accentSoft}" />` : ''}
          <text x="${cx}" y="1126" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="14" font-weight="${on ? '700' : '500'}" fill="${on ? COLORS.accent : COLORS.muted}">${t}</text>
          <circle cx="${cx}" cy="1091" r="6" fill="${on ? COLORS.accent : COLORS.line}" />
        `;
      })
      .join('')}
    <rect x="200" y="1146" width="140" height="5" rx="2.5" fill="${COLORS.line}" />
  </svg>`;
}

function txRow(y, category, desc, amount, isIncome = false) {
  return `
    <g transform="translate(32, ${y})" filter="url(#s)">
      <rect width="476" height="92" rx="18" fill="${COLORS.card}" stroke="${COLORS.line}" stroke-width="1.2" />
      <rect x="18" y="22" width="48" height="48" rx="14" fill="${COLORS.accentSoft}" />
      <circle cx="42" cy="46" r="10" fill="${isIncome ? COLORS.income : COLORS.accent}" />
      <text x="82" y="42" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="20" font-weight="600" fill="${COLORS.text}">${esc(category)}</text>
      <text x="82" y="68" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="15" fill="${COLORS.muted}">${esc(desc)}</text>
      <text x="454" y="44" text-anchor="end" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="20" font-weight="700" fill="${isIncome ? COLORS.income : COLORS.expense}">${esc(amount)}</text>
      <text x="454" y="68" text-anchor="end" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="13" fill="${COLORS.muted}">Today</text>
    </g>`;
}

async function generateScreens() {
  await fs.mkdir(SCREENS_DIR, { recursive: true });

  const screens = {
    'hero-dashboard.png': phoneSvg(
      'Hello, Aarav',
      'FINNY DASHBOARD',
      `
      <g filter="url(#s)">
        <rect x="32" y="176" width="476" height="236" rx="22" fill="${COLORS.ink}" />
        <text x="60" y="218" font-family="system-ui, sans-serif" font-size="17" font-weight="600" fill="${COLORS.onInkMuted}">Total Balance</text>
        <text x="60" y="274" font-family="system-ui, sans-serif" font-size="42" font-weight="700" fill="#FFFFFF">₹28,450</text>
        <text x="60" y="330" font-family="system-ui, sans-serif" font-size="15" fill="${COLORS.onInkMuted}">Income</text>
        <text x="60" y="362" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="${COLORS.onInkIncome}">₹54,000</text>
        <text x="270" y="330" font-family="system-ui, sans-serif" font-size="15" fill="${COLORS.onInkMuted}">Expense</text>
        <text x="270" y="362" font-family="system-ui, sans-serif" font-size="22" font-weight="700" fill="${COLORS.onInkExpense}">₹25,550</text>
      </g>

      <text x="36" y="458" font-family="system-ui, sans-serif" font-size="19" font-weight="700" fill="${COLORS.text}">Recent Transactions</text>
      ${txRow(480, 'Food & Dining', 'Lunch at canteen', '₹250')}
      ${txRow(586, 'Groceries', 'Vegetables and milk', '₹640')}
      ${txRow(692, 'Salary', 'Monthly credit', '₹54,000', true)}
      ${txRow(798, 'Transport', 'Metro top-up', '₹300')}

      <g filter="url(#s)">
        <circle cx="462" cy="990" r="36" fill="${COLORS.accent}" />
        <path d="M462 976 V1004 M448 990 H476" stroke="#FFF" stroke-width="4" stroke-linecap="round" />
      </g>
      `,
      'Home'
    ),
    'quick-add-widget.png': phoneSvg(
      'Add Transaction',
      'IN-APP & HOME WIDGETS',
      `
      <g filter="url(#s)">
        <rect x="32" y="176" width="476" height="92" rx="18" fill="${COLORS.card}" stroke="${COLORS.accent}" stroke-width="2" />
        <text x="58" y="232" font-family="system-ui, sans-serif" font-size="34" font-weight="700" fill="${COLORS.text}">₹ 250.00</text>
      </g>

      <rect x="32" y="292" width="228" height="52" rx="26" fill="${COLORS.expense}" />
      <text x="146" y="325" text-anchor="middle" font-family="system-ui, sans-serif" font-size="17" font-weight="700" fill="#FFF">Expense</text>
      <rect x="280" y="292" width="228" height="52" rx="26" fill="${COLORS.card}" stroke="${COLORS.line}" />
      <text x="394" y="325" text-anchor="middle" font-family="system-ui, sans-serif" font-size="17" font-weight="600" fill="${COLORS.text}">Income</text>

      <text x="36" y="388" font-family="system-ui, sans-serif" font-size="16" font-weight="600" fill="${COLORS.accent}">Category</text>
      <rect x="32" y="408" width="138" height="44" rx="22" fill="${COLORS.accentSoft}" stroke="${COLORS.accent}" />
      <text x="101" y="436" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="600" fill="${COLORS.accent}">Food</text>
      <rect x="184" y="408" width="144" height="44" rx="22" fill="${COLORS.card}" stroke="${COLORS.line}" />
      <text x="256" y="436" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="${COLORS.text}">Groceries</text>
      <rect x="342" y="408" width="166" height="44" rx="22" fill="${COLORS.card}" stroke="${COLORS.line}" />
      <text x="425" y="436" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" fill="${COLORS.text}">Transport</text>

      <text x="36" y="510" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="${COLORS.muted}" letter-spacing="0.8">ANDROID HOME-SCREEN WIDGETS</text>
      <g filter="url(#s)">
        <rect x="32" y="534" width="476" height="196" rx="28" fill="${COLORS.accent}" />
        <text x="62" y="580" font-family="system-ui, sans-serif" font-size="17" fill="${COLORS.onInkMuted}">December spend</text>
        <text x="62" y="636" font-family="system-ui, sans-serif" font-size="44" font-weight="700" fill="#FFF">₹25,550</text>
        <circle cx="452" cy="594" r="24" fill="#FFF" />
        <path d="M452 584 V604 M442 594 H462" stroke="${COLORS.accent}" stroke-width="3.5" stroke-linecap="round" />
        <text x="62" y="694" font-family="system-ui, sans-serif" font-size="16" fill="${COLORS.onInkMuted}">Income ₹54,000   ·   Net ₹28,450</text>
      </g>

      <g filter="url(#s)">
        <rect x="32" y="756" width="248" height="72" rx="24" fill="${COLORS.accent}" />
        <text x="156" y="799" text-anchor="middle" font-family="system-ui, sans-serif" font-size="19" font-weight="700" fill="#FFF">+ Add expense</text>
      </g>
      `,
      'Home'
    ),
    'categories-monthly.png': phoneSvg(
      'Categories & trends',
      'BUILT-IN + CUSTOM',
      `
      <g filter="url(#s)">
        <rect x="32" y="176" width="476" height="270" rx="22" fill="${COLORS.card}" stroke="${COLORS.line}" />
        <text x="58" y="218" font-family="system-ui, sans-serif" font-size="18" font-weight="700" fill="${COLORS.text}">Monthly spending</text>
        <rect x="64" y="340" width="44" height="72" rx="8" fill="${COLORS.accentSoft}" />
        <rect x="134" y="300" width="44" height="112" rx="8" fill="${COLORS.accentSoft}" />
        <rect x="204" y="274" width="44" height="138" rx="8" fill="${COLORS.accentSoft}" />
        <rect x="274" y="318" width="44" height="94" rx="8" fill="${COLORS.accentSoft}" />
        <rect x="344" y="256" width="44" height="156" rx="8" fill="${COLORS.accent}" />
        <rect x="414" y="294" width="44" height="118" rx="8" fill="${COLORS.accentSoft}" />
      </g>

      <text x="36" y="502" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="${COLORS.muted}" letter-spacing="0.8">CUSTOM CATEGORIES</text>
      ${txRow(526, 'Food & Dining', 'Built-in · Customisable icon & colour', '₹6,420')}
      ${txRow(636, 'Coffee & Snacks', 'Custom category · 14 items', '₹1,840')}
      ${txRow(746, 'Utilities', 'Internet, power, mobile', '₹3,290')}
      `,
      'History'
    ),
    'email-reports.png': phoneSvg(
      'Email reports',
      'WEEKLY · MONTHLY · YEARLY',
      `
      <text x="36" y="198" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="${COLORS.muted}" letter-spacing="0.8">YOUR SCHEDULES (UP TO 10)</text>
      <g filter="url(#s)">
        <rect x="32" y="218" width="476" height="112" rx="20" fill="${COLORS.card}" stroke="${COLORS.line}" />
        <text x="58" y="264" font-family="system-ui, sans-serif" font-size="21" font-weight="700" fill="${COLORS.ink}">Monthly on the 1st</text>
        <text x="58" y="296" font-family="system-ui, sans-serif" font-size="16" fill="${COLORS.muted}">Next report: 1 Jan 2027</text>
        <rect x="414" y="256" width="66" height="36" rx="18" fill="${COLORS.accent}" />
        <circle cx="462" cy="274" r="13" fill="#FFF" />
      </g>

      <g filter="url(#s)">
        <rect x="32" y="348" width="476" height="112" rx="20" fill="${COLORS.card}" stroke="${COLORS.line}" />
        <text x="58" y="394" font-family="system-ui, sans-serif" font-size="21" font-weight="700" fill="${COLORS.ink}">Weekly on Sunday</text>
        <text x="58" y="426" font-family="system-ui, sans-serif" font-size="16" fill="${COLORS.muted}">Next report: 20 Dec 2026</text>
        <rect x="414" y="386" width="66" height="36" rx="18" fill="${COLORS.accent}" />
        <circle cx="462" cy="404" r="13" fill="#FFF" />
      </g>

      <rect x="32" y="496" width="476" height="270" rx="22" fill="${COLORS.accentSoft}" />
      <text x="58" y="544" font-family="system-ui, sans-serif" font-size="19" font-weight="700" fill="${COLORS.accent}">Inside every report email</text>
      <text x="58" y="586" font-family="system-ui, sans-serif" font-size="17" fill="${COLORS.text}">• Total expense, income, and net balance</text>
      <text x="58" y="622" font-family="system-ui, sans-serif" font-size="17" fill="${COLORS.text}">• Spending breakdown by category</text>
      <text x="58" y="658" font-family="system-ui, sans-serif" font-size="17" fill="${COLORS.text}">• Top 10 largest expenses &amp; income items</text>
      <text x="58" y="704" font-family="system-ui, sans-serif" font-size="16" fill="${COLORS.muted}">Or email any custom date range on demand.</text>
      `,
      'Reports'
    ),
    'ask-ai-mcp.png': phoneSvg(
      'Ask your AI',
      'FINNY MCP · OAUTH 2.1',
      `
      <rect x="92" y="200" width="416" height="92" rx="22" fill="${COLORS.accent}" />
      <text x="120" y="242" font-family="system-ui, sans-serif" font-size="19" font-weight="600" fill="#FFF">“How much did I spend on</text>
      <text x="120" y="270" font-family="system-ui, sans-serif" font-size="19" font-weight="600" fill="#FFF">food this month?”</text>

      <g filter="url(#s)">
        <rect x="32" y="316" width="428" height="162" rx="22" fill="${COLORS.card}" stroke="${COLORS.line}" />
        <text x="58" y="356" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="${COLORS.accent}">FINNY MCP · spending_summary</text>
        <text x="58" y="394" font-family="system-ui, sans-serif" font-size="19" font-weight="600" fill="${COLORS.text}">Food &amp; Dining this month: ₹4,280</text>
        <text x="58" y="428" font-family="system-ui, sans-serif" font-size="16" fill="${COLORS.muted}">Across 11 expenses since 1 Dec.</text>
      </g>

      <rect x="142" y="514" width="366" height="68" rx="22" fill="${COLORS.accent}" />
      <text x="172" y="555" font-family="system-ui, sans-serif" font-size="19" font-weight="600" fill="#FFF">“Add 250 for lunch”</text>

      <g filter="url(#s)">
        <rect x="32" y="606" width="428" height="128" rx="22" fill="${COLORS.card}" stroke="${COLORS.line}" />
        <text x="58" y="646" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="${COLORS.accent}">FINNY MCP · add_transaction</text>
        <text x="58" y="684" font-family="system-ui, sans-serif" font-size="19" font-weight="600" fill="${COLORS.text}">Added ₹250 · Food · Today</text>
      </g>
      `,
      'Profile'
    ),
  };

  for (const [name, svg] of Object.entries(screens)) {
    await sharp(Buffer.from(svg))
      .png({ compressionLevel: 9, palette: true })
      .toFile(path.join(SCREENS_DIR, name));
  }
}

await generateMascotsAndOg();
await generateScreens();
console.log('Generated upgraded Finny mascots, og-image.png, and screen previews.');
