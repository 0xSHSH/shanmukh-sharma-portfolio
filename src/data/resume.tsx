import { Icons } from '@/components/icons';
import { HomeIcon } from 'lucide-react';

export const DATA = {
  name: 'Shanmukh Sharma',
  initials: 'SS',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  location: 'Pune, Maharashtra, India',
  locationLink: 'https://www.google.com/maps/place/Pune,+Maharashtra,+India',
  title: 'AI & Full-Stack Developer',
  secondaryTitle: 'BE Information Technology Student · GenAI · AI Automation',
  description:
    'Portfolio of Shanmukh Sharma, a Pune-based Information Technology student building practical AI applications, automation workflows and full-stack products using Python, Java, FastAPI, React and Next.js.',
  summary:
    "I'm an Information Technology student at Sinhgad Institute of Technology and Science, Pune, graduating in 2027. I build practical AI applications, automation workflows and full-stack products using Python, Java, FastAPI, React and JavaScript. I'm currently open to internships, entry-level engineering roles, freelance projects and technical collaborations in AI engineering, GenAI and full-stack development.",
  heroDescription:
    'I build practical AI applications, automation workflows and full-stack products using Python, Java, FastAPI, React and JavaScript.',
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
  projects: [
    {
      title: 'TalentGraph',
      subtitle: 'Explainable AI Candidate Intelligence Platform',
      href: 'https://redrob-talentgraph-ai.vercel.app',
      dates: '2026',
      active: true,
      badge: 'Hackathon Submission',
      description:
        'An explainable candidate-ranking platform that evaluates professional evidence using deterministic scoring, profile-consistency checks and candidate-specific reasoning. It includes a searchable dashboard and a reproducible CPU-only ranking workflow. Built for the Redrob India Runs Data & AI Challenge, Track 1.',
      technologies: [
        'Python',
        'FastAPI',
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'Recharts',
      ],
      links: [
        {
          type: 'Website',
          href: 'https://redrob-talentgraph-ai.vercel.app',
          icon: <Icons.globe className="h-4 w-4" />,
        },
        {
          type: 'Source',
          href: 'https://github.com/0xSHSH/redrob-talentgraph-ai',
          icon: <Icons.github className="h-4 w-4" />,
        },
        {
          type: 'API Docs',
          href: 'https://redrob-talentgraph-api.onrender.com/docs',
          icon: <Icons.globe className="h-4 w-4" />,
        },
      ],
      image: '/projects/talentgraph-project.png',
      video: '',
    },
    {
      title: 'FinTech Nexus',
      subtitle: 'Unified Crypto-Fiat Sandbox Platform',
      href: 'https://fin-tech-nexus.vercel.app/',
      dates: '2025 – 2026',
      active: true,
      badge: 'Sandbox Demo',
      description:
        'A full-stack sandbox dashboard for fiat balances, cryptocurrency tracking, transactions, portfolio views, KYC-style workflows and account management. No real money moves through the application.',
      technologies: [
        'React',
        'Vite',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'JWT',
        'MongoDB',
        'Recharts',
      ],
      links: [
        {
          type: 'Website',
          href: 'https://fin-tech-nexus.vercel.app/',
          icon: <Icons.globe className="h-4 w-4" />,
        },
        {
          type: 'Backend',
          href: 'https://fintech-nexus-backend.onrender.com/',
          icon: <Icons.globe className="h-4 w-4" />,
        },
        {
          type: 'Source',
          href: 'https://github.com/0xSHSH/FinTech-Nexus',
          icon: <Icons.github className="h-4 w-4" />,
        },
      ],
      image: '/projects/fintech-nexus-project.png',
      video: '',
    },
    {
      title: 'Advanced Network Threat Detection System',
      subtitle: 'Explainable Machine Learning for Network Security',
      href: 'https://github.com/0xSHSH/threat-detection-system',
      dates: '2025',
      active: true,
      badge: '',
      description:
        'A machine-learning system for network anomaly and threat detection combining classification, anomaly detection, clustering and explainability workflows.',
      technologies: [
        'Python',
        'Scikit-learn',
        'TensorFlow',
        'Pandas',
        'NumPy',
        'SHAP',
      ],
      links: [
        {
          type: 'Source',
          href: 'https://github.com/0xSHSH/threat-detection-system',
          icon: <Icons.github className="h-4 w-4" />,
        },
      ],
      image: '/projects/threat-detection-project.png',
      video: '',
    },
    {
      title: 'JavaMail',
      subtitle: 'Full-Stack Email Management Application',
      href: 'https://github.com/0xSHSH/JavaMail',
      dates: '2025',
      active: true,
      badge: '',
      description:
        'A Java-based email application with authentication, inbox management, compose, reply, forward, drafts, search, labels, trash and profile workflows.',
      technologies: [
        'Java 17',
        'Jakarta Servlets',
        'JSP',
        'JSTL',
        'JDBC',
        'MySQL',
        'Apache Tomcat',
        'Maven',
      ],
      links: [
        {
          type: 'Source',
          href: 'https://github.com/0xSHSH/JavaMail',
          icon: <Icons.github className="h-4 w-4" />,
        },
      ],
      image: '/projects/javamail-project.png',
      video: '',
    },
    {
      title: 'AlgoViz',
      subtitle: 'Interactive Sorting Algorithm Visualizer',
      href: 'https://algoviz-0xshsh.netlify.app/',
      dates: '2024 – 2025',
      active: true,
      badge: '',
      description:
        'An interactive learning tool for visualizing sorting algorithms and comparing their behaviour, efficiency and stability.',
      technologies: ['JavaScript', 'HTML', 'CSS'],
      links: [
        {
          type: 'Website',
          href: 'https://algoviz-0xshsh.netlify.app/',
          icon: <Icons.globe className="h-4 w-4" />,
        },
        {
          type: 'Source',
          href: 'https://github.com/0xSHSH/AlgoViz',
          icon: <Icons.github className="h-4 w-4" />,
        },
      ],
      image: '/projects/algoviz-project.png',
      video: '',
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
