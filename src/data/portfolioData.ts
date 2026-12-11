export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  timeline: string;
  highlightLabel: string;
  highlightValue: string;
  summary: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  items: string[];
}

export type ProjectCategory = 'AI & Analytics' | 'Web & Python' | 'Automation';

export interface ProjectItem {
  id: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  tags: string[];
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
}

export interface AchievementItem {
  id: string;
  metric: string;
  title: string;
  detail: string;
}

export const PROFILE = {
  name: 'Dakshayini S',
  tagline: 'B.Tech Student | Software Development | Artificial Intelligence & Machine Learning',
  bio: 'Motivated B.Tech student specializing in Artificial Intelligence and Machine Learning at REVA University, with a strong academic record and an interest in software development, artificial intelligence, and machine learning. Familiar with Python, C, and web development technologies. Experienced in developing academic and personal projects involving web applications, automation, and technology-based solutions. Interested in applying programming and problem-solving skills to real-world challenges.',
  university: 'REVA University',
  location: 'Karnataka, India',
  email: 'dakshayinis262@gmail.com',
  phone: '+91 6360445866',
  githubUrl: 'https://github.com/dakshayinis262',
  githubDisplay: 'github.com/dakshayinis262',
  linkedinUrl: 'https://www.linkedin.com/in/dakshayini-s-495a82415',
  linkedinDisplay: 'www.linkedin.com/in/dakshayini-s-495a82415',
  heroImage: '/src/assets/images/hero_ai_workspace_1796305860163.jpg',
};

