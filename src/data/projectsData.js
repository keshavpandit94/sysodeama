export const projectsData = [
  {
    id: 1,
    slug: 'apex-agency-web',
    title: 'Apex Agency Web',
    category: 'Web Ecosystems',
    year: '2025',
    type: 'Agency Platform',
    description: 'A modern agency web platform built for clarity and conversion. It brings together animated storytelling, structured service pages, transparent pricing, and a secure contact flow for client acquisition.',
    longDescription: 'Apex Agency Web is a full-featured digital agency platform designed to convert visitors into clients. Built with a performance-first mindset, the platform delivers buttery-smooth animations powered by Framer Motion, a structured services overview, transparent pricing tiers, and a robust contact system backed by a Node.js/Express API that routes enquiries directly to the business via email. The design language is intentionally minimal and high-contrast to let the work speak for itself, with strategic use of micro-interactions to build trust at each scroll milestone.',
    features: [
      'Animated hero section with GPU-accelerated parallax layers',
      'Structured services overview with interactive 3D card tilt',
      'Transparent pricing matrix with plan comparison',
      'Secure contact form with backend email routing',
      'Fully responsive across all device breakpoints',
      'SEO-optimised structure with semantic HTML5'
    ],
    tech: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Express.js'],
    demo: 'https://localhost:5173',
    img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format',
    gradient: 'from-blue-600/30 to-indigo-600/30',
    accentColor: 'blue'
  },
  {
    id: 2,
    slug: 'elrn-elearning-hub',
    title: 'ELRN E-Learning Hub',
    category: 'Web Ecosystems',
    year: '2025',
    type: 'Learning Platform',
    description: 'An online learning experience designed for engagement and growth. The platform combines rich course delivery, media handling, admin controls, and payment flows into one smooth experience for learners and educators.',
    longDescription: 'ELRN is a comprehensive e-learning platform built for both educators and students. The system supports full course creation with video, documents, and quizzes. Cloudinary handles all media uploads and transformations, while Razorpay powers secure course purchases with webhook-based enrolment confirmation. The admin panel gives educators granular control over course content, student progress tracking, and revenue analytics. The student-facing interface is designed to minimise friction and maximise learning continuity through a clean, distraction-free layout.',
    features: [
      'Full course creation with video, document, and quiz support',
      'Cloudinary-powered media management and streaming',
      'Razorpay payment gateway with webhook enrolment',
      'Admin dashboard with analytics and content controls',
      'Student progress tracking and completion certificates',
      'Responsive and accessible interface for all devices'
    ],
    tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Cloudinary', 'Razorpay'],
    demo: 'https://e-learing-web.onrender.com',
    img: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=1200&auto=format',
    gradient: 'from-indigo-600/30 to-purple-600/30',
    accentColor: 'indigo'
  },
  {
    id: 3,
    slug: 'medai-health-assistant',
    title: 'MedAI Health Assistant',
    category: 'Backend Architecture',
    year: '2025',
    type: 'AI Healthcare Tool',
    description: 'A healthcare-focused AI workflow that supports report analysis, clinical routing, and task automation with a clean interface built for operational clarity and faster decision-making.',
    longDescription: 'MedAI is an AI-powered clinical assistant designed to reduce administrative burden in healthcare settings. The system uses a multi-agent Python/Flask backend to process medical reports, extract key findings, and route tasks to the appropriate clinical staff. Three specialised AI pipelines handle document analysis, diagnosis summarisation, and follow-up scheduling. The React/Vite frontend provides a clean, information-dense interface for clinicians with real-time status updates and a searchable patient record view.',
    features: [
      'Three specialised AI agent pipelines for clinical workflows',
      'Medical report analysis and structured data extraction',
      'Automated clinical routing and task assignment',
      'Real-time status updates via WebSocket connections',
      'Searchable patient record interface',
      'HIPAA-aware data handling and access controls'
    ],
    tech: ['React.js', 'Vite', 'Python', 'Flask', 'AI Agents', 'Tailwind CSS'],
    demo: 'https://medai-0ssn.onrender.com',
    img: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1200&auto=format',
    gradient: 'from-cyan-600/30 to-emerald-600/30',
    accentColor: 'cyan'
  },
  
];