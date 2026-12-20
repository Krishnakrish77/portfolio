const avatar = {
  src: 'https://media.licdn.com/dms/image/v2/D4D03AQGIBNYRHeOc_Q/profile-displayphoto-crop_800_800/B4DZ_b.lQGHQAI-/0/1786102045762?e=1799280000&v=beta&t=DSnHBsQeLmOwe75dWpLtAPv7HAYcboplqWfwuRRXyMQ',
  width: 800,
  height: 800,
};

export const profile = {
  name: 'Sarukrishna Ayyamperumal',
  shortName: 'Sarukrishna',
  initials: 'SA',
  avatar,
  role: 'Software Development Engineer in Test (SDET)',
  focus: 'AI engineering, quality, and integration',
  location: 'Chennai, Tamil Nadu, India',
  email: 'a.sarukrishna@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sarukrishna-a-119a5681',
  github: 'https://github.com/Krishnakrish77',
  blog: 'https://voiceofsk.blogspot.com/',
  availability: 'Open to AI engineering roles',
  bio: "I'm an SDET at Workato and an M.Tech AI & Machine Learning student at BITS Pilani. My work sits around agentic AI, test automation, and enterprise integration.",
  heroLead: 'I test AI systems, and I build them too.',
  heroSummary:
    "I test software at Workato and study AI & Machine Learning at BITS Pilani. Most of my work sits where agentic AI, test automation, and enterprise integration meet. I use AI to move faster, but I still want proof before I trust a result.",
  tagline: 'Connect the systems. Automate the checks. Keep the evidence.',
};

export const seo = {
  title: 'Sarukrishna Ayyamperumal - SDET, AI engineering, and integration',
  description:
    "Sarukrishna is an SDET at Workato and an M.Tech AI & ML student at BITS Pilani. He works on agentic AI, AI-assisted test automation, enterprise integration, and applied machine learning.",
};

export const proofPoints = [
  { value: '5+', label: 'years in software quality & integration', detail: 'Oct 2021 - Present' },
  { value: 'SDET', label: 'at Workato', detail: 'Sep 2025 - Present' },
  { value: 'M.Tech', label: 'AI & Machine Learning', detail: 'BITS Pilani · expected May 2028' },
  { value: '4 yrs', label: 'at Esko', detail: 'QA → integration platforms → APIM' },
];

export type CaseStudy = {
  id: string;
  index: string;
  company: string;
  logo?: { src: string; width: number; height: number };
  label: string;
  title: string;
  summary: string;
  outcome: string;
  tags: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: 'workato',
    index: '01',
    company: 'Workato',
    logo: { src: '/logos/workato.png', width: 276, height: 156 },
    label: 'Agentic quality · AI-assisted testing',
    title: 'Testing a connected platform, with AI in the loop.',
    summary:
      'I work across a monolith and several microservices, and I use AI to speed up test design and automation. I also led our move from a legacy test management tool to Allure TestOps, and I help maintain an unofficial community SDK for the Genie Headless API.',
    outcome: 'I use AI to accelerate testing, boring and repetitive work',
    tags: ['SDET', 'Agentic QA', 'Allure TestOps', 'Claude Code', 'Harness Engineering', 'Microservices'],
  },
  {
    id: 'esko',
    index: '02',
    company: 'Esko',
    logo: { src: '/logos/esko.svg', width: 149, height: 45 },
    label: 'Integration platforms · APIM · QA',
    title: 'Four years wiring enterprise systems together.',
    summary:
      'I started at Esko in QA on a SaaS label and artwork management product, then moved into R&D on an integration platform powered by Workato. I built connectors for products like Adobe AEM, Veeva Vault, and Salsify, managed product backlog, advised on integrations, and helped launch a new API management solution.',
    outcome: 'Finalist at Esko Innovation Days 2025 for the cloud architecture behind Nexus.',
    tags: ['Integration platform', 'APIM', 'Workato', 'Esko WebCenter', 'Adobe CC', 'Connector SDK', 'APIs'],
  },
  {
    id: 'ai-ml',
    index: '03',
    company: 'Applied AI / ML',
    label: 'M.Tech · LLM tooling · Local inference',
    title: 'Learning machine learning by building things.',
    summary:
      "I'm working through my M.Tech in AI & Machine Learning at BITS Pilani while building alongside it: comparing classifiers with care around data leakage, writing SDKs for agentic APIs, and running local models on a Raspberry Pi 5.",
    outcome: 'Mostly tabular ML, LLM tooling, and local inference. Currently experimenting with SLMs',
    tags: ['Python', 'scikit-learn', 'LLM APIs', 'Transformers', 'CNN', 'Raspberry Pi 5', 'Model evaluation', 'PyTorch', 'LoRA'],
  },
];

