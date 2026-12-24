// Single source of truth for Amrish Shukla's portfolio.
// Update resumePath, profileImagePath, or social URLs here when available.

export const PORTFOLIO_CONFIG = {
  resumePath: '/resume/Amrish_Shukla_Resume.pdf',
  resumeFileName: 'Amrish_Shukla_Resume.pdf',
  // Set to your photo path in public/images/ (e.g. '/images/amrish-profile.webp') when ready.
  profileImagePath: '/images/amrish-profile.webp',
  // Add actual URLs when available; leave empty to show honest placeholder states.
  githubUrl: '',
  linkedinUrl: 'https://www.linkedin.com/in/amrish-shukla-9850a6381?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  instagramUrl: 'https://www.instagram.com/amrish_shukla45?bqrl=c2UwdnIyb3Q5MWE2',
  facebookUrl: 'https://www.facebook.com/share/1AJLaxGrJ8/',
  whatsappNumber: '919935701654',
};

export const PERSONAL_INFO = {
  fullName: 'Amrish Shukla',
  shortLogo: 'AMRISH SHUKLA',
  title: 'Full Stack Web Developer | Python Developer',
  animatedTitles: [
    'Fresher Web Developer',
    'Python Developer',
    'Full Stack Developer',
  ],
  heroHeadline:
    'Building Modern Web Experiences with Clean Code and Creative Solutions.',
  heroIntro:
    'I am an enthusiastic Web Developer and Python Developer with hands-on training and practical project experience. I enjoy creating responsive websites, developing web applications and solving real-world problems using modern technologies.',
  summary:
    'Entry-level Web Developer and Python Developer with hands-on training and project experience in building responsive web applications. Skilled in React.js, JavaScript, Python, Django, Flask, REST APIs, and database fundamentals. Seeking an opportunity to contribute to web application development while continuing to learn and grow.',
  aboutIntro: [
    'I am an entry-level Web Developer and Python Developer with practical training and project experience. I have worked on responsive websites, ERP interfaces, learning management applications, admission systems and full-stack educational website development.',
    'I enjoy learning new technologies, developing practical solutions and improving my programming skills.',
  ],
  location: 'Indira Nagar,Lucknow, Uttar Pradesh, India',
  permanentLocation: 'Sidhauli,Sitapur, Uttar Pradesh',
  phone: '+91 9935701654',
  email: 'amrishshukla993570@gmail.com',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Web Development',
    description:
      'Building clean, accessible, and responsive web applications from scratch using modern HTML, CSS, JavaScript, and React.js.',
    iconKey: 'globe',
  },
  {
    title: 'Python Programming',
    description:
      'Writing structured Python code for web backends, data analysis workflows, and desktop utilities with clean logic.',
    iconKey: 'terminal',
  },
  {
    title: 'Frontend Development',
    description:
      'Crafting interactive user interfaces with React.js, React Router, Bootstrap, and responsive mobile-first layouts.',
    iconKey: 'layout',
  },
  {
    title: 'Backend Development',
    description:
      'Developing server-side logic, routing, authentication, and session handling with Django and Flask.',
    iconKey: 'server',
  },
  {
    title: 'Database Management',
    description:
      'Designing and querying relational and cloud databases using MongoDB Atlas, MySQL, and SQLite.',
    iconKey: 'database',
  },
  {
    title: 'REST API Integration',
    description:
      'Connecting frontend interfaces with Flask/Django REST APIs and handling JSON data flows securely.',
    iconKey: 'plug',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    label: 'Frontend Development',
    shortLabel: 'Frontend',
    items: [
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React.js', icon: 'react' },
      { name: 'React Router', icon: 'reactrouter' },
      { name: 'Bootstrap', icon: 'bootstrap' },
      { name: 'Responsive Web Design', icon: 'responsive' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    shortLabel: 'Backend',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'Django', icon: 'django' },
      { name: 'Flask', icon: 'flask' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'REST APIs', icon: 'api' },
      { name: 'Session Handling', icon: 'shield' },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    shortLabel: 'Database',
    items: [
      { name: 'MongoDB Atlas', icon: 'mongodb' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'SQLite', icon: 'sqlite' },
      { name: 'SQL Queries', icon: 'sql' },
      { name: 'Database Connectivity', icon: 'dbconnect' },
    ],
  },
  {
    id: 'python-libs',
    label: 'Python Libraries',
    shortLabel: 'Python Libraries',
    items: [
      { name: 'Pandas', icon: 'pandas' },
      { name: 'NumPy', icon: 'numpy' },
      { name: 'Matplotlib', icon: 'matplotlib' },
      { name: 'scikit-learn', icon: 'sklearn' },
      { name: 'Tkinter', icon: 'tkinter' },
    ],
  },
  {
    id: 'tools',
    label: 'Development Tools',
    shortLabel: 'Tools',
    items: [
      { name: 'Visual Studio Code', icon: 'vscode' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Netlify', icon: 'netlify' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Render', icon: 'render' },
    ],
  },
];

