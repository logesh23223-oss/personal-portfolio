export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface CertificationItem {
  provider: string;
  title: string;
  detail: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'intro', label: 'Intro', href: '#intro' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'resume', label: 'Resume', href: '#resume' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PROFILE = {
  name: 'Logesh Waran',
  headline: 'Undergraduate | Computer Science & Technology Enthusiast (AI & ML)',
  bio: 'A motivated computer science student at REVA University exploring modern technologies and developing innovative software solutions across programming, application development, artificial intelligence, and database systems. Focused on building strong technical foundations, applying theoretical knowledge to practical projects, and gaining industry-relevant experience.',
  email: 'logesh23223@gmail.com',
  githubUrl: 'https://github.com/logesh23223-oss',
  linkedinUrl: 'https://www.linkedin.com/in/logesh-waran-76676739a',
  resumeUrl: '/resume.pdf',
  resumeFilename: 'Logesh_Waran_Resume.pdf',
  heroImage: '/src/assets/images/hero_developer_workspace_1796403699938.jpg',
};

export const EDUCATION = {
  degree:
    'Undergraduate Degree — Computer Science and Engineering (Artificial Intelligence & Machine Learning)',
  institution: 'REVA University',
  status: 'Currently Pursuing',
  graduationYear: '2029',
  srn: 'R25EA117',
  certifications: [
    {
      provider: 'IBM',
      title: 'IBM Online Learning Certifications',
      detail: 'Foundational coursework across software engineering and modern AI concepts.',
    },
    {
      provider: 'NPTEL',
      title: 'NPTEL Coursework',
      detail: 'Achieved a 94% assignment score through structured academic problem solving.',
    },
    {
      provider: 'Udemy',
      title: 'Udemy Technical Courses',
      detail: 'Hands-on developer training covering full-stack and backend workflows.',
    },
  ] as CertificationItem[],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    skills: ['C', 'Python', 'JavaScript', 'SQL'],
  },
  {
    id: 'web-app',
    title: 'Web & Application Development',
    skills: ['HTML5', 'CSS3', 'React.js', 'Flutter', 'Vite'],
  },
  {
    id: 'backend',
    title: 'Backend Technologies',
    skills: ['Python', 'FastAPI', 'REST API Development', 'WebSockets'],
  },
  {
    id: 'databases',
    title: 'Database Technologies',
    skills: ['PostgreSQL', 'MySQL', 'Supabase'],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel'],
  },
];

export const FEATURED_PROJECT = {
  title: 'Campus Connect',
  category: 'Campus Technology / Startup Pitch',
  description:
    'A student-focused digital platform designed to improve campus interaction through a centralized space for communication, networking, and collaborative activities.',
  role: 'Contributed significantly to backend development and initial system setup, establishing the technical foundation of the application.',
  highlights: [
    'Student-to-Student Communication',
    'Anonymous Interaction',
    'Location-Based Discovery',
    'Interest-Driven Connections',
    'University Club Communities',
    'Campus Activity Feed',
    'Interactive Engagement',
  ],
  techStack: ['Flutter', 'Python', 'FastAPI', 'PostgreSQL', 'WebSockets', 'GitHub'],
  githubUrl: 'https://github.com/logesh23223-oss',
  image: '/src/assets/images/campus_connect_preview_1796403701369.jpg',
};

export const HACKATHON_HIGHLIGHT = {
  title: 'Smart India Hackathon 2026',
  category: 'National Hackathon · Multimodal AI',
  description:
    'Participated in developing an offline-capable prototype focused on secure, locally deployed multimodal AI for confidential industrial environments.',
};

export const RESUME_SUMMARY = {
  careerObjective:
    'To establish a career in the technology industry by developing strong programming expertise, exploring emerging innovations, and creating efficient software solutions',
  educationLine:
    'B.Tech CSE (AI & ML), REVA University — Expected Graduation: 2029 (SRN: R25EA117)',
  keySkillsLine:
    'Python, C, JavaScript, SQL · FastAPI, React.js, Flutter, WebSockets · PostgreSQL, MySQL, Supabase · Git, Postman, Vercel',
  achievementsLines: [
    'Backend architecture & initial system setup for Campus Connect',
    'Smart India Hackathon 2026 — Offline multimodal AI prototype for confidential industrial environments',
    'NPTEL Coursework (94% assignment score), IBM Online Learning Certifications & Udemy Technical Courses',
  ],
};