export const approachSteps = [
  {
    index: '01',
    title: 'Plan',
    description: 'Start with the risk and the behavior you expect. The tool comes later.',
  },
  {
    index: '02',
    title: 'Generate',
    description: 'Use AI for first drafts of tests, data, and migrations. Check the result before trusting it.',
  },
  {
    index: '03',
    title: 'Run',
    description: 'Automate at the UI, API, and service level, close to where the change lives.',
  },
  {
    index: '04',
    title: 'Triage',
    description: 'Group failures, split noise from real regressions, and keep the evidence attached.',
  },
  {
    index: '05',
    title: 'Verify',
    description: 'Keep deterministic checks and a human in the loop wherever the result is probabilistic.',
  },
];

export type SkillGroup = {
  title: string;
  color: 'c1' | 'c2' | 'c3' | 'c4';
  summary: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'AI & Machine Learning',
    color: 'c1',
    summary: 'How models work, how to test them, and the plumbing that makes them useful.',
    items: [
      'CNN & DNN fundamentals',
      'scikit-learn',
      'Model evaluation',
      'LLM APIs & streaming',
      'Agentic workflows',
      'Claude Code',
      'Model Context Protocol (MCP)',
      'Local inference on Raspberry Pi',
      'PyTorch',
      'LoRA',
    ],
  },
  {
    title: 'Quality Engineering',
    color: 'c2',
    summary: 'Ways to ship quickly without skipping the checks.',
    items: [
      'Test strategy',
      'UI & API automation',
      'Microservices quality',
      'Allure TestOps',
      'Postman',
      'SOAPUI',
      'JMeter',
      'Zephyr Squad',
    ],
  },
  {
    title: 'Integration & Platforms',
    color: 'c3',
    summary: 'Getting separate systems to work together without surprises.',
    items: [
      'REST APIs',
      'Enterprise connectors',
      'Adobe AEM',
      'Veeva Vault',
      'Salsify',
      'Workato',
      'API management (APIM)',
      'Backlog & integration consulting',
    ],
  },
  {
    title: 'Languages & Tools',
    color: 'c4',
    summary: 'Tools I use most days.',
    items: ['Python', 'TypeScript & JavaScript', 'Git', 'Docker', 'Jira', 'Postman', 'SOAPUI'],
  },
];

export const experience = [
  {
    company: 'Workato',
    location: 'Chennai, India',
    logo: { src: '/logos/workato.png', width: 276, height: 156 },
    period: 'Sep 2025 - Present',
    roles: [{ title: 'Software Development Engineer in Test (SDET)', dates: 'Sep 2025 - Present' }],
    note: "I look after quality across a monolith and several microservices. I use AI, including Claude Code, to speed up testing and automation, and I led the move from a legacy test management tool to Allure TestOps. I also contribute to agentic tooling around the Genie Headless API and MCP.",
    tags: ['AI-assisted testing', 'Allure TestOps', 'Agentic tooling', 'Microservices', 'Harness engineering'],
  },
  {
    company: 'Esko',
    location: 'Bengaluru, India',
    logo: { src: '/logos/esko.svg', width: 149, height: 45 },
    period: 'Oct 2021 - Sep 2025',
    roles: [
      { title: 'QA Engineer II', dates: 'Apr 2025 - Sep 2025' },
      { title: 'QA Engineer I', dates: 'Oct 2022 - Mar 2025' },
      { title: 'QA Engineer Trainee', dates: 'Oct 2021 - Oct 2022' },
    ],
    note: 'Four years that started in QA and ended in integration R&D, product ownership, and API management. I built connectors for Adobe AEM, Veeva Vault, and Salsify, helped launch a new APIM solution, and was a finalist at Esko Innovation Days 2025 for the cloud architecture behind Nexus.',
    tags: ['Workato', 'APIM', 'Enterprise connectors', 'QA', 'Esko Products', 'Adobe CC'],
  },
];