export const EXPERIENCE = [
  {
    position: 'Web Development Trainee / Python Developer Apprentice',
    company: 'Digicoders Pvt. Ltd., Lucknow',
    duration: 'July 2026 – December 2026',
    totalDuration: '6 Months',
    responsibilities: [
      'Developed web pages using HTML, CSS and JavaScript.',
      'Created an ERP Management System using React.js.',
      'Practiced Python libraries including Pandas, NumPy, Matplotlib and scikit-learn.',
      'Completed summer training in Python programming.',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'national-inter-college',
    number: '01',
    featured: true,
    category: 'Full Stack',
    title: 'National Inter College Website',
    subtitle: 'Full-Stack Educational Portal & Admin Panel',
    techStack: [
      'React.js',
      'Vite',
      'JavaScript',
      'CSS',
      'Python',
      'Flask',
      'REST API',
      'MongoDB Atlas',
    ],
    description:
      'Developing a full-stack school website with public pages and an integrated admin panel. Includes management workflows for notices, students, teachers, gallery, events, courses, website settings and admission enquiries. Implemented backend API integration and admin authentication using JWT. Frontend is prepared for Netlify deployment.',
    highlights: [
      'Public informational pages paired with a role-protected admin panel',
      'CRUD workflows for notices, students, teachers, gallery, events, courses, settings & admission enquiries',
      'JWT-based admin authentication and Flask REST API integration with MongoDB Atlas',
      'Frontend configured and prepared for Netlify deployment',
    ],
    previewSlug: 'national-inter-college-portal',
    accentGradient: 'from-blue-600/30 via-cyan-600/20 to-slate-900/80',
    imagePath: '',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'erp-management-system',
    number: '02',
    featured: true,
    category: 'React.js',
    title: 'ERP Management System',
    subtitle: 'Modular Enterprise Resource Planning Interface',
    techStack: ['React.js'],
    description:
      'Created an ERP management system interface as part of apprenticeship training.',
    highlights: [
      'Component-driven React.js UI built during apprenticeship at Digicoders Pvt. Ltd.',
      'Structured dashboard layout for managing operational workflows cleanly',
      'Responsive navigation and modular frontend architecture',
    ],
    previewSlug: 'erp-management-system',
    accentGradient: 'from-indigo-600/30 via-blue-600/20 to-slate-900/80',
    imagePath: '',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'learning-management-system',
    number: '03',
    featured: false,
    category: 'Django',
    title: 'Learning Management System',
    subtitle: 'Django & SQLite Educational Web Application',
    techStack: ['HTML', 'CSS', 'Bootstrap', 'Python (Django)', 'SQLite'],
    description:
      'Built a learning management web application using Django and SQLite.',
    highlights: [
      'Django backend with SQLite relational database storage',
      'Responsive Bootstrap interface for course and learning workflows',
    ],
    previewSlug: 'learning-management-system',
    accentGradient: 'from-sky-600/25 via-blue-700/20 to-slate-900/80',
    imagePath: '',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'online-admission-system',
    number: '04',
    featured: false,
    category: 'Django',
    title: 'Online Admission System',
    subtitle: 'Student Admission Portal with Django Backend',
    techStack: [
      'HTML',
      'CSS',
      'JavaScript',
      'Bootstrap',
      'Python (Django)',
      'SQLite',
    ],
    description:
      'Built an online admission website with a Django backend and SQLite database.',
    highlights: [
      'Structured admission form and data persistence powered by Django & SQLite',
      'Responsive frontend built with HTML, CSS, JavaScript, and Bootstrap',
    ],
    previewSlug: 'online-admission-system',
    accentGradient: 'from-cyan-600/25 via-blue-700/20 to-slate-900/80',
    imagePath: '',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'flowera-ecommerce',
    number: '05',
    featured: false,
    category: 'React.js',
    title: 'Flowera – E-Commerce Website',
    subtitle: 'Modern React.js Storefront Experience',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'React.js'],
    description:
      'Developed an e-commerce website using React.js and frontend web technologies.',
    highlights: [
      'Built with React.js components and Bootstrap responsive grid',
      'Clean product showcase and storefront navigation',
    ],
    previewSlug: 'flowera-ecommerce',
    accentGradient: 'from-blue-500/25 via-indigo-600/20 to-slate-900/80',
    imagePath: '',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'shop-cart-ecommerce',
    number: '06',
    featured: false,
    category: 'Frontend',
    title: 'Shop Cart – E-Commerce Website',
    subtitle: 'Responsive Product Catalog & Cart UI',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    description:
      'Developed a responsive website with product listings, a shopping-cart interface and user-friendly navigation.',
    highlights: [
      'Interactive shopping-cart interface with product listings',
      'Mobile-friendly Bootstrap layout and smooth navigation',
    ],
    previewSlug: 'shop-cart-ui',
    accentGradient: 'from-sky-500/25 via-cyan-700/20 to-slate-900/80',
    imagePath: '',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'smile-care-dental',
    number: '07',
    featured: false,
    category: 'Frontend',
    title: 'Smile Care – Dental Clinic Website',
    subtitle: 'Healthcare Services & Patient Information Site',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    description:
      'Designed a responsive clinic website presenting healthcare services and patient information.',
    highlights: [
      'Clean healthcare service presentation and patient-friendly layout',
      'Responsive across desktop, tablet, and mobile devices',
    ],
    previewSlug: 'smile-care-dental',
    accentGradient: 'from-teal-600/25 via-blue-700/20 to-slate-900/80',
    imagePath: '',
    liveUrl: '',
    githubUrl: '',
  },
  {
    id: 'iim-ayodhya-college',
    number: '08',
    featured: false,
    category: 'Frontend',
    title: 'IIM Ayodhya – College Website',
    subtitle: 'Responsive Academic Institution Website',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    description:
      'Developed a responsive college website with a user-friendly interface.',
    highlights: [
      'Clear academic information architecture and intuitive navigation',
      'Responsive Bootstrap design for all screen sizes',
    ],
    previewSlug: 'iim-ayodhya-college',
    accentGradient: 'from-indigo-500/25 via-sky-700/20 to-slate-900/80',
    imagePath: '',
    liveUrl: '',
    githubUrl: '',
  },
];

export const EDUCATION = [
  {
    degree: 'Diploma in Computer Science and Engineering',
    institution: 'Board of Technical Education, Uttar Pradesh',
    year: '2026',
    type: 'Technical Diploma',
  },
  {
    degree: 'Advanced Diploma in Computer Applications (ADCA)',
    institution: 'Institute of Computer Application (ICT), Sidhauli, Sitapur, Uttar Pradesh',
    year: '2023',
    type: 'Computer Applications',
  },
  {
    degree: 'Class 12',
    institution: 'National Inter College, Sidhauli, Sitapur',
    year: '2023',
    type: 'Senior Secondary',
  },
  {
    degree: 'Class 10',
    institution: 'National Inter College, Sidhauli, Sitapur',
    year: '2021',
    type: 'Secondary',
  },
];

export const SOFT_SKILLS = [
  'Quick Learner',
  'Problem Solving',
  'Teamwork',
  'Time Management',
  'Willingness to Learn',
];

export const LANGUAGES = ['Hindi', 'English'];
