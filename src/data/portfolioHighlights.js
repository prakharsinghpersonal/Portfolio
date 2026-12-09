const claraCareDevpost = 'https://devpost.com/software/claracare';
const claraCareVideo = 'n3TXEvPXU-4';

export const featuredProjects = [
  {
    id: 'claracare',
    name: 'ClaraCare',
    category: 'Voice AI · Aging in place',
    description: 'A voice companion that checks in with older adults by phone and turns conversations into summaries, trends, and alerts families can review in a dashboard.',
    stack: ['Deepgram', 'Twilio', 'FastAPI', 'Next.js'],
    award: 'Deepgram Voice Operator winner · DeveloperWeek 2026',
    videoId: claraCareVideo,
    links: [
      { label: 'Project site', href: 'https://www.claracare.me/' },
      { label: 'Project write-up', href: claraCareDevpost },
      { label: 'Source code', href: 'https://github.com/prakharsinghpersonal/clara-care' },
    ],
  },
  {
    id: 'afterword',
    name: 'Afterword',
    category: 'Privacy-first design · Local AI',
    description: 'A private workspace prototype for organizing practical tasks and documents after the loss of a loved one. The team also explored local document processing with a LoRA-tuned Qwen3-4B model.',
    stack: ['Qwen3', 'LoRA', 'vLLM'],
    links: [
      { label: 'Explore the prototype', href: 'https://afterword-team.vercel.app/' },
    ],
  },
  {
    id: 'lidar',
    name: 'LiDAR-ARIES',
    category: '3D perception · Inference optimization',
    description: 'A profiling and optimization project for PointPillars 3D detection on KITTI. Host-side changes cut the time from point cloud to detected boxes from 364 ms to 221 ms in the project benchmark.',
    stack: ['PointPillars', 'KITTI', 'ONNX'],
    links: [],
  },
];

export const hackathons = [
  {
    name: 'Signet',
    distinction: 'Foxit prize and Doctavian second place',
    description: 'Invoice verification that lets recipients check whether payment details match what a supplier signed using a key published on the supplier’s domain.',
    href: 'https://devpost.com/software/signet-0ujsnx',
    announcement: 'https://www.linkedin.com/posts/rajeev-ranjan-chaurasia_softwareengineering-developerinfrastructure-activity-7501757884330844161-yVbi',
    videoId: '8WTIbN3C-_k',
  },
  {
    name: 'ClaraCare',
    distinction: 'Deepgram Voice Operator winner · DeveloperWeek 2026',
    description: 'A phone-based voice companion that shares daily check-ins and wellness updates with families.',
    href: claraCareDevpost,
    announcement: 'https://www.linkedin.com/posts/rajeev-ranjan-chaurasia_developerweek-hackathon-deepgram-activity-7431068478448652290-0ZMP',
    videoId: claraCareVideo,
  },
  {
    name: 'ClearClause',
    distinction: 'Participation and Completion Recognition · Frostbyte',
    description: 'A contract review tool that flags risky clauses, redacts personal information, and lets users ask questions by voice.',
    href: 'https://devpost.com/software/clearclause-zer4yh',
    videoId: 'pITJioY8jGg',
  },
];

export const experience = [
  {
    company: 'San José State University',
    title: 'Research Assistant',
    period: 'Aug 2026 – Present',
    description: 'Working under Prof. Vishnu Pendyala on how teams of robots coordinate decentralized search. I implement experiments for Trust-Adaptive Decentralized Search and check their reproducibility in simulation.',
  },
  {
    company: 'Zoox',
    title: 'Software Engineer Intern',
    period: 'Summer 2026',
    description: 'Built NetOps Copilot to reconcile inventory and monitoring records, group related alerts, and give engineers one place to investigate incidents and review proposed changes.',
  },
  {
    company: 'Ultragenic Global',
    title: 'Machine Learning Engineer',
    period: '2023 – 2025',
    description: 'Progressed from associate to machine learning engineer. I built transformer models to extract structured data from documents, automated analysis with AWS Bedrock, and supported natural-language verification with ChromaDB.',
  },
];

export const profiles = [
  {
    name: 'LinkedIn',
    mark: 'in',
    description: 'Career updates and project announcements',
    href: 'https://www.linkedin.com/in/prakhar-singh1/',
  },
  {
    name: 'GitHub',
    mark: 'GH',
    description: 'Source code and engineering projects',
    href: 'https://github.com/prakharsinghpersonal',
  },
  {
    name: 'Kaggle',
    mark: 'K',
    description: 'Data science and machine learning profile',
    href: 'https://www.kaggle.com/prakharsinghsjsu',
  },
  {
    name: 'Hugging Face',
    mark: 'HF',
    description: 'Fine-tuned models and datasets',
    href: 'https://huggingface.co/prakharsinghAI',
  },
  {
    name: 'Devpost',
    mark: 'DP',
    description: 'Hackathon entries, demos, and awards',
    href: 'https://devpost.com/prakhar-connects',
  },
];

export const otherProjects = [
  {
    name: 'SJ Hopes',
    description: 'A shelter and resource coordination tool with a map of available beds and dedicated workflows for caseworkers.',
    href: 'https://github.com/prakharsinghpersonal/sj-hopes-homelessness-platform',
  },
  {
    name: 'TADS Flood',
    description: 'A flood assessment workspace that combines radar imagery, infrastructure maps, bilingual briefs, and offline review.',
    href: 'https://devpost.com/software/tads-flood',
  },
  {
    name: 'Medical NLP Models',
    description: 'Fine-tuned models for classifying long medical documents and extracting clinical entities.',
    href: 'https://huggingface.co/prakharsinghAI/uf_longformer_medical_model',
  },
];