export const education = {
  current: {
    degree: 'M.Tech, Artificial Intelligence & Machine Learning',
    institution: 'BITS Pilani',
    logo: { src: '/logos/bits-pilani.png', width: 240, height: 240 },
    dates: 'Jul 2026 - May 2028 (expected)',
  },
  undergrad: {
    degree: 'B.E., Printing Technology',
    institution: 'College of Engineering, Guindy',
    logo: { src: '/logos/ceg.png', width: 214, height: 202 },
    dates: '2017 - 2021',
    score: 'CGPA 8.99 / 10',
  },
};

export const recognition = [
  'Outstanding Employee of the Year - Esko, 2024',
  'Finalist, Esko Innovation Days 2025 - architecting the Nexus integration platform on cloud',
  'Honorary Mention, Esko Innovation Days 2022 · Nominated, Esko Rookie of the Year 2022',
  'Finalist, South Zone Print Olympiad 2020 · Winner, Paper Presentation, Imprint 2020',
];

export const certificationLogos = {
  workato: { src: '/logos/workato-icon.png', width: 32, height: 32 },
  esko: { src: '/logos/esko-icon.png', width: 48, height: 48 },
  veracode: { src: '/logos/veracode.png', width: 180, height: 180 },
  udemy: { src: '/logos/udemy.svg', width: 24, height: 24 },
  linkedin: { src: '/logos/linkedin.svg', width: 24, height: 24 },
  coursera: { src: '/logos/coursera.svg', width: 24, height: 24 },
  apollo: { src: '/logos/apollo.svg', width: 24, height: 24 },
  oreilly: { src: '/logos/oreilly.png', width: 48, height: 48 },
} as const;

export type CertificationIssuer = keyof typeof certificationLogos;

export type Certification = {
  name: string;
  issuer: string;
  issuerKey: CertificationIssuer;
  kind: string;
  linkLabel?: string;
  url?: string;
};

