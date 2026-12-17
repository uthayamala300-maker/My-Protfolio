import {
  certificationAssets,
  competitionImagesByFolder,
  projectImagesByFolder,
} from './assets'

export const HERO_PROFILE = {
  name: 'SELVARTNAM SHAKEEBAN',
  role: 'Cybersecurity Enthusiast | Full-Stack Developer | Aspiring DevSecOps & Cloud Security Engineer',
  bio: 'BICT (Hons) undergraduate at the University of Vavuniya (2025–2029), building practical security tools, AI-powered apps, and IoT systems while competing in CTFs and hackathons.',
  location: 'Trincomalee, Eastern Province, Sri Lanka',
  email: 'shakeebanmyna@gmail.com',
  github: 'https://github.com/uthayamala300-maker',
  linkedin: 'https://linkedin.com/in/selvartnam-shakeeban-643935369',
}

export const ABOUT_PROFILE = {
  summary:
    'BICT (Hons) undergraduate at the University of Vavuniya with a strong interest in technology and continuous learning. Building practical skills across security tooling, full-stack systems, cloud foundations, and AI through hackathons, CTF competitions, and hands-on engineering builds.',
  interests: ['Software Development', 'Cybersecurity', 'Cloud Computing', 'AI'],
  careerObjective: 'DevSecOps / Cloud Security Engineering',
  languages: [
    { name: 'Tamil', proficiency: 'Native' },
    { name: 'English', proficiency: 'Professional Working Proficiency' },
  ],
}

export const EDUCATION_LIST = [
  {
    id: 'uov-bict',
    institution: 'University of Vavuniya',
    program: 'BICT (Hons), Technological Studies',
    period: 'Apr 2025 – 2029',
    highlights: 'Relevant areas: Java, Data Structures and Algorithms (DSA)',
    accent: 'cyan',
  },
  {
    id: 'vipulananda-college',
    institution: 'T/Vipulananda College',
    program: 'Engineering Technology',
    period: null,
    highlights: null,
    accent: 'magenta',
  },
]

export const SKILL_GROUPS = [
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    accent: 'cyan',
    items: [
      'Ethical Hacking',
      'Penetration Testing',
      'Web Application Security',
      'Network Security',
      'Threat Detection',
      'Digital Forensics',
      'Security Testing',
      'Cryptography',
      'CTF',
    ],
  },
  {
    id: 'security-tools',
    title: 'Security Tools',
    accent: 'magenta',
    items: [
      'Wireshark',
      'Burp Suite',
      'Metasploit',
      'Kali Linux',
      'Binwalk',
      'ExifTool',
      'OutGuess',
    ],
  },
  {
    id: 'programming-web',
    title: 'Programming & Web',
    accent: 'crimson',
    items: [
      'Python',
      'Java',
      'C++',
      'C',
      'React.js',
      'Node.js',
      'Express.js',
      'FastAPI',
      'HTML/CSS',
      'REST APIs',
    ],
  },
  {
    id: 'data-ai-platforms',
    title: 'Data, AI & Platforms',
    accent: 'cyan',
    items: [
      'SQLite',
      'Google Gemini API',
      'Ollama (Qwen 2.5B)',
      'Linux',
      'Git',
      'GitHub',
      'Raspberry Pi Pico W',
    ],
  },
  {
    id: 'soft-skills',
    title: 'Soft Skills',
    accent: 'magenta',
    items: [
      'Team Leadership',
      'Workshop Facilitation & Public Speaking',
      'Communication (Tamil & English)',
      'Problem-Solving Under Time Pressure',
      'Teamwork & Collaboration',
      'Continuous Learning',
    ],
  },
]