export const HERO_METRICS = [
  { value: '9.6 / 10', label: 'B.Tech First-Year CGPA' },
  { value: '96%', label: 'Class XII (PUC) Score' },
  { value: '6', label: 'Completed Projects' },
  { value: 'NCC', label: 'Active Cadet Participation' },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech-aiml',
    degree: 'Bachelor of Technology (B.Tech) - Artificial Intelligence and Machine Learning',
    institution: 'REVA University',
    timeline: 'Expected Graduation: 2029',
    highlightLabel: 'First-Year CGPA',
    highlightValue: '9.6 / 10',
    summary:
      'Building strong foundations in algorithms, Python, C programming, web engineering, and applied machine learning systems.',
  },
  {
    id: 'class-xii-puc',
    degree: 'Class XII - Pre-University Course (PUC)',
    institution: 'Pre-University Education, Karnataka',
    timeline: 'Completed',
    highlightLabel: 'Score',
    highlightValue: '96%',
    summary:
      'Graduated with distinction across mathematics and science coursework, establishing analytical rigor for engineering studies.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    category: 'Programming Languages',
    items: ['C', 'Python'],
  },
  {
    id: 'web',
    category: 'Web Technologies',
    items: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'frameworks',
    category: 'Frameworks',
    items: ['Flask'],
  },
  {
    id: 'tools',
    category: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'Visual Studio Code'],
  },
  {
    id: 'concepts',
    category: 'Core Concepts',
    items: ['Problem Solving', 'Object-Oriented Programming', 'Web Development'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'library-hub',
    title: 'Library Hub – BOOKVERSE Smart Campus Library Platform',
    shortTitle: 'Library Hub',
    category: 'Web & Python',
    tags: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
    image: '/src/assets/images/project_library_hub.jpg',
    imageAlt: 'BOOKVERSE campus library platform homepage',
    summary:
      'Built a responsive campus library platform for book discovery, personalized recommendations, reading progress, community interaction, and library catalog administration.',
    highlights: [
      'Implemented search and filtering, AI-style matchmaker recommendations, syllabus matching, career-based suggestions, reading journeys, challenges, and a personal reading shelf.',
      'Added responsive themes, browser-based profile and catalog management with LocalStorage, and a demo administrator dashboard for library records and analytics.',
    ],
    githubUrl: 'https://github.com/dakshayinis262/library_hub',
    liveUrl: 'https://libraryhub-six-beta.vercel.app/',
  },
  {
    id: 'skilltrack',
    title: 'SkillTrack – AI-Assisted Skilling and Employment Outcomes Platform',
    shortTitle: 'SkillTrack',
    category: 'AI & Analytics',
    tags: ['AI-Assisted Analytics', 'Employment Tracking', 'Platform Development'],
    image: '/src/assets/images/project_skilltrack_1796305857983.jpg',
    imageAlt: 'Isometric visualization of career pathway nodes and skill analytics bars',
    summary:
      'Proposed an AI-assisted platform to track trainee progress, skill gaps, employment outcomes, and long-term career development.',
    highlights: [
      'Proposed an AI-assisted platform to track trainee progress, skill gaps, employment outcomes, and long-term career development.',
      'Designed a concept connecting training records with livelihood outcomes, incorporating consent-based trainee follow-ups and analytics to measure skilling impact.',
    ],
  },
  {
    id: 'reva-swap',
    title: 'REVA SWAP – Intra-Campus Resource Sharing Platform',
    shortTitle: 'REVA SWAP',
    category: 'Web & Python',
    tags: ['Web Platform', 'Resource Sharing', 'Sustainability'],
    image: '/src/assets/images/project_reva_swap_1796305859345.jpg',
    imageAlt: 'Minimalist studio composition of academic textbooks, laptop, and exchange icon',
    summary:
      'Designed an intra-campus platform concept enabling students to list, discover, lend, and swap textbooks, gadgets, and sports equipment.',
    highlights: [
      'Enabled students to list, discover, lend, and swap textbooks, gadgets, and sports equipment within the campus community.',
      'Focused on reducing student expenses, promoting sustainable reuse, and encouraging peer-to-peer campus collaboration.',
    ],
  },
  {
    id: 'number-ninja-ultimate',
    title: 'Number Ninja Ultimate – Python & Flask Web Application',
    shortTitle: 'Number Ninja Ultimate',
    category: 'Web & Python',
    tags: ['Python', 'Flask', 'HTML', 'CSS'],
    image: '/src/assets/images/project_number_ninja_1796305859143.jpg',
    imageAlt: 'Dark architectural render of geometric polyhedra and grid tiles',
    summary:
      'Developed a web-based mathematics and number game featuring interactive quiz challenges, treasure-hunt riddles, Math Duel, and Challenge Arena.',
    highlights: [
      'Built interactive game modes including quiz challenges, treasure-hunt riddles, Math Duel, and Challenge Arena.',
      'Implemented score tracking and leaderboard functionality with Python and Flask to sharpen mental arithmetic and problem-solving skills.',
    ],
  },
  {
    id: 'budget-tracker',
    title: 'Budget Tracker',
    shortTitle: 'Budget Tracker',
    category: 'Web & Python',
    tags: ['Python', 'Application Development'],
    image: '/src/assets/images/project_budget_tracker_1796305858683.jpg',
    imageAlt: 'Minimalist isometric financial ledger cards and rising glass columns',
    summary:
      'Developed an application focused on recording and organizing budget and expense information to help users monitor their spending habits effectively.',
    highlights: [
      'Structured clean expense recording and category organization workflows in Python.',
      'Designed practical budget summaries so users can track recurring outflows and monitor daily spending habits.',
    ],
  },
  {
    id: 'automated-toll-gate',
    title: 'Automated Toll Gate System',
    shortTitle: 'Automated Toll Gate System',
    category: 'Automation',
    tags: ['Automation', 'Technology'],
    image: '/src/assets/images/project_toll_gate_1796305860190.jpg',
    imageAlt: 'Technical isometric rendering of an automated highway toll barrier with optical sensor',
    summary:
      'Worked on an automation-focused project aimed at streamlining toll-gate operations and improving operational efficiency through technology-based approaches.',
    highlights: [
      'Explored automated gate control workflows to reduce manual bottlenecks and queue delays at toll checkpoints.',
      'Applied technology-driven automation principles to improve throughput, accuracy, and operational reliability.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ibm',
    title: 'IBM Certificates',
    issuer: 'IBM',
    focus: 'Foundational skills in artificial intelligence, software practices, and applied computing.',
  },
  {
    id: 'wadhwani',
    title: 'Wadhwani Foundation Certificates',
    issuer: 'Wadhwani Foundation',
    focus: 'Employability, structured problem solving, and career readiness.',
  },
  {
    id: 'udemy',
    title: 'Udemy Certificates',
    issuer: 'Udemy',
    focus: 'Hands-on programming, Python application development, and web technologies.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'cgpa',
    metric: '9.6 CGPA',
    title: 'Secured 9.6 CGPA in B.Tech First Year',
    detail: 'REVA University — Artificial Intelligence and Machine Learning',
  },
  {
    id: 'puc',
    metric: '96%',
    title: 'Scored 96% in Class XII (PUC)',
    detail: 'Pre-University academic distinction in Karnataka',
  },
  {
    id: 'ncc',
    metric: 'NCC Cadet',
    title: 'NCC Cadet – Active participation in National Cadet Corps activities',
    detail: 'Leadership, discipline, and community service engagement',
  },
  {
    id: 'projects-count',
    metric: '6 Projects',
    title: 'Completed 6 academic and personal projects',
    detail: 'Spanning AI analytics concepts, Flask web apps, Python utilities, campus platforms, and automation',
  },
];
