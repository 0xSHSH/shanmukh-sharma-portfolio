import { Icons } from '@/components/icons';
import { HomeIcon } from 'lucide-react';

export const DATA = {
  name: 'Shanmukh Sharma',
  initials: 'SS',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://shanmukh-sharma-portfolio.vercel.app',
  location: 'Pune, Maharashtra, India',
  locationLink: 'https://www.google.com/maps/place/Pune,+Maharashtra,+India',
  title: 'AI & Full-Stack Developer',
  secondaryTitle: 'BE Information Technology Student · GenAI · AI Automation',
  description:
    'Portfolio of Shanmukh Sharma, a Pune-based Information Technology student building practical AI applications, automation workflows and full-stack products using Python, Java, FastAPI, React and Next.js.',
  summary:
    "I study Information Technology at Sinhgad Institute of Technology and Science in Pune and expect to graduate in 2027. During my internship at Observal, I worked on backend services, automation and AI evaluation. I like building software that lets people see how a result was reached and test it for themselves.",
  heroDescription:
    'I build tools for learning and working with AI, from a browser-based Python playground to a dashboard that explains candidate rankings.',
  availability:
    'Open to internships, entry-level roles, freelance projects and technical collaborations.',
  contactText:
    "I'm open to internships, entry-level engineering roles, freelance projects and technical collaborations in AI engineering, GenAI, automation and full-stack development. Email or LinkedIn is the best way to reach me.",
  avatarUrl: '/shanmukh-profile.png',
  logoUrl: '/shanmukh-logo.png',
  resumeUrl: '/shanmukh-sharma-resume.pdf',
  githubUsername: '0xSHSH',
  sections: {
    certifications: true,
    hackathons: false,
    blog: false,
    snippets: false,
    resume: true,
  },
  skills: [
    'Python',
    'Java',
    'JavaScript',
    'TypeScript',
    'SQL',
    'React',
    'Next.js',
    'Tailwind CSS',
    'HTML',
    'CSS',
    'FastAPI',
    'Node.js',
    'Express.js',
    'REST APIs',
    'Java Servlets',
    'JDBC',
    'MongoDB',
    'Firebase',
    'MySQL',
    'Oracle SQL',
    'OpenAI API',
    'Gemini API',
    'Claude API',
    'Prompt Engineering',
    'AI Agents',
    'RAG — Familiar',
    'LangChain — Basic',
    'Git',
    'GitHub',
    'Postman',
    'Figma',
    'Vercel',
    'Render',
  ],
  skillGroups: [
    {
      title: 'Programming',
      items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL'],
    },
    {
      title: 'Frontend',
      items: ['React', 'Next.js', 'Tailwind CSS', 'HTML', 'CSS'],
    },
    {
      title: 'Backend',
      items: [
        'FastAPI',
        'Node.js',
        'Express.js',
        'REST APIs',
        'Java Servlets',
        'JDBC',
      ],
    },
    {
      title: 'Databases',
      items: ['MongoDB', 'Firebase', 'MySQL', 'Oracle SQL'],
    },
    {
      title: 'AI and GenAI',
      items: [
        'OpenAI API',
        'Gemini API',
        'Claude API',
        'Prompt Engineering',
        'AI Agents',
        'RAG — Familiar',
        'LangChain — Basic',
      ],
    },
    {
      title: 'Tools',
      items: ['Git', 'GitHub', 'Postman', 'Figma', 'Vercel', 'Render'],
    },
  ],
  navbar: [{ href: '/', icon: HomeIcon, label: 'Home' }],
  contact: {
    email: 'work.mrshanmukh@gmail.com',
    tel: '',
    social: {
      GitHub: {
        name: 'GitHub',
        url: 'https://github.com/0xSHSH',
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/shanmukh-sharma-8220b0391/',
        icon: Icons.linkedin,
        navbar: true,
      },
      Devpost: {
        name: 'Devpost',
        url: 'https://devpost.com/shanmukhsharma012',
        icon: Icons.devpost,
        navbar: true,
      },
      GoogleDev: {
        name: 'Google Developer Profile',
        url: 'https://g.dev/0xshsh',
        icon: Icons.googledev,
        navbar: false,
      },
      X: {
        name: 'X',
        url: 'https://x.com/ShanmukhSharma7',
        icon: Icons.x,
        navbar: true,
      },
      email: {
        name: 'Send Email',
        url: 'mailto:work.mrshanmukh@gmail.com',
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  work: [
    {
      company: 'Observal',
      href: 'https://observal.io',
      badges: ['Internship', 'Remote'],
      location: 'Remote',
      title: 'AI Engineering Intern',
      logoUrl: '/observal-logo.png',
      start: '21 March 2026',
      end: '20 June 2026',
      description:
        'Developed and enhanced features, automation workflows and internal tools supporting AI engineering initiatives.\nSupported backend services, database-related workflows and RESTful API implementation.\nAssisted with AI experiments, evaluation workflows, testing and technical documentation.\nSupported automation scripts, engineering operations and developer outreach.\nCollaborated remotely with engineering and cross-functional team members.',
    },
  ],
  education: [
    {
      school: 'Sinhgad Institute of Technology and Science',
      href: 'https://sinhgad.edu/',
      degree:
        'Bachelor of Engineering in Information Technology · Savitribai Phule Pune University',
      logoUrl: '/sits-logo.png',
      period: 'Expected 2027',
      location: 'Pune, Maharashtra, India',
    },
  ],
  hackathons: [],
  certifications: [
    {
      name: 'Career Edge — Young Professional',
      issuer: 'TCS iON',
      date: 'March 2026',
      image: '/certificates/tcs-ion-career-edge.png',
      url: '',
    },
    {
      name: 'AI Development with Claude',
      issuer: 'Anthropic Academy',
      date: '',
      image: '/certificates/claude-code-101.png',
      url: '',
    },
  ],
  extracurricular: [
    {
      title: 'Hackathons & Technical Challenges',
      description:
        'Built and submitted projects for AI, data, developer-tooling and full-stack development challenges.',
      href: 'https://devpost.com/shanmukhsharma012',
      button: 'View Devpost',
      icon: 'devpost',
    },
    {
      title: 'Coding Practice',
      description:
        'Practising data structures, algorithms and problem solving through LeetCode.',
      href: 'https://leetcode.com/u/Shanmukh-Sharma',
      button: 'View LeetCode',
      icon: 'leetcode',
    },
    {
      title: 'Open-Source & Project Building',
      description:
        'Building and documenting practical AI, automation, cybersecurity and full-stack projects on GitHub.',
      href: 'https://github.com/0xSHSH',
      button: 'View GitHub',
      icon: 'github',
    },
    {
      title: 'Google Developer Profile',
      description:
        'Developer profile for my Google developer learning, badges and participation in Google developer programs.',
      href: 'https://g.dev/0xshsh',
      button: 'View Google Developer Profile',
      icon: 'google',
    },
  ],
} as const;