export const HERO_SKILLS = [
  {
    name: 'Python',
    category: 'Code',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
    accent: '#3776AB',
    ring: 'orbit-inner',
  },
  {
    name: 'Java',
    category: 'Code',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
    accent: '#ED8B00',
    ring: 'orbit-outer',
  },
  {
    name: 'C++',
    category: 'Code',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg',
    accent: '#00599C',
    ring: 'orbit-inner',
  },
  {
    name: 'React.js',
    category: 'Web',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
    accent: '#00F0FF',
    ring: 'orbit-outer',
  },
  {
    name: 'Node.js',
    category: 'Web',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
    accent: '#5FA04E',
    ring: 'orbit-inner',
  },
  {
    name: 'Express.js',
    category: 'Web',
    icon: 'https://cdn.simpleicons.org/express/FFFFFF',
    accent: '#FFFFFF',
    ring: 'orbit-outer',
  },
  {
    name: 'FastAPI',
    category: 'Web',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg',
    accent: '#009688',
    ring: 'orbit-inner',
  },
  {
    name: 'Wireshark',
    category: 'Security',
    icon: 'https://cdn.simpleicons.org/wireshark/00F0FF',
    accent: '#1679A7',
    ring: 'orbit-outer',
  },
  {
    name: 'Burp Suite',
    category: 'Security',
    icon: 'https://cdn.simpleicons.org/burpsuite/FF6633',
    accent: '#FF6633',
    ring: 'orbit-inner',
  },
  {
    name: 'Kali Linux',
    category: 'Security',
    icon: 'https://cdn.simpleicons.org/kalilinux/557C94',
    accent: '#00F0FF',
    ring: 'orbit-outer',
  },
  {
    name: 'Metasploit',
    category: 'Security',
    icon: 'https://cdn.simpleicons.org/metasploit/2596CD',
    accent: '#2596CD',
    ring: 'orbit-inner',
  },
  {
    name: 'Linux',
    category: 'Platform',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg',
    accent: '#FCC624',
    ring: 'orbit-outer',
  },
  {
    name: 'Git',
    category: 'DevOps',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
    accent: '#F05032',
    ring: 'orbit-inner',
  },
  {
    name: 'GitHub',
    category: 'DevOps',
    icon: 'https://cdn.simpleicons.org/github/FFFFFF',
    accent: '#FFFFFF',
    ring: 'orbit-outer',
  },
  {
    name: 'SQLite',
    category: 'Data',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg',
    accent: '#0F80CC',
    ring: 'orbit-inner',
  },
  {
    name: 'Raspberry Pi',
    category: 'IoT',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/raspberrypi/raspberrypi-original.svg',
    accent: '#C51A4A',
    ring: 'orbit-outer',
  },
]

