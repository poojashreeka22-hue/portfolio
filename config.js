/**
 * ===================================================================
 *  PORTFOLIO CONFIGURATION — POOJASHREE K A (ket.lab)
 * ===================================================================
 *  Update your links, contact credentials, admin PIN, photos,
 *  and projects all in this single file.
 * ===================================================================
 */

const PORTFOLIO_CONFIG = {
  // --- Personal & Lab Identity ---
  personal: {
    brand: "ket.lab",
    name: "Poojashree K A",
    initials: "|ψ⟩",
    title: "B.Tech Student (Quantum Specialization) | Python Backend & AI/ML",
    headline: "B.Tech Student (Quantum Specialization) at Alliance University | Python Backend & AI/ML Enthusiast",
    location: "Bengaluru, Karnataka, India",
    university: "Alliance University",
    statusBadge: "Open to Backend, AI/ML & Quantum Internships",
    bio: "B.Tech student specializing in Quantum Computing at Alliance University, Bengaluru, focused on resilient Python backend web APIs, machine learning, embedded electronics, and quantum computing. Experienced in building modular FastAPI services backed by automated pytest suites scaled to 3,000 test cases, and fabricating microcontroller-driven tactile sensors. Active in the local engineering community, including attending the Red Hat Performance and Scale Group Meetup in Bangalore.",
    resumeUrl: "documents/Resume_Poojashree_KA.pdf",
    heroMedia: {
      diffraction: "images/quantum-diffraction.jpg",
      meetup: "images/redhat-meetup.jpg",
      hardwareKit: "images/hardware-kit.jpg",
      codeDiff: "images/code-diff.jpg",
      docsNotebook: "images/docs-notebook.jpg"
    },
    stats: [
      { label: "Pytest Cases Scaled", value: "3,000+" },
      { label: "Specialization", value: "Quantum B.Tech" },
      { label: "Prototyping Stack", value: "ESP32 & Silicone" },
      { label: "BLR Tech Community", value: "Red Hat Meetup" }
    ]
  },

  // --- Social & Contact Links (UPDATE YOUR EXACT URLS HERE) ---
  socials: {
    github: "https://github.com/poojashree-ka",       // <-- Replace with your GitHub profile URL
    linkedin: "https://linkedin.com/in/poojashree-ka", // <-- Replace with your LinkedIn profile URL
    email: "poojashree.ka@example.com",               // <-- Replace with your email address
    location: "Bengaluru, India"
  },

  // --- Contact Form Configuration (100% Free Providers) ---
  contact: {
    // Choose 'web3forms' (Recommended) or 'formspree'
    provider: "web3forms",

    // Paste your free Web3Forms Access Key here (get one at https://web3forms.com):
    web3formsAccessKey: "YOUR_FREE_WEB3FORMS_ACCESS_KEY_HERE",

    // Or paste your Formspree endpoint URL if using Formspree:
    formspreeEndpoint: "https://formspree.io/f/YOUR_FORMSPREE_ID_HERE"
  },

  // --- Document Vault & Admin Mode ---
  admin: {
    // Default PIN to unlock Admin Mode (upload & delete documents in Vault).
    // Change this to any PIN you prefer!
    pin: "1234",
    sessionStorageKey: "poojashree_admin_authenticated"
  },

  // --- Skills Categorized Grid ---
  skills: [
    {
      category: "Backend & Software",
      code: "01 // BACKEND",
      icon: "server",
      description: "Modular APIs, strict data validation, and large-scale automated verification.",
      items: [
        { name: "Python", badge: "Core" },
        { name: "FastAPI", badge: "Async API" },
        { name: "Pydantic", badge: "Schemas" },
        { name: "pytest", badge: "3,000 Cases" },
        { name: "REST APIs", badge: "Design" },
        { name: "Git & GitHub", badge: "VCS / CI" },
        { name: "VS Code", badge: "IDE" }
      ]
    },
    {
      category: "AI, Math & Simulation",
      code: "02 // COMPUTE & MATH",
      icon: "cpu",
      description: "Statistical mechanics, neural systems, and mathematical foundations for quantum compute.",
      items: [
        { name: "Neural Networks", badge: "Deep Learning" },
        { name: "Machine Learning", badge: "Modeling" },
        { name: "LLM Prompt Engineering", badge: "GenAI" },
        { name: "MATLAB", badge: "Simulation" },
        { name: "Linear Algebra", badge: "Hilbert Space" },
        { name: "Multivariable Calculus", badge: "Optimization" },
        { name: "Thermodynamics Probability Modeling", badge: "Stat Mech" }
      ]
    },
    {
      category: "Hardware & Electronics",
      code: "03 // EMBEDDED LAB",
      icon: "circuit-board",
      description: "Microcontroller telemetry, analog front-ends, and compliant tactile sensor skins.",
      items: [
        { name: "Arduino Uno", badge: "AVR MCU" },
        { name: "ESP32", badge: "WiFi / BLE" },
        { name: "Circuit Prototyping", badge: "Breadboard" },
        { name: "Tactile Sensors", badge: "Velostat + Silicone" }
      ]
    }
  ],

  // --- Featured Projects (with Lab Photos) ---
  projects: [
    {
      id: "fastapi-backend",
      title: "Modular FastAPI REST API",
      category: "Backend",
      code: "PRJ-01",
      badge: "Python • 3,000 Tests",
      image: "images/fastapi-laptop.jpg",
      secondaryImage: "images/code-diff.jpg",
      imageCaption: "FastAPI service & pytest 3,000-case validation runner",
      description: "Built a modular backend API in Python with strict Pydantic schema validation, clean router separation, and automated pytest suites scaled to 3,000 deterministic test cases.",
      highlights: [
        "Automated pytest suite scaled to 3,000 isolated unit and integration test cases.",
        "Strict Pydantic validation and structured JSON error responses.",
        "Modular router & service architecture with clean Git diff workflows."
      ],
      tags: ["Python", "FastAPI", "Pydantic", "pytest", "REST APIs", "Git"],
      githubUrl: "https://github.com/poojashree-ka/fastapi-modular-backend",
      demoUrl: "documents/FastAPI_Backend_Architecture_Report.pdf",
      demoLabel: "Architecture Report"
    },
    {
      id: "tactile-robotics",
      title: "Artificial Skin & Tactile Robotics",
      category: "Hardware",
      code: "PRJ-02",
      badge: "Silicone • Velostat",
      image: "images/tactile-breadboard.jpg",
      secondaryImage: "images/hardware-kit.jpg",
      imageCaption: "Analog conditioning & sensor prototyping bench",
      description: "Designed a microcontroller-based pressure-sensitive artificial skin surface using Platinum-Cure Silicone and piezoresistive Velostat for compliant robotic tactile sensing.",
      highlights: [
        "Multi-node pressure-sensitive matrix using Velostat & Platinum-Cure Silicone.",
        "Op-amp signal conditioning & microcontroller ADC telemetry via ESP32 / Arduino.",
        "Real-time contact pressure mapping for soft robotics grasping."
      ],
      tags: ["ESP32", "Arduino Uno", "Velostat", "Platinum-Cure Silicone", "Tactile Sensors"],
      githubUrl: "https://github.com/poojashree-ka/tactile-artificial-skin",
      demoUrl: "documents/Tactile_Robotics_Research_Whitepaper.pdf",
      demoLabel: "Whitepaper PDF"
    },
    {
      id: "smart-dustbin",
      title: "Context-Aware Smart Dustbin",
      category: "IoT",
      code: "PRJ-03",
      badge: "IoT • Prototype v1.1",
      image: "images/smart-dustbin.jpg",
      secondaryImage: "images/hardware-kit.jpg",
      imageCaption: "Smart City Waste Tech prototype v1.1 (HC-SR04 + ESP32)",
      description: "Developed a behavioral waste-disposal analysis and context-aware smart dustbin prototype featuring ultrasonic proximity sensing and automated disposal telemetry.",
      highlights: [
        "HC-SR04 ultrasonic + PIR proximity sensing mounted on custom 3D enclosure.",
        "Behavioral waste-disposal timing & fill-level pattern logging via ESP32.",
        "Low-power embedded telemetry ready for smart campus deployment."
      ],
      tags: ["ESP32", "Arduino Uno", "HC-SR04", "PIR Sensor", "Python", "Behavioral Analytics"],
      githubUrl: "https://github.com/poojashree-ka/smart-dustbin-analytics",
      demoUrl: "#contact",
      demoLabel: "Request Demo"
    }
  ],

  // --- Default Static Documents (Hosted 100% Free in /documents) ---
  // Add permanent PDFs to /documents/ and register them here:
  defaultDocuments: [
    {
      id: "doc-resume",
      title: "Resume — Poojashree K A",
      category: "Resume",
      fileName: "Resume_Poojashree_KA.pdf",
      filePath: "documents/Resume_Poojashree_KA.pdf",
      fileType: "application/pdf",
      fileSize: "18.4 KB",
      date: "Nov 2026",
      tags: ["Resume", "Quantum", "FastAPI", "Robotics"],
      description: "Curriculum Vitae covering B.Tech Quantum Specialization at Alliance University, 3,000-test FastAPI backend, and tactile sensor hardware.",
      isStatic: true
    },
    {
      id: "doc-fastapi-report",
      title: "Modular FastAPI & 3,000 Pytest Case Report",
      category: "Academic Reports",
      fileName: "FastAPI_Backend_Architecture_Report.pdf",
      filePath: "documents/FastAPI_Backend_Architecture_Report.pdf",
      fileType: "application/pdf",
      fileSize: "15.8 KB",
      date: "Nov 2026",
      tags: ["FastAPI", "Pydantic", "pytest"],
      description: "Technical documentation of modular Python API routers, Pydantic schema contracts, and 3,000-case test suite scaling.",
      isStatic: true
    },
    {
      id: "doc-tactile-paper",
      title: "Artificial Skin & Velostat Tactile Sensing Paper",
      category: "Academic Reports",
      fileName: "Tactile_Robotics_Research_Whitepaper.pdf",
      filePath: "documents/Tactile_Robotics_Research_Whitepaper.pdf",
      fileType: "application/pdf",
      fileSize: "16.2 KB",
      date: "Nov 2026",
      tags: ["Velostat", "Silicone", "Robotics", "ESP32"],
      description: "Experimental methodology and pressure calibration curves for Platinum-Cure Silicone tactile robot skins.",
      isStatic: true
    },
    {
      id: "doc-quantum-coursework",
      title: "Alliance University Quantum Dossier & Meetup Notes",
      category: "Certificates",
      fileName: "Quantum_Coursework_Alliance_University.pdf",
      filePath: "documents/Quantum_Coursework_Alliance_University.pdf",
      fileType: "application/pdf",
      fileSize: "14.9 KB",
      date: "Nov 2026",
      tags: ["Alliance University", "Quantum", "Red Hat BLR"],
      description: "Academic specialization summary, mathematics coursework, and Red Hat Performance & Scale Group Meetup notes.",
      isStatic: true
    }
  ]
};

if (typeof window !== "undefined") {
  window.PORTFOLIO_CONFIG = PORTFOLIO_CONFIG;
}