export const certifications: Certification[] = [
  {
    name: 'Foundations Level 1',
    issuer: 'Workato',
    issuerKey: 'workato',
    kind: 'Certification',
    url: 'https://www.credential.net/5e1bb805-ced4-478d-af26-d9763861e9f6',
  },
  {
    name: 'Foundations Level 2',
    issuer: 'Workato',
    issuerKey: 'workato',
    kind: 'Certification',
    url: 'https://www.credential.net/0719a0b8-f148-445c-a5a4-a5d3db9ab3cb',
  },
  {
    name: 'Automation Pro III',
    issuer: 'Workato',
    issuerKey: 'workato',
    kind: 'Certification',
  },
  {
    name: 'Enterprise Automation',
    issuer: 'Workato',
    issuerKey: 'workato',
    kind: 'Certification',
  },
  {
    name: 'Marketing Process Automation',
    issuer: 'Workato',
    issuerKey: 'workato',
    kind: 'Certification',
  },
  {
    name: 'Naveen to Nipun (N2N) Advanced Developer Certification - S2 cloud solution',
    issuer: 'Esko',
    issuerKey: 'esko',
    kind: 'Certification',
  },
  {
    name: 'Security Labs Champion Level 1',
    issuer: 'Veracode',
    issuerKey: 'veracode',
    kind: 'Badge',
    url: 'https://securitylabs.veracode.com/certificate/decf4b3dc2',
  },
  {
    name: 'Security Labs Champion Level 2',
    issuer: 'Veracode',
    issuerKey: 'veracode',
    kind: 'Badge',
    url: 'https://securitylabs.veracode.com/certificate/9998335a30',
  },
  {
    name: 'Selenium in Java: Simple Test Automation Framework',
    issuer: 'Udemy',
    issuerKey: 'udemy',
    kind: 'Course certificate',
    url: 'https://www.udemy.com/certificate/UC-25a88241-19c7-4b9a-92a2-3fabe45e333a/',
  },
  {
    name: 'Machine Learning with Python: Foundations',
    issuer: 'LinkedIn Learning',
    issuerKey: 'linkedin',
    kind: 'Course certificate',
    url: 'https://www.linkedin.com/learning/certificates/80176cea04be4ad4ddd11997ddb0f295bc141b073dc603eabefea91e498a28ba',
  },
  {
    name: 'SQL for Beginners - MySQL',
    issuer: 'Udemy',
    issuerKey: 'udemy',
    kind: 'Course certificate',
    url: 'https://www.udemy.com/certificate/UC-71ec8056-0a5f-442f-b2c1-53128b39073c/',
  },
  {
    name: 'Agile Project Management',
    issuer: 'Udemy',
    issuerKey: 'udemy',
    kind: 'Course certificate',
    url: 'https://www.udemy.com/certificate/UC-3ae98dab-1b9c-4174-9d9d-c8f434846885/',
  },
  {
    name: 'Introduction to Software Testing',
    issuer: 'Coursera',
    issuerKey: 'coursera',
    kind: 'Course certificate',
    url: 'https://www.coursera.org/account/accomplishments/certificate/WW97BF9LAAC4',
  },
  {
    name: 'Programming for Everybody (Getting Started with Python)',
    issuer: 'Coursera',
    issuerKey: 'coursera',
    kind: 'Course certificate',
    url: 'https://www.coursera.org/account/accomplishments/certificate/V47CKLYZBFXR',
  },
  {
    name: 'Machine Learning with Python: Logistic Regression',
    issuer: 'LinkedIn Learning',
    issuerKey: 'linkedin',
    kind: 'Course certificate',
    linkLabel: 'View course',
    url: 'https://www.linkedin.com/learning/machine-learning-with-python-logistic-regression',
  },
  {
    name: 'PyTorch Essential Training: Deep Learning',
    issuer: 'LinkedIn Learning',
    issuerKey: 'linkedin',
    kind: 'Course certificate',
    url: 'https://www.linkedin.com/learning/certificates/6435dc3f9849b02b9e048136b924a5bf85cb4a7c9a5b3cb368cabb45c20bc982',
  },
  {
    name: 'Graph Developer - Associate',
    issuer: 'Apollo GraphQL',
    issuerKey: 'apollo',
    kind: 'Certification',
    url: 'https://www.apollographql.com/tutorials/certifications/64376442-05d1-4c18-9c98-45c508d6036f',
  },
  {
    name: 'AI Apps with SLMs',
    issuer: "O'Reilly Media",
    issuerKey: 'oreilly',
    kind: 'Badge',
    url: 'https://www.credly.com/badges/4f378570-43dc-4fb2-b388-87b2081ae4b8/linked_in_profile',
  },
  {
    name: 'Workato Agentic AI Basics',
    issuer: 'Workato Academy',
    issuerKey: 'workato',
    kind: 'Course certificate',
  },
  {
    name: 'OWASP Top 10 Web Application Security for Absolute Beginners',
    issuer: 'Udemy',
    issuerKey: 'udemy',
    kind: 'Course certificate',
    url: 'https://www.udemy.com/certificate/UC-8ccf95e9-f26e-4240-a69f-134cc891ef1d/',
  },
];

export type ProjectFact = {
  label: string;
  value: string;
};

export type Project = {
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  repo: string;
  demo: string;
  note: string;
  year: string;
  cardTitle?: string;
  facts?: ProjectFact[];
};