const RAW_PROJECTS = [
  {
    id: 'network_traffic_triage',
    title: 'Network Traffic Triage Tool',
    tech: ['React.js', 'Node.js', 'Express.js', 'Wireshark'],
    problem:
      'Manual inspection of Wireshark packet exports is slow, while cloud-based analyzers raise privacy concerns and opaque risk scores.',
    contribution:
      'Engineered the full-stack local triage app with 7 explainable detection rules, plain-English reports, and transparent scoring validated via a 100-ping router sweep.',
    summary:
      'Analyzes Wireshark CSV exports locally using 7 explainable detection rules with plain-English reports and transparent scoring.',
    details:
      'Processes all packet data locally without cloud dependencies. Validated against a 100-ping sweep on a home router to verify deterministic rule accuracy and clear investigation guidance.',
    github: 'https://github.com/uthayamala300-maker/network-traffic-triage-tool',
    demo: null,
    accent: 'cyan',
  },
  {
    id: 'tamil_voice_ai_pos',
    title: 'Tamil Voice-First AI POS System',
    tech: ['React.js', 'FastAPI', 'SQLite', 'Gemini API', 'Ollama (Qwen 2.5B)'],
    problem:
      'Small shop owners face friction with English-heavy POS interfaces when recording daily sales, inventory, billing, and expenses quickly.',
    contribution:
      'Co-built the Tamil voice-driven POS with Team Kryptonians_404, migrating mid-hackathon to local Ollama (Qwen 2.5B) to cut latency and enforcing backend-only SQLite writes.',
    summary:
      'Voice-driven Tamil POS for small shops; switched mid-hackathon to a local Qwen 2.5B model for low latency with strict backend-only DB writes.',
    details:
      'Built by Team Kryptonians_404 (2nd Runner-Up at AccroNex Hackathon). Keeps all SQLite writes strictly inside FastAPI endpoints with zero direct LLM database access.',
    github: 'https://github.com/thanushayan345/voice-assistant-Pos-system',
    demo: null,
    accent: 'magenta',
  },
  {
    id: 'hospital_token_system',
    title: 'Hospital Counter Token Management System',
    tech: ['Java', 'OOP', 'Git'],
    problem:
      'Hospital service counters experience queuing bottlenecks and manual routing errors across multiple medical departments.',
    contribution:
      'Implemented the modular Java token automation system using strict OOP encapsulation, low coupling, and Java Collections (HashMap, Queue) under Git version control.',
    summary:
      'Modular patient queuing and token automation system built with Java Collections (HashMap, Queue).',
    details:
      'Designed around strict encapsulation and low coupling to automate token issuance, department routing, and counter service flow.',
    github: 'https://github.com/uthayamala300-maker/hospital-token-system',
    demo: null,
    accent: 'crimson',
  },
  {
    id: 'digital_oil_lamp_iot',
    title: 'Digital Oil Lamp IoT System',
    tech: ['Raspberry Pi Pico W', 'REST API', 'Web'],
    problem:
      'Traditional ceremonial oil lamps lack remote, synchronized web actuation for modern stage and inauguration events.',
    contribution:
      'Programmed the Raspberry Pi Pico W Wi-Fi REST API server connecting a mobile web UI to physical bulbs with sub-second actuation, presented live at the Incubation Centre opening.',
    summary:
      'Wi-Fi REST API server linking a mobile web UI to physical bulbs in real time; demonstrated live at the Incubation Centre Opening Ceremony.',
    details:
      'Demonstrated live before representatives from the Ministry of Industries and Ministry of Science and Technology with sub-second mobile actuation.',
    github: null,
    demo: null,
    accent: 'cyan',
  },
  {
    id: 'govtrack_blockchain',
    title: 'GovTrack',
    tech: ['Blockchain'],
    problem:
      'Limited public visibility into tax allocation and welfare disbursement reduces accountability in poverty-reduction programs.',
    contribution:
      'Co-architected and built the blockchain-based tax transparency and poverty-reduction platform with Team University of Vavuniya in 24 hours, winning 1st Place at PovertyHack 2025.',
    summary:
      'Tax transparency and poverty-reduction platform built in 24 hours at PovertyHack 2025.',
    details:
      'First Place winning architecture at the SLAAS 24-hour inter-university hackathon hosted at The Open University of Sri Lanka.',
    github: null,
    demo: null,
    accent: 'magenta',
  },
]

export const PROJECTS = RAW_PROJECTS.map((project) => {
  const images = projectImagesByFolder[project.id] || []
  return {
    ...project,
    cover: images[0]?.url || '',
    images,
  }
})

const RAW_ACHIEVEMENTS = [
  {
    id: 'hydra_ctf_2026',
    title: 'Cyber Tron Hydra CTF 2026 — 1st Place (1,459 pts)',
    badge: '1ST PLACE // 1,459 PTS',
    summary:
      'Team Leader; led a 4-member team to victory across web exploitation, forensics, crypto, reversing, networking, and OSINT.',
    meta: 'University of Vavuniya • Comeback victory after scoreboard freeze',
    accent: 'cyan',
  },
  {
    id: 'povertyhack_2025',
    title: 'PovertyHack 2025 — 1st Place',
    badge: '1ST PLACE // 24H HACKATHON',
    summary:
      'Inter-university 24-hour hackathon organized by SLAAS at the Open University of Sri Lanka (Team University of Vavuniya).',
    meta: 'SLAAS & Open University of Sri Lanka • GovTrack Blockchain',
    accent: 'magenta',
  },
  {
    id: 'accronex_hackathon',
    title: 'AccroNex Hackathon — 2nd Runner-Up',
    badge: '2ND RUNNER-UP',
    summary: 'Team Kryptonians_404; built the Tamil Voice-First AI POS System.',
    meta: 'React.js + FastAPI + Ollama Qwen 2.5B',
    accent: 'crimson',
  },
  {
    id: 'codefeast_2025_finals',
    title: 'CodeFeast 2025 CTF — Physical Finals',
    badge: 'NATIONAL FINALIST',
    summary:
      'Team DOT; represented University of Vavuniya at the physical finals at SLIIT, Malabe.',
    meta: 'SLIIT Malabe • Qualified among top teams',
    accent: 'cyan',
  },
  {
    id: 'mozilla_workshop_2026',
    title: 'Cybersecurity Workshop Facilitator (2026)',
    badge: 'SPEAKER & MENTOR',
    summary:
      'Mozilla Campus Club, University of Vavuniya; delivered hands-on cybersecurity, Linux, and networking labs for the 2026 undergraduate intake.',
    meta: '8 Security Domains • Linux & Networking Labs',
    accent: 'magenta',
  },
  {
    id: 'tryhackme_silver_league',
    title: 'TryHackMe Weekly League — 1st Place (Silver League)',
    badge: '#1 SILVER LEAGUE',
    summary: 'Ranked #1 in the Silver League during the first week on the platform.',
    meta: 'TryHackMe • Offensive & Defensive Labs',
    accent: 'crimson',
  },
]

