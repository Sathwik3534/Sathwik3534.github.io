/* =====================================================================
 * ALL SITE CONTENT LIVES IN THIS FILE.
 *
 * Edit the text below and the page updates; you never need to open a
 * component. A few rules:
 *   - Leave any URL as '' to hide the button or link that would use it
 *     (no broken links). This applies to repo, live, resume and cert URLs.
 *   - Emptying an array (e.g. `journey = []`) hides that whole section.
 *   - SEO / social-share text (title, description, preview image) lives in
 *     index.html, because it has to be in the HTML before React loads.
 * ===================================================================== */

/* ---------- Types (you can ignore these) ---------- */

export interface Profile {
  name: string
  /** The dashed pill above the headline. */
  badge: string
  /** The headline is split so the middle word gets the highlighter. */
  headline: { before: string; highlight: string; after: string }
  intro: string
  email: string
  github: string
  linkedin: string
  /** A PDF in /public, e.g. '/resume.pdf'. '' hides the Resume button. */
  resume: string
}

export interface Stat {
  value: string
  label: string
}

export interface SkillGroup {
  title: string
  items: string[]
}

export interface Project {
  title: string
  /** Small terracotta label on the card. */
  category: string
  description: string
  tags: string[]
  /** Repository URL. '' hides the "Code" button. */
  repo: string
  /** Live demo URL. '' hides the "Live" button. */
  live: string
  /** Featured projects span the full width of the grid. */
  featured?: boolean
}

export interface JourneyStep {
  title: string
  /** Optional date or label shown under the title, e.g. 'May – Jul 2026'. */
  when: string
  body: string
}

export interface Certification {
  title: string
  issuer: string
  year: string
  /** Credential / verification URL. '' shows the card without a link. */
  url: string
}

export interface SectionCopy {
  title: string
  intro: string
}

/* ---------- Profile & hero ---------- */

export const profile: Profile = {
  name: 'Sathwik',
  badge: 'Available for internships · 2027',
  headline: {
    before: 'Building',
    highlight: 'secure',
    after: 'software, from silicon to the cloud.',
  },
  intro:
    "I'm a final-year B.Tech student in Electronics & Instrumentation Engineering at VNRVJIET, Hyderabad. I'm working toward Application Security roles, focused on AI and LLM security.",
  email: 'sathwikmarri2004@gmail.com',
  github: 'https://github.com/Sathwik3534',
  linkedin: 'https://www.linkedin.com/in/sathwik-marri-ba9769293/',
  resume: '',
}

/* ---------- Section headings ---------- */
// The `title` is also the label on the jump-link chips under the hero.

export const sectionCopy = {
  skills: {
    title: 'Skills',
    intro: 'From microcontrollers and PLCs to web apps, AI agents and the security work that ties them together.',
  },
  projects: {
    title: 'Projects',
    intro: 'Things I have built, from security platforms to custom PCBs.',
  },
  journey: {
    title: 'Journey',
    intro: 'How I got from circuit boards to application security.',
  },
  certifications: {
    title: 'Certifications',
    intro: '',
  },
  contact: {
    title: 'Contact',
    intro:
      "Hiring for an AppSec internship, or want to talk about AI security? Send a message and it lands straight in my inbox.",
  },
} satisfies Record<string, SectionCopy>

/* ---------- Skills ---------- */

export const skills: SkillGroup[] = [
  {
    title: 'Web & full-stack',
    items: [
      'React',
      'Next.js (App Router)',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'FastAPI',
      'Python',
      'SQLite / SQLAlchemy',
      'Docker',
      'MERN',
    ],
  },
  {
    title: 'AI & automation',
    items: ['Claude API tool use', 'Agentic workflows', 'OpenAI API', 'n8n', 'Make'],
  },
  {
    title: 'Security',
    items: ['OWASP Top 10', 'Burp Suite', 'Nmap', 'Wireshark', 'Kali Linux', 'JWT auth design'],
  },
  {
    title: 'Embedded & industrial',
    items: [
      'STM32',
      'ARM Cortex-M4',
      'nRF24L01+',
      'PCB design (Gerbers)',
      'Siemens S7 / TIA Portal',
      'Ladder Logic',
      'LabVIEW',
    ],
  },
]

/* ---------- Projects ---------- */

export const projects: Project[] = [
  {
    title: 'SentinelAI',
    category: 'AI security',
    description:
      'An agentic pentest assistant: Claude drives security tooling through tool use against a Docker Compose lab running OWASP Juice Shop. Auth uses JWT access tokens with a refresh cookie.',
    tags: ['Next.js', 'FastAPI', 'Claude tool use', 'JWT auth', 'Docker Compose', 'OWASP Juice Shop'],
    repo: '',
    live: '',
    featured: true,
  },
  {
    title: 'HoneyNest',
    category: 'Threat detection',
    description:
      'Multi-tenant honeypot-as-a-service. SSH, HTTP and Siemens S7 / Modbus sensors send signed events to a live dashboard that enriches them, detects attacks and sends alerts.',
    tags: ['FastAPI', 'Next.js', 'Celery', 'Redis', 'TimescaleDB', 'Docker'],
    repo: 'https://github.com/Sathwik3534/honeynest',
    live: '',
  },
  {
    title: 'SandboxForge',
    category: 'Sandboxing',
    description:
      'A LeetCode-style online judge that treats every submission as hostile: each test runs in a fresh, read-only, network-less container, and an adversarial test suite runs in CI.',
    tags: ['FastAPI', 'Redis Streams', 'Postgres', 'Docker / gVisor', 'Next.js'],
    repo: 'https://github.com/Sathwik3534/sandboxforge',
    live: '',
  },
  {
    title: 'ApplyPilot',
    category: 'AI agent',
    description:
      "A job application agent that tailors resumes, drafts cover letters and tracks applications. It can't add a skill or number that isn't in your profile: that rule is enforced in code.",
    tags: ['Claude tool use', 'FastAPI', 'Next.js', 'JWT auth', 'Docker'],
    repo: 'https://github.com/Sathwik3534/ApplyPilot',
    live: '',
  },
  {
    title: 'Solana trading bot',
    category: 'Automation',
    description: 'API integration and backend automation for trading on the Solana blockchain.',
    tags: ['Solana', 'REST APIs', 'Backend automation'],
    repo: '',
    live: '',
  },
  {
    title: 'BLE interference study',
    category: 'Embedded',
    description:
      'A Microprocessors lab course project studying interference on BLE advertising channels, built on STM32 boards with nRF24L01+ radios.',
    tags: ['STM32', 'ARM Cortex-M4', 'nRF24L01+', 'BLE'],
    repo: '',
    live: '',
  },
  {
    title: 'Heart LED flasher PCB',
    category: 'Hardware',
    description:
      'A heart-shaped LED flasher on a custom PCB: an LM358 oscillator clocks a CD4017B decade counter that steps through the LEDs.',
    tags: ['LM358', 'CD4017B', 'PCB design', 'Gerbers'],
    repo: '',
    live: '',
  },
]

/* ---------- Journey (timeline) ---------- */
// Steps render in order with numbered markers. Add real roles here later,
// e.g. { title: 'Security intern, Company', when: 'May – Jul 2027', body: '…' }.

export const journey: JourneyStep[] = [
  {
    title: 'Started with hardware',
    when: '',
    body: 'Electronics & Instrumentation at VNRVJIET: STM32 firmware, nRF24L01+ radios, custom PCBs, and PLCs in Siemens TIA Portal with ladder logic and LabVIEW.',
  },
  {
    title: 'Moved up the stack',
    when: '',
    body: 'Built full-stack apps with React, Next.js, Node.js and FastAPI, and shipped them in Docker.',
  },
  {
    title: 'Put AI agents to work',
    when: '',
    body: 'Built Claude tool-use agents like ApplyPilot, plus automation flows in n8n and Make.',
  },
  {
    title: 'Now: securing what I build',
    when: '',
    body: 'Focused on application security for AI and LLM systems: OWASP Top 10, Burp Suite, threat models and sandboxing, with SentinelAI, HoneyNest and SandboxForge as the proving ground.',
  },
]

/* ---------- Certifications ---------- */

export const certifications: Certification[] = [
  { title: 'Generative AI certification', issuer: 'Oracle', year: '2025', url: '' },
  { title: 'Claude Code', issuer: 'Anthropic', year: '', url: '' },
]

/* ---------- Stats ---------- */
// Values can be computed from the lists above, so they stay in sync.

export const stats: Stat[] = [
  { value: String(projects.length), label: 'projects built' },
  { value: String(certifications.length), label: 'certifications' },
  { value: '4th', label: 'final year of B.Tech, EIE' },
  { value: 'AppSec + AI', label: 'where I am headed' },
]

/* ---------- Footer ---------- */

export const footer = {
  credit: 'Built by Sathwik',
}
