// Page content. Facts come from the old index.html and CV_quydx.tex.
// Placeholder contact details are kept on purpose until the owner fills them in.

export const facts = [
  {label: 'Full name', value: 'Dao Xuan Quy (or Spring :>)'},
  {label: 'Date of birth', value: 'July 31, 2003'},
  {label: 'Degree', value: 'MSc in Data Science, USTH, 2024 to 2026'},
  {label: 'Workplace', value: 'AI Engineer at VNPT-Qualcomm Excellence Center, VNPT-Technology, 28 Xuan Tao, Nghia Do, Hanoi'},
  {label: 'University', value: 'USTH, Hanoi, Vietnam'},
  {label: 'Location', value: 'Hanoi, Vietnam'},
];

export const experience = [
  {
    role: 'AI Engineer',
    org: 'VNPT-Qualcomm Excellence Center, VNPT-Technology',
    place: '28 Xuan Tao, Nghia Do, Hanoi',
    dates: '09/2026 to now',
    summary: 'Optimize models for Qualcomm Snapdragon X Series laptop CPUs.',
  },
  {
    role: 'Research assistant',
    org: 'Laboratory for Smart Integrated Systems, Vietnam National University',
    place: 'Hanoi',
    dates: '09/2024 to 12/2025',
    summary:
      'Multitask voice activation and speech recognition for ARM hardware, an offline speech translation pipeline, and a Vietnamese speech and noise dataset built from scratch.',
  },
  {
    role: 'Research intern',
    org: "L'Equipe SEPIA, IRIT, Toulouse INP",
    place: 'Toulouse',
    dates: '06/2025 to 08/2025',
    summary:
      'An energy-efficient biodiversity monitoring pipeline for edge devices, sped up with a model-caching algorithm that chains lightweight models. Trained and tested on a Raspberry Pi 4.',
  },
  {
    role: 'Research intern',
    org: 'USTH ICT Lab',
    place: 'Hanoi',
    dates: '04/2024 to 07/2024',
    summary:
      "Read and preprocessed raw hyperspectral images, built a vision model for soil nutrient concentration, and an API to plug it into the university's Ulake data warehouse.",
  },
];

export type Project = {
  title: string;
  context: string;
  dates?: string;
  summary: string;
  tags: string[];
  repo?: string;
};

export const projects: Project[] = [
  {
    title: 'BiKA: multiply-free neural networks for hardware',
    context: 'Contributor, BiKA (ISQED 2026, Liu, Ullah and Kumar)',
    summary:
      'Working on BiKA, a Kolmogorov-Arnold-Network-inspired network that replaces multiplications with learnable thresholds, so it runs on comparators and accumulators on FPGA and edge devices. Built on its CUDA training library for PyTorch.',
    tags: ['PyTorch', 'CUDA', 'FPGA', 'Edge AI'],
    repo: 'Spring317/BiKA',
  },
  {
    title: 'Rice fertilizer status from hyperspectral images',
    context: 'USTH ICT Lab',
    dates: '04/2024 to 07/2024',
    summary:
      "Plants' spectral signatures across hundreds of wavelengths show how nutrients spread through a field. This project segments hyperspectral images with deep learning to predict the field's nutrient condition, instead of slow chemical analysis.",
    tags: ['Python', 'Deep learning', 'Hyperspectral', 'Flask', 'D3.js'],
    repo: 'Spring317/Rice-fertilizer-status-assessment-using-deep-learning-and-hyperspectral-images',
  },
  {
    title: 'Real-time Vietnamese speech recognition for FPGA devices',
    context: 'SISLAB, VNU',
    dates: '09/2024 to now',
    summary:
      'A multitask model for voice activation and speech recognition, with Zipformer and QuartzNet fine-tuned for ARM hardware and a translation pipeline that runs without the cloud.',
    tags: ['PyTorch', 'Speech', 'Embedded AI'],
  },
  {
    title: 'Energy-efficient biodiversity auto-monitoring',
    context: "L'Equipe SEPIA, Toulouse INP",
    dates: '06/2025 to 08/2025',
    summary:
      'An adaptive cascade of lightweight models for edge devices, with a model-caching algorithm to cut compute. Full training and inference cycle on a Raspberry Pi 4.',
    tags: ['PyTorch', 'Edge AI', 'Raspberry Pi'],
  },
  {
    title: 'Online anti-cheat with eye tracking',
    context: 'USTH',
    dates: '11/2023 to 01/2024',
    summary:
      'Gaze tracking from a webcam feed to flag dishonesty in online exams, validated on behavioural data collected from university students.',
    tags: ['Computer vision', 'Python'],
  },
  {
    title: 'Android music player',
    context: 'Course project',
    summary:
      "My very first mobile app. With the Spotify API we rebuilt a music player that looks a lot like the Spotify client. We cheated a little to play full songs, but everything's fine :>. Hopefully I won't have to design a UI again T.T",
    tags: ['Java', 'Spotify API', 'Android Studio'],
    repo: 'Spring317/Spotify',
  },
  {
    title: 'P2P chat over sockets',
    context: 'Course project',
    summary:
      'A small peer-to-peer messaging system showing how P2P chat works in practice. Plain sockets instead of HTTPS keep it simple.',
    tags: ['C++', 'Socket'],
    repo: 'Spring317/ds2024/tree/main/midterm',
  },
];
//   {
//     title: 'AI chatbot',
//     context: 'Placeholder',
//     summary:
//       'An intelligent chatbot with natural language processing capabilities for customer service automation.',
//     tags: ['Python', 'TensorFlow', 'NLP'],
//     repo: 'yourusername/ai-chatbot',
//   },
// ];

export const hobbies = [
  'Photography',
  'Gaming',
];

// shortcut: placeholders the owner asked to keep, replace with real details before sharing widely
export const contact = {
  email: 'daoxuanquyhp@gmail.com',
  phone: '+84 877 135 206',
  location: 'Hanoi, Vietnam',
  links: [
    {label: 'GitHub', handle: 'Spring317', href: 'https://github.com/Spring317'},
    {label: 'LinkedIn', handle: 'yourusername', href: 'https://linkedin.com/in/yourusername'},
    {label: 'Twitter', handle: 'yourusername', href: 'https://twitter.com/yourusername'},
    {label: 'Instagram', handle: 'yourusername', href: 'https://instagram.com/yourusername'},
  ],
};
