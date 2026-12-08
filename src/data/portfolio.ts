export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  items: {
    name: string;
    iconKey: 'c' | 'python' | 'html' | 'css' | 'javascript' | 'react' | 'supabase' | 'git' | 'github' | 'vscode';
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  filterGroup: 'AI & Accessibility' | 'Web Development' | 'E-Commerce';
  description: string;
  highlights?: string[];
  technologies: string[];
  technologyNote?: string;
  image: string;
  liveUrl: string | null;
  repoUrl: string | null;
  featured?: boolean;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  location: string;
  status: string;
  details: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  organization: string;
  completionDate: string;
  image: string | null;
  pdfUrl?: string | null;
  credentialUrl: string | null;
  isPlaceholder?: boolean;
}

export interface LearningInterest {
  id: string;
  index: string;
  title: string;
  description: string;
}

export const PORTFOLIO_DATA = {
  brand: {
    logoText: 'KRUPA KG',
    name: 'Krupa K G',
    title: 'Engineering Student | Aspiring Technology Professional',
    tagline: 'Learning continuously. Building creatively. Growing consistently.',
    footerTagline: 'Learning. Building. Growing.',
    copyright: '© 2026 Krupa K G. All Rights Reserved.',
  },
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    introLabel: 'Hello, welcome to my portfolio',
    heading: "Hi, I'm Krupa K G.",
    subheading: 'Engineering Student · Technology Enthusiast · Creative Problem Solver',
    description:
      'I love transforming ideas into meaningful digital experiences. Exploring technology, building projects and learning something new every day.',
    availabilityLabel: 'Currently Learning & Building',
    // 3D futuristic developer workspace illustration
    portraitImage: '/src/assets/images/hero_tech_workspace_1796140606044.jpg',
    portraitAlt: '3D futuristic developer workspace illustration featuring a floating laptop with code and technology icons',
  },
  socials: {
    linkedin: 'https://www.linkedin.com/in/krupa-kg/',
    github: 'https://github.com/krupakg0-stack',
    // Contact email address
    email: 'krupakg0@gmail.com',
  },
  about: {
    heading: 'More About Me',
    introParagraph:
      "Hi, I'm Krupa K G, an engineering student at REVA University, Bengaluru. I'm passionate about technology, programming and building meaningful digital solutions. I enjoy exploring new technologies, developing practical projects and continuously improving my technical skills.",
    paragraphs: [
      "I'm currently pursuing my B.Tech at REVA University, Bengaluru. My journey in engineering has helped me explore programming, web development and problem-solving.",
      'I enjoy working on practical projects where I can apply what I learn and turn ideas into functional applications.',
      "I'm always interested in discovering new technologies, improving my skills and challenging myself with new projects.",
    ],
    cards: [
      {
        id: 'education',
        title: 'Education',
        description: 'B.Tech, REVA University, Bengaluru.',
      },
      {
        id: 'interests',
        title: 'Interests',
        description: 'Programming, Web Development, Artificial Intelligence and Technology.',
      },
      {
        id: 'goal',
        title: 'Personal Goal',
        description: 'Continuously learning, building useful solutions and growing as a technology professional.',
      },
    ],
  },
  skills: [
    {
      id: 'languages',
      title: 'Programming Languages',
      summary: 'Core languages used for foundational logic, algorithms, and scripting.',
      items: [
        { name: 'C', iconKey: 'c' },
        { name: 'Python', iconKey: 'python' },
      ],
    },
    {
      id: 'web',
      title: 'Web Technologies',
      summary: 'Frontend tools for structuring, styling, and building interactive web interfaces.',
      items: [
        { name: 'HTML', iconKey: 'html' },
        { name: 'CSS', iconKey: 'css' },
        { name: 'JavaScript', iconKey: 'javascript' },
        { name: 'React.js', iconKey: 'react' },
      ],
    },
    {
      id: 'backend',
      title: 'Database & Backend',
      summary: 'Managed backend services for data storage, queries, and application workflows.',
      items: [{ name: 'Supabase', iconKey: 'supabase' }],
    },
    {
      id: 'tools',
      title: 'Tools & Platforms',
      summary: 'Version control, repository collaboration, and development environment tools.',
      items: [
        { name: 'Git', iconKey: 'git' },
        { name: 'GitHub', iconKey: 'github' },
        { name: 'VS Code', iconKey: 'vscode' },
      ],
    },
  ] satisfies SkillCategory[],
  projects: [
    {
      id: 'signbridge',
      title: 'SignBridge',
      category: 'AI / Accessibility / Communication',
      filterGroup: 'AI & Accessibility',
      description:
        'An accessibility-focused assistive picture communication platform helping deaf and hard-of-hearing individuals communicate smoothly with hearing people across healthcare, education, and transportation using clear pictograms and multilingual sentences.',
      highlights: [
        'Picture-based communication',
        'Multiple communication sectors',
        'Visual questions and responses',
        'Inclusive user experience',
      ],
      // Add the exact technologies used in the final SignBridge build when finalized
      technologies: [],
      technologyNote: 'Assistive Picture Communication Platform',
      image: '/assets/aistudio/signworking_10110213.png',
      liveUrl: 'https://sign-bridge-pf3j.vercel.app/',
      repoUrl: null,
      featured: true,
    },
    {
      id: 'careerpath',
      title: 'CareerPath',
      category: 'Web Development / Career Guidance',
      filterGroup: 'Web Development',
      description:
        'A personalized career roadmap and skill-planning dashboard featuring a career explorer, skill assessment, skill gap analyzer, AI roadmap builder, learning resources, progress tracker, and placement preparation tools.',
      technologies: [],
      technologyNote: 'Career Roadmap & Skill Tracking Web App',
      image: '/assets/aistudio/carrerworking_0a1ab841.png',
      liveUrl: 'https://carrerpath-mu.vercel.app',
      repoUrl: 'https://github.com/krupakg0-stack/CarrerPath',
      featured: true,
    },
    {
      id: 'todo-list',
      title: 'TO-DO List',
      category: 'Web Development / Productivity',
      filterGroup: 'Web Development',
      description:
        'A task management workspace featuring live completion progress tracking, today and upcoming deadline views, category and priority filters, title search, and quick task creation.',
      technologies: [],
      technologyNote: 'Interactive Task Management Workspace',
      image: '/assets/aistudio/todoworking_cd8de77b.png',
      liveUrl: 'https://to-do-list-5s41.vercel.app/',
      repoUrl: 'https://github.com/krupakg0-stack/TO-DO-list',
    },
    {
      id: 'ipl-ticket-booking',
      title: 'IPL Ticket Booking System',
      category: 'Web Development',
      filterGroup: 'Web Development',
      description:
        'A web application designed to provide an interactive experience for exploring IPL matches, selecting seats, booking tickets, and viewing booking history.',
      technologies: ['React.js'],
      image: '/assets/aistudio/iplworking_1e160c81.png',
      liveUrl: 'https://ipl-ticket-booking.vercel.app',
      repoUrl: null,
    },
    {
      id: 'styleshop',
      title: 'StyleShop',
      category: 'E-commerce / Web Development',
      filterGroup: 'E-Commerce',
      description:
        'A product-focused e-commerce web application built to provide an organized catalog, affordable shopping experience, order placement, and order history tracking.',
      technologies: ['React.js', 'Supabase'],
      image: '/assets/aistudio/styleworking_bccbf1cc.png',
      liveUrl: 'https://style-shop-henna.vercel.app',
      repoUrl: null,
    },
  ] satisfies ProjectItem[],
  education: [
    {
      id: 'reva-btech',
      degree: 'Bachelor of Technology (B.Tech)',
      institution: 'REVA University',
      location: 'Bengaluru',
      status: 'Currently Pursuing',
      details:
        'Building a strong foundation in computer science, programming, web application development, and practical engineering problem-solving.',
    },
  ] satisfies EducationEntry[],
  certifications: [
    {
      id: 'ibm-dv0101en',
      name: 'Data Visualization with Python (DV0101EN)',
      organization: 'IBM SkillsBuild',
      completionDate: 'April 23, 2026',
      image: '/certificates/ibm-dv0101en.png',
      pdfUrl: '/assets/aistudio/IBM_DV0101EN_Certificate___IBM_SkillsBuild_3rd_51476b61.pdf',
      credentialUrl: 'https://courses.skillsbuild.skillsnetwork.site/certificates/2f9789e3ccb74e3186551626c0acb38b',
    },
    {
      id: 'ibm-da0101en',
      name: 'Data Analysis with Python (DA0101EN)',
      organization: 'IBM SkillsBuild',
      completionDate: 'April 23, 2026',
      image: '/certificates/ibm-da0101en.png',
      pdfUrl: '/assets/aistudio/IBM_DA0101EN_Certificate___IBM_SkillsBuild_2nd_5dcdb23e.pdf',
      credentialUrl: 'https://courses.skillsbuild.skillsnetwork.site/certificates/a5930dc989ae4071b5aa925ae5eef410',
    },
    {
      id: 'ibm-py0101en',
      name: 'Python 101 for Data Science (PY0101EN)',
      organization: 'IBM SkillsBuild',
      completionDate: 'April 23, 2026',
      image: '/certificates/ibm-py0101en.png',
      pdfUrl: '/assets/aistudio/IBM_PY0101EN_Certificate___IBM_SkillsBuild_1st_73c36279.pdf',
      credentialUrl: 'https://courses.skillsbuild.skillsnetwork.site/certificates/5649efde89534f6ca7f4a2cf09945a5a',
    },
    {
      id: 'udemy-dsa-python',
      name: 'The Complete Data Structures and Algorithms Course in Python',
      organization: 'Udemy',
      completionDate: 'Nov. 19, 2026',
      image: '/certificates/udemy-dsa-python.png',
      pdfUrl: '/assets/aistudio/udemycertificate_a2bdb48f.pdf',
      credentialUrl: 'https://ude.my/UC-bb990eb2-1939-4a23-925e-8bb2e19fc478',
    },
  ] satisfies CertificationItem[],
  learningJourney: [
    {
      id: 'dsa',
      index: '01',
      title: 'Data Structures and Algorithms',
      description: 'Strengthening core problem-solving patterns, time-space reasoning, and algorithmic thinking.',
    },
    {
      id: 'ai-ml',
      index: '02',
      title: 'Artificial Intelligence and Machine Learning',
      description: 'Exploring intelligent systems, applied models, and accessibility-driven AI workflows.',
    },
    {
      id: 'web-dev',
      index: '03',
      title: 'Web Development',
      description: 'Crafting responsive, accessible, component-driven web applications with React and modern CSS.',
    },
    {
      id: 'programming',
      index: '04',
      title: 'Programming and Problem Solving',
      description: 'Writing clean, structured code in C, Python, and JavaScript across practical challenges.',
    },
    {
      id: 'practical-apps',
      index: '05',
      title: 'Building Practical Applications',
      description: 'Turning concepts into end-to-end usable software with databases and real user workflows.',
    },
  ] satisfies LearningInterest[],
  contact: {
    heading: "Have an Idea? Let's Connect.",
    description:
      "I'm always interested in learning, sharing ideas and connecting with people who enjoy building meaningful things.",
  },
};
