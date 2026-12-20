export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'IoT & Hardware' | 'AI & Voice' | 'Full-Stack Web';
  technologies: string[];
  description: string;
  highlights?: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  location?: string;
  score: string;
  period: string;
}

export interface ResearchActivityItem {
  id: string;
  title: string;
  type: 'Research' | 'Leadership' | 'Hackathon & Challenge';
  description: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer?: string;
  image: string;
  date?: string;
}

export const PERSONAL_INFO = {
  name: 'Kaushik S',
  brandLogo: 'KAUSHIK.S',
  tagline: 'Building ideas into intelligent solutions.',
  location: 'Bengaluru, India',
  availability: 'Available for internship opportunities',
  email: 'kaushiksridhar30@gmail.com',
  phone: '+91 9740349344',
  github: 'https://github.com/kaushiksridhar30-create',
  linkedin: 'https://linkedin.com/in/kaushik-sridhar-b7ab48381',
  heroHeading: 'Building Intelligent Systems at the Intersection of IoT, Software & AI.',
  heroSubheading:
    "I'm Kaushik, a BCA (IoT) student passionate about building practical solutions using embedded systems, software development, and AI.",
  summary:
    'BCA (IoT) student with hands-on experience in ESP32/Arduino hardware, Python and web development. Skilled at debugging and root cause analysis. Interested in IoT, software development, AI and technical testing/QA.',
};

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'IoT & Embedded Systems',
    description:
      'Hands-on prototyping with ESP32, Arduino Nano, and sensor arrays—bridging physical hardware telemetry with real-time software.',
  },
  {
    title: 'Software & AI Integration',
    description:
      'Building full-stack web applications with React, Next.js, and Python, alongside voice-first AI and Model Context Protocol (MCP) servers.',
  },
  {
    title: 'Hardware Debugging & QA',
    description:
      'Systematic fault isolation using serial logging, multimeter checks, and 5 Whys root cause analysis to eliminate false triggers and regressions.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'hardware',
    title: 'Hardware & Embedded',
    subtitle: 'Microcontrollers, sensors, and circuit prototyping',
    items: [
      'ESP32',
      'Arduino Nano',
      'Piezo Sensors',
      'PIR',
      'LDR',
      'MQ135',
      'I2C LCD',
      'Breadboard Prototyping',
    ],
  },
  {
    id: 'programming',
    title: 'Programming Languages',
    subtitle: 'Core languages for systems, scripting, and web',
    items: ['C/C++', 'Python', 'Java', 'JavaScript', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Tools',
    subtitle: 'Modern web, APIs, databases, and AI protocols',
    items: ['React', 'Next.js', 'Flask', 'REST APIs', 'MongoDB', 'MCP', 'Git'],
  },
  {
    id: 'testing',
    title: 'Testing & Debugging',
    subtitle: 'Hardware verification and root cause analysis',
    items: [
      'Serial Logging',
      'Multimeter Checks',
      'Fault Isolation',
      'Root Cause Analysis (5 Whys)',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'piezopulse',
    title: 'PiezoPulse',
    subtitle: 'Tap-Powered Energy Harvesting',
    category: 'IoT & Hardware',
    technologies: ['ESP32', 'Arduino Nano', 'Piezo Discs', 'I2C LCD', 'Web Dashboard'],
    githubUrl: 'https://github.com/kaushiksridhar30-create?tab=repositories',
    description:
      'Built an energy-harvesting system using 12 piezo discs, a bridge rectifier stage, supercapacitor, LED indicators, and an I2C LCD readout. Validated a single rectifier stage before scaling to the complete array.',
    highlights: [
      'Locally hosted web dashboard to view live ESP32 readings',
      'Footstep-powered version using Arduino Nano, LCD, and LED bar graph',
    ],
  },
  {
    id: 'bike-buddy',
    title: 'Bike Buddy',
    subtitle: 'Voice-First Riding Companion',
    category: 'AI & Voice',
    technologies: ['Python', 'REST API', 'Gnani APIs', 'Docker'],
    githubUrl: 'https://github.com/kaushiksridhar30-create/BIKEBUDDY',
    liveUrl: 'https://bikebuddy-n2a6.onrender.com',
    description:
      'Built a multilingual voice-first riding companion supporting Kannada, Hindi, English, and Hinglish with speech-to-text, text-to-speech, and safety telemetry.',
    highlights: [
      'Crash/SOS detection with countdown & live-location sharing',
      'Responder dashboard, ride tracking, navigation & maintenance reminders',
      'Telemetry REST API, Serial/OBD-II bridge, Pytest suite & Docker/Render config',
    ],
  },
  {
    id: 'tech-event-platform',
    title: 'Tech Event Registration Platform',
    subtitle: 'Campus Event & Check-In System',
    category: 'Full-Stack Web',
    technologies: ['Next.js 14', 'TypeScript', 'REST API'],
    githubUrl: 'https://github.com/kaushiksridhar30-create/Event_Management_app',
    liveUrl: 'https://event-management-app-c53k.onrender.com',
    description:
      'Developed a campus tech event platform supporting event browsing, QR-based registration confirmations, and organizer check-ins.',
    highlights: [
      'Registration management with duplicate validation and full-event checks',
      'Organizer-only endpoints with structured error handling and retry states',
    ],
  },
  {
    id: 'farm-helper',
    title: 'Farm Helper',
    subtitle: 'Alexa+ Track',
    category: 'AI & Voice',
    technologies: ['Python', 'MCP Server', 'Web Demo'],
    githubUrl: 'https://github.com/kaushiksridhar30-create/Farmhelper_with_alexa',
    liveUrl: 'https://farmhelper-with-alexa.onrender.com',
    description:
      'Developed a Python MCP server containing five tools for crop disease diagnosis, irrigation advice using live weather, mandi prices, crop calendars, and leaf-image analysis.',
    highlights: [
      'Created a simulated Alexa+ voice web application',
      'Submitted to the Amazon Developer Hackathon',
    ],
  },
  {
    id: 'task-manager',
    title: 'Task Manager',
    subtitle: 'Web-Based Task Tracking',
    category: 'Full-Stack Web',
    technologies: ['JavaScript', 'HTML', 'CSS', 'Backend', 'Database'],
    githubUrl: 'https://github.com/kaushiksridhar30-create/TASK_MANAGER',
    liveUrl: 'https://task-manager-r7x6.onrender.com',
    description:
      'Built a web-based task management workflow with a connected frontend, backend, and database.',
    highlights: [
      'Create and manage tasks through a complete browser-based workflow',
      'Persistent task data backed by the application database',
    ],
  },
  {
    id: 'smart-occupancy-lighting',
    title: 'Smart Occupancy Lighting System',
    subtitle: 'Automated Presence & Ambient Control',
    category: 'IoT & Hardware',
    technologies: ['ESP32', 'PIR Sensor', 'LDR Module'],
    githubUrl: 'https://github.com/kaushiksridhar30-create?tab=repositories',
    description:
      'Developed an automated lighting system using presence detection and ambient light readings.',
    highlights: [
      'Debugged PIR warm-up delays and calibrated LDR analog ranges to fix false triggers',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'kristu-jayanti',
    institution: 'Kristu Jayanti (Deemed to be University)',
    degree: 'BCA – Internet of Things',
    location: 'Bengaluru, India',
    score: 'GPA: 9.23 (First Year)',
    period: 'Expected Graduation: April 2028',
  },
  {
    id: 'st-josephs',
    institution: "St Joseph's Pre University College",
    degree: 'Pre-University',
    score: '93.17%',
    period: 'Pre-University',
  },
  {
    id: 'new-baldwin',
    institution: 'New Baldwin International School',
    degree: 'CBSE Class 10',
    score: '89.50%',
    period: 'Class 10',
  },
];

export const RESEARCH_AND_ACTIVITIES: ResearchActivityItem[] = [
  {
    id: 'dpdp-research',
    title: 'Auditable Consent Manager under India’s DPDP Act, 2023',
    type: 'Research',
    description:
      'Authored and presented a research paper on an auditable consent manager under India’s Digital Personal Data Protection (DPDP) Act, 2023 at Vidyarthi Vichaar National Student Research Colloquium 2026.',
  },
  {
    id: 'smartzone-club',
    title: 'Joint Secretary, Smartzone IoT College Club',
    type: 'Leadership',
    description:
      'Serving as Joint Secretary of the Smartzone IoT College Club and organized an IoT technical event for students.',
  },
  {
    id: 'hackathons',
    title: 'Hackathons & Technical Challenges',
    type: 'Hackathon & Challenge',
    description:
      'Participated in HackerRank Orchestrator, Amazon Developer Hackathon, and the Gnani AI Internship Challenge.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'infosys-iot',
    title: 'IoT & Electronics',
    issuer: 'Infosys Springboard',
    image: '/certificates/iot-cert.svg',
    date: 'January 26, 2026',
  },
  {
    id: 'oracle-database',
    title: 'Database Foundations',
    issuer: 'Oracle Academy',
    image: '/certificates/database.svg',
    date: 'July 15, 2026',
  },
  {
    id: 'frontend-web',
    title: 'Front-End Web Developer',
    issuer: 'Infosys Springboard',
    image: '/certificates/webdev.svg',
    date: 'February 1, 2026',
  },
  {
    id: 'n8n-genai',
    title: 'n8n Generative AI Course',
    issuer: 'Udemy',
    image: '/certificates/n8n.svg',
    date: 'September 20, 2026',
  },
  {
    id: 'python-essential',
    title: 'Python Essentials 1',
    issuer: 'Cisco Networking Academy',
    image: '/certificates/python.svg',
    date: 'August 3, 2026',
  },
  {
    id: 'uiux',
    title: 'UI/UX Completion',
    issuer: 'Tutedude',
    image: '/certificates/uiux.svg',
    date: 'July 26, 2026',
  },
];