export const ACHIEVEMENTS = RAW_ACHIEVEMENTS.map((item) => {
  const images = competitionImagesByFolder[item.id] || []
  return {
    ...item,
    cover: images[0]?.url || '',
    images,
  }
})

const CERTIFICATION_METADATA = {
  '1773762162221.jpg': {
    title: 'VanniXtreme 2.0 & InnovateX Hackathon',
    issuer: 'IEEE Student Branch — University of Vavuniya',
    date: 'Nov 2025',
  },
  '1784393462636.jpg': {
    title: 'PovertyHack 2025 — Inter-University Hackathon',
    issuer: 'SLAAS & Open University of Sri Lanka',
    date: 'Oct 2025',
  },
  '1786012657900.jpg': {
    title: 'Hydra CTF 2026 — 6-Hour Cyber Battle (Cyber Tron)',
    issuer: 'Leo Club & Mozilla Campus Club UoV',
    date: 'May 2026',
  },
  'Screenshot 2026-12-08 212454.png': {
    title: 'Downtime — Alert Triage, Forensics & IR',
    issuer: 'TryHackMe',
    date: 'Oct 2026',
  },
  'Screenshot 2026-12-08 212518.png': {
    title: 'ANIMUS 1.0 CTF — First Round Finalist',
    issuer: 'CSSC, University of Ruhuna',
    date: 'Jun 2026',
  },
  'Screenshot 2026-12-08 212547.png': {
    title: 'Cyber Apocalypse CTF 2026 (975th / 6,744)',
    issuer: 'Hack The Box',
    date: 'Jul 2026',
  },
  'Screenshot 2026-12-08 212608.png': {
    title: 'AlgoAce 2.0 — Competitive Programming',
    issuer: 'IEEE CS SBC, Univ. of Sri Jayewardenepura',
    date: 'Jul 2026',
  },
  'Screenshot 2026-12-08 212631.png': {
    title: 'AWS Student Builder Group — Inaugural Launch',
    issuer: 'AWS Student Builder Group UoV',
    date: 'May 2026',
  },
  'Screenshot 2026-12-08 212652.png': {
    title: 'Hacker Holidays — Byte Lotus',
    issuer: 'TryHackMe',
    date: 'Aug 2026',
  },
  'Screenshot 2026-12-08 212718.png': {
    title: "J'pura Expedition 3.0",
    issuer: 'IEEE Student Branch, USJ',
    date: 'Jun 2026',
  },
  'Screenshot 2026-12-08 212809.png': {
    title: 'MoraXtreme 10.0 — Algorithmic Coding',
    issuer: 'IEEE Student Branch, Univ. of Moratuwa',
    date: 'Oct 2025',
  },
  'Screenshot 2026-12-08 212825.png': {
    title: 'eLibraryUSA Online Training',
    issuer: 'U.S. Department of State • American Spaces',
    date: 'May 2026',
  },
}

export const CERTIFICATIONS = certificationAssets.map((asset, index) => {
  const meta = CERTIFICATION_METADATA[asset.fileName] || {
    title: asset.fileName.replace(/\.[^.]+$/, ''),
    issuer: 'Verified Credential',
    date: '2025–2026',
  }
  return {
    id: `cert-${index + 1}`,
    ...asset,
    ...meta,
  }
})
