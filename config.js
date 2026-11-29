/**
 * ===================================================================
 *  PORTFOLIO CONFIGURATION - POOJASHREE K A
 * ===================================================================
 *  Update your links, contact credentials, admin PIN, and projects
 *  all in this single file. No need to hunt through HTML/CSS!
 * ===================================================================
 */

const PORTFOLIO_CONFIG = {
  // --- Personal Information ---
  personal: {
    name: "Poojashree K A",
    initials: "PK",
    title: "Quantum Computing & Python Backend Engineer",
    headline: "B.Tech Student (Quantum Specialization) at Alliance University | Python Backend & AI/ML Enthusiast",
    location: "Bangalore, Karnataka, India",
    university: "Alliance University",
    statusBadge: "Available for Internships & Projects",
    bio: "B.Tech student specializing in Quantum Computing at Alliance University with a strong passion for resilient Python backend engineering, machine learning systems, embedded robotics, and quantum algorithms. Experienced in architecting production-grade FastAPI services with automated pytest test suites scaled to 3,000 cases, and designing tactile silicone sensors. Actively involved in the developer ecosystem as an attendee of the Red Hat Performance and Scale Group Meetup in Bangalore.",
    resumeUrl: "documents/Resume_Poojashree_KA.pdf",
    stats: [
      { label: "Automated Pytest Cases Scaled", value: "3,000+" },
      { label: "Academic Specialization", value: "Quantum Tech" },
      { label: "Hardware & IoT Prototypes", value: "Tactile Skins & ESP32" },
      { label: "Active Tech Communities", value: "Red Hat Meetup BLR" }
    ]
  },

  // --- Social & Contact Links (UPDATE YOUR URLS HERE) ---
  socials: {
    github: "https://github.com/poojashree-ka",       // <-- Change to your GitHub URL
    linkedin: "https://linkedin.com/in/poojashree-ka", // <-- Change to your LinkedIn profile URL
    email: "poojashree.ka@example.com",               // <-- Change to your real contact email
    location: "Bangalore, India"
  },

  // --- Contact Form Configuration ---
  contact: {
    // Choose your free provider: 'web3forms' (Recommended, 100% free, 0 config backend) or 'formspree'
    provider: "web3forms",

    // Web3Forms setup:
    // 1. Visit https://web3forms.com
    // 2. Enter your email to receive an instant free access key
    // 3. Paste the key right below:
    web3formsAccessKey: "YOUR_FREE_WEB3FORMS_ACCESS_KEY_HERE",

    // Alternatively, if you use Formspree:
    // 1. Register at https://formspree.io
    // 2. Create a form and paste the Form ID or full URL below:
    formspreeEndpoint: "https://formspree.io/f/YOUR_FORMSPREE_ID_HERE"
  },

  // --- Document Vault & Admin Mode ---
  admin: {
    // Default PIN code to unlock Admin Mode for uploading or deleting documents.
    // Change this to any 4-6 digit PIN you prefer!
    pin: "1234",
    sessionStorageKey: "poojashree_admin_authenticated"
  },

  // --- Skills Categorization ---
  skills: [
    {
      category: "Backend & Software",
      icon: "server",
      description: "Scalable API architecture, high-coverage testing, and clean code principles.",
      items: [
        { name: "Python", level: "Advanced", badge: "Core" },
        { name: "FastAPI", level: "Advanced", badge: "API Framework" },
        { name: "Pydantic", level: "Advanced", badge: "Validation & Typing" },
        { name: "pytest", level: "Advanced", badge: "3,000+ Test Cases" },
        { name: "REST APIs", level: "Proficient", badge: "Architecture" },
        { name: "Git & GitHub", level: "Proficient", badge: "Version Control" },
        { name: "VS Code", level: "Proficient", badge: "Dev Environment" }
      ]
    },
    {
      category: "AI, Math & Simulation",
      icon: "cpu",
      description: "Rigorous mathematical modeling, machine learning algorithms, and quantum foundations.",
      items: [
        { name: "Neural Networks", level: "Proficient", badge: "Deep Learning" },
        { name: "Machine Learning", level: "Proficient", badge: "Supervised/Unsupervised" },
        { name: "LLM Prompt Engineering", level: "Proficient", badge: "GenAI" },
        { name: "MATLAB", level: "Intermediate", badge: "Simulation" },
        { name: "Linear Algebra", level: "Advanced", badge: "Quantum Matrix Math" },
        { name: "Multivariable Calculus", level: "Proficient", badge: "Optimization" },
        { name: "Thermodynamics Probability", level: "Proficient", badge: "Statistical Mechanics" }
      ]
    },
    {
      category: "Hardware & Electronics",
      icon: "circuit-board",
      description: "Microcontroller telemetry, soft robotics, sensor fabrication, and IoT prototypes.",
      items: [
        { name: "Arduino Uno", level: "Proficient", badge: "Prototyping" },
        { name: "ESP32", level: "Proficient", badge: "WiFi / Bluetooth Telemetry" },
        { name: "Circuit Prototyping", level: "Proficient", badge: "Breadboarding & Schematics" },
        { name: "Tactile Sensors", level: "Specialist", badge: "Velostat & Silicone" }
      ]
    }
  ],

  // --- Featured Projects ---
  projects: [
    {
      id: "fastapi-backend",
      title: "Modular FastAPI REST API",
      category: "Backend",
      badge: "Production Architecture",
      featured: true,
      description: "Engineered a modular, resilient backend API in Python featuring rigorous Pydantic schema validation, asynchronous route controllers, and an automated pytest suite scaled to 3,000 comprehensive test cases.",
      highlights: [
        "Scaled automated pytest test suite to over 3,000 comprehensive test cases.",
        "Strict Pydantic v2 type enforcement with custom error serialization.",
        "Modular router architecture decoupling business domain logic from data persistence.",
        "Asynchronous request concurrency optimized for high throughput."
      ],
      tags: ["Python", "FastAPI", "Pydantic", "pytest", "REST APIs", "CI/CD"],
      githubUrl: "https://github.com/poojashree-ka/fastapi-modular-backend",
      demoUrl: "documents/FastAPI_Backend_Architecture_Report.pdf",
      demoLabel: "Architecture Doc"
    },
    {
      id: "tactile-robotics",
      title: "Artificial Skin & Tactile Robotics",
      category: "Hardware",
      badge: "Soft Robotics & Sensors",
      featured: true,
      description: "Designed and fabricated a microcontroller-based pressure-sensitive artificial skin surface utilizing Platinum-Cure Silicone and piezoresistive Velostat matrix for robotic tactile feedback.",
      highlights: [
        "Multi-point contact pressure sensing using piezoresistive Velostat sheets.",
        "Encapsulated in durable, biocompatible Platinum-Cure Silicone (Ecoflex).",
        "Microcontroller ADC telemetry for high-frequency tactile waveform sampling.",
        "Enables compliant robotic grasping and tactile spatial mapping."
      ],
      tags: ["ESP32", "Arduino Uno", "Velostat", "Silicone Molding", "Robotics", "Sensors"],
      githubUrl: "https://github.com/poojashree-ka/tactile-artificial-skin",
      demoUrl: "documents/Tactile_Robotics_Research_Whitepaper.pdf",
      demoLabel: "Research Paper"
    },
    {
      id: "smart-dustbin",
      title: "Context-Aware Smart Dustbin",
      category: "IoT",
      badge: "Behavioral Analytics",
      featured: true,
      description: "Developed an intelligent waste-management prototype featuring behavioral waste-disposal analysis, automated proximity sensing, and real-time fill-level telemetry.",
      highlights: [
        "Contactless lid actuation driven by ultrasonic proximity detection.",
        "Context-aware behavioral logging of disposal frequency and peak usage times.",
        "Automated alerts and capacity telemetry to optimize collection routing.",
        "Low-power embedded microcontroller design with battery sleep cycling."
      ],
      tags: ["IoT", "Arduino", "ESP32", "Ultrasonic Sensors", "Python", "Data Analysis"],
      githubUrl: "https://github.com/poojashree-ka/smart-dustbin-analytics",
      demoUrl: "#contact",
      demoLabel: "Inquire Prototype"
    }
  ],

  // --- Default Static Documents (Hostable 100% Free) ---
  // Place any new static PDFs in the /documents folder and declare them here!
  defaultDocuments: [
    {
      id: "doc-resume",
      title: "Official Resume — Poojashree K A",
      category: "Resume",
      fileName: "Resume_Poojashree_KA.pdf",
      filePath: "documents/Resume_Poojashree_KA.pdf",
      fileType: "application/pdf",
      fileSize: "18.4 KB",
      date: "Nov 2026",
      tags: ["Resume", "B.Tech", "FastAPI", "Quantum"],
      description: "Curriculum Vitae highlighting quantum specialization at Alliance University, FastAPI backend engineering, and tactile robotics.",
      isStatic: true
    },
    {
      id: "doc-fastapi-report",
      title: "FastAPI Backend Architecture & 3K Pytest Report",
      category: "Academic Reports",
      fileName: "FastAPI_Backend_Architecture_Report.pdf",
      filePath: "documents/FastAPI_Backend_Architecture_Report.pdf",
      fileType: "application/pdf",
      fileSize: "15.8 KB",
      date: "Nov 2026",
      tags: ["FastAPI", "Pytest", "Backend", "Testing"],
      description: "Detailed architecture design and benchmark metrics for scaling an automated pytest suite to 3,000 cases.",
      isStatic: true
    },
    {
      id: "doc-tactile-paper",
      title: "Tactile Sensing & Artificial Skin Whitepaper",
      category: "Academic Reports",
      fileName: "Tactile_Robotics_Research_Whitepaper.pdf",
      filePath: "documents/Tactile_Robotics_Research_Whitepaper.pdf",
      fileType: "application/pdf",
      fileSize: "16.2 KB",
      date: "Nov 2026",
      tags: ["Robotics", "Velostat", "Silicone", "ESP32"],
      description: "Research paper on fabrication and characterization of Platinum-Cure Silicone tactile pressure sensors.",
      isStatic: true
    },
    {
      id: "doc-quantum-coursework",
      title: "Alliance University Quantum Specialization Dossier",
      category: "Certificates",
      fileName: "Quantum_Coursework_Alliance_University.pdf",
      filePath: "documents/Quantum_Coursework_Alliance_University.pdf",
      fileType: "application/pdf",
      fileSize: "14.9 KB",
      date: "Nov 2026",
      tags: ["Alliance University", "Quantum", "Linear Algebra"],
      description: "Academic transcript overview covering quantum information theory, thermodynamics, and meetup attendance in Bangalore.",
      isStatic: true
    }
  ]
};

// Make available in browser
if (typeof window !== "undefined") {
  window.PORTFOLIO_CONFIG = PORTFOLIO_CONFIG;
}