export const projects: Project[] = [
  {
    name: 'Genie Headless API SDK',
    tagline: 'Python and TypeScript SDKs for an agentic chat API.',
    description: 'Open source SDKs for the Workato Genie Headless API.',
    cardTitle: 'SDK facts',
    facts: [
      { label: 'Covers', value: 'Conversation management, streaming events, and approvals' },
      { label: 'Auth', value: 'Runtime-connection authorization' },
      { label: 'Files', value: 'File uploads' },
      { label: 'Example', value: 'Small server-side web-chat with a custom interface' },
    ],
    tags: ['Python', 'TypeScript', 'LLM APIs', 'Streaming', 'Agentic'],
    repo: 'https://github.com/Krishnakrish77/genie-api-sdk',
    demo: '',
    note: 'Unofficial SDK for Workato Genie Headless API.',
    year: '2026',
  },
  {
    name: 'Dry bean classifier',
    tagline: 'Comparing five classifiers on 13,611 dry-bean samples.',
    description:
      'An end-to-end ML workflow over 16 numeric features and seven classes, with a Streamlit app for predictions and model comparison.',
    cardTitle: 'Model card',
    facts: [
      {
        label: 'Evaluation',
        value: 'Stratified, group-aware split so duplicate rows stayed out of training and test',
      },
      { label: 'SVM', value: '0.9405 macro F1 and 0.9298 accuracy' },
      { label: 'Best AUC', value: 'Logistic Regression at 0.9949, the highest of the five' },
    ],
    tags: ['Python', 'scikit-learn', 'Jupyter', 'Streamlit', 'Model evaluation'],
    repo: 'https://github.com/Krishnakrish77/dry-bean-classifier',
    demo: 'https://dry-bean-classifier-ml.streamlit.app/',
    note: 'The live Streamlit app may take a moment to wake up.',
    year: '2026',
  },
  {
    name: 'PrintSight',
    tagline: 'Predicting barcode readability from image, lighting, and decoder features.',
    description:
      'An end-to-end ML pipeline that generates synthetic barcodes, ingests external barcode datasets, and derives proxy readability labels from reference decoding and a deterministic perturbation panel. It trains a calibrated classifier and ships a Streamlit app that compares decoder and model verdicts across simulated lighting conditions.',
    cardTitle: 'Model card',
    facts: [
      {
        label: 'Labels',
        value: 'Proxy readable, fragile, or unreadable from zxing-cpp decoding and a 10-variant perturbation panel',
      },
      { label: 'Splits', value: 'Grouped by physical symbol and stratified by label and source' },
      { label: 'Model', value: 'LightGBM binary classifier with isotonic calibration and threshold selection' },
      {
        label: 'Lighting',
        value: 'Glare, low light, oblique, and red 660 nm conditions simulated for training and diagnostics',
      },
    ],
    tags: ['Python', 'LightGBM', 'zxing-cpp', 'Streamlit', 'Model calibration'],
    repo: 'https://github.com/Krishnakrish77/printsight',
    demo: 'https://printsight.streamlit.app/',
    note: 'The bar code readability is more of a proxy assessment, not an ISO/IEC compliance grade.',
    year: '2026',
  },
  {
    name: 'TeleDirect7Bot',
    tagline: 'A media library that lives in Telegram, with streaming and AI picks.',
    description:
      'I built a Python service and React web app around a Telegram channel. It has TMDB-enriched search, HLS streaming, watch progress, watchlists, admin tools, and optional library-grounded AI picks. It runs with MongoDB.',
    cardTitle: 'Feature highlights',
    facts: [
      { label: 'Search', value: 'TMDB-enriched search across movies, series, and anime' },
      { label: 'Streaming', value: 'HLS playback with watch progress and watchlists' },
      { label: 'Photos', value: 'Private photo repository support' },
      { label: 'Live TV', value: 'Support for live IPTV' },
      { label: 'Books', value: 'Personal book catalog and ships an ebook reader' },
      { label: 'Admin', value: 'Admin tools for managing the channel library' },
      { label: 'AI picks', value: 'AI recommendations and spoiler free chatbot' },
    ],
    tags: ['Python', 'React', 'Telegram', 'MongoDB', 'AI picks'],
    repo: 'https://github.com/Krishnakrish77/TeleDirect7Bot',
    demo: 'https://olympic-lorianne-kksoftsolutions-87c05347.koyeb.app/',
    note: 'For movie, series, and anime buffs who want to create a private library like mine.',
    year: '2026',
  },
  {
    name: 'Career Coach',
    tagline: 'A job-search helper that starts with ATS readiness.',
    description:
      'I built a Chrome extension and dashboard for saving roles, finding openings, checking resume ATS readiness, tailoring applications, and organizing interview prep in one place.',
    tags: ['JavaScript', 'Chrome Extension', 'Supabase', 'Product engineering'],
    repo: 'https://github.com/Krishnakrish77/career-coach',
    demo: 'https://krishnakrish77.github.io/career-coach/',
    note: 'The hosted version may need an invite.',
    year: '2026',
  },
  {
    name: 'MovieR',
    tagline: 'A social movie app for discovery, watchlists, and sharing.',
    description:
      'I built a cross-platform Expo app for discovering and searching movies and TV series, checking ratings and release details, watching trailers, and keeping a watchlist. Firebase-backed accounts, groups, and chat let friends share favorites and decide what to watch together.',
    tags: ['React Native', 'Expo', 'Firebase', 'NativeWind'],
    repo: 'https://github.com/Krishnakrish77/movier',
    demo: 'https://movier-88f92.web.app/',
    note: 'The web build is a demo; the Android app is targeted for mobile.',
    year: '2024',
  },
  {
    name: 'Teams Overlay Hider',
    tagline: 'Hides the Microsoft Teams sharing bar so presentations stay clear.',
    description:
      'A Windows utility that hides the red Teams screen-sharing bar and brings it back when the pointer reaches the top center of the screen. It toggles with Ctrl + ; and comes as an AutoHotkey v2 script plus a Python version.',
    tags: ['AutoHotkey', 'Python', 'Windows', 'Microsoft Teams'],
    repo: 'https://github.com/Krishnakrish77/TeamsOverlayHider',
    demo: '',
    note: 'Tested on Windows 10.',
    year: '2024',
  },
  {
    name: 'Mutefy',
    tagline: 'Mutes Spotify ads on desktop and plays local music instead.',
    description:
      'A Windows app that watches Spotify playback, mutes it when an ad starts, and offers to play a random track from a local MP3 folder instead. Built with Python, Spotipy, pycaw, and Tkinter.',
    tags: ['Python', 'Spotify API', 'Tkinter', 'Windows'],
    repo: 'https://github.com/Krishnakrish77/mutefy',
    demo: '',
    note: 'Requires your own Spotify developer credentials.',
    year: '2023',
  },
  {
    name: 'AR Business Card',
    tagline: "A marker-based interactive AR business card that runs in the browser.",
    description:
      'A WebAR app that turns printed markers into 3D contact actions: models for a website, LinkedIn, email, and phone, plus a profile marker. Marker detection and glTF rendering run in the browser with A-Frame and AR.js, and picking a model opens the matching link or action.',
    tags: ['JavaScript', 'A-Frame', 'AR.js', 'glTF', 'WebAR'],
    repo: 'https://github.com/Krishnakrish77/Krishnakrish77.github.io',
    demo: 'https://krishnakrish77.github.io/',
    note: "Bachelor's project. Needs a webcam and the printed markers.",
    year: '2020',
  },
];

export const articles = [
  {
    title: 'Running AI Models on a Raspberry Pi 5 - Part 1',
    date: 'Aug 16, 2026',
    source: 'The Voice of SK',
    category: 'Local inference',
    description:
      'What happened when I pushed an 8 GB Raspberry Pi 5 with local models, and where the hardware started to feel strained.',
    href: 'https://voiceofsk.blogspot.com/2026/08/running-ai-models-on-raspberry-pi-5.html',
  },
];

export const blogTechUrl = 'https://voiceofsk.blogspot.com/search/label/Tech';
