// src/data/projects.js - Updated with 2025 Industry Keywords
const projects = {
    research: [
      {
        id: "cryptocurrency-prediction-research",
        title: "Price Prediction of Cryptocurrencies Using Hybrid Machine Learning Models",
        category: "Published Research",
        description: "Comprehensive research comparing traditional time-series models versus machine learning approaches for cryptocurrency price prediction. Published in International Journal of Research Publication and Reviews (November 2024). Key findings show ARIMA achieved highest performance (Accuracy: 0.72, F1-Score: 0.73) outperforming deep learning models, providing evidence-based insights for trading strategies and investment decisions.",
        mainImage: "assets/images/ai_ml/Gemini_Generated_Image_m84t2im84t2im84t.png",
        gallery: [
          "assets/images/ai_ml/Gemini_Generated_Image_m84t2im84t2im84t.png"
        ],
        techStack: ["Python", "Machine Learning", "Time Series Analysis", "ARIMA", "Prophet", "LSTM", "GRU", "XGBoost", "Random Forest", "Cryptocurrency", "Financial Modeling", "Statistical Analysis"],
        githubLink: "https://github.com/prakharsinghpersonal/myresearch",
        demoLink: "",
        websiteLink: ""
      }
    ],
    aiMl: [
      {
        id: "supplyguard-ai-supply-chain",
        title: "SupplyGuard: AI for Autonomous Supply Chain Disruption Management",
        category: "Multi-Agent AI & Supply Chain Intelligence",
        description: "Engineered an end-to-end data pipeline using Docker to automate the ingestion of real-time weather and news data into MongoDB, and structured vessel-tracking data into Snowflake. Developed a collaborative multi-agent AI system using CrewAI and LangChain with GPT to autonomously monitor data, identify potential disruptions, and perform impact analysis by querying data warehouses. Designed a solutions-oriented agent that synthesized findings from all data sources to generate actionable executive summaries, successfully identifying and quantifying risks for over 4,000 vessels in a single event. Built and deployed an interactive Mission Control dashboard using Streamlit to visualize real-time alerts, key metrics, and the AI-generated mitigation plans for stakeholder review.",
        mainImage: "assets/images/ai_ml/supplyguard-dashboard.png",
        gallery: [
          "assets/images/ai_ml/supplyguard-dashboard.png"
        ],
        techStack: ["Python", "CrewAI", "LangChain", "OpenAI GPT", "Docker", "MongoDB", "Snowflake", "Streamlit", "Multi-Agent Systems", "Supply Chain AI", "Real-time Analytics", "Data Pipeline", "Mission Control Dashboard"],
        githubLink: "https://github.com/prakharsinghpersonal/ai-supply-chain-forecasting",
        demoLink: "",
        websiteLink: ""
      },
      {
        id: "multi-agent-document-processor",
        title: "Multi-Agent Document Processor for Pharmacovigilance",
        category: "AI-Powered Document Processing System",
        description: "A sophisticated AI-powered document processing system that uses multiple specialized agents to analyze medical safety reports, extract structured data, and classify adverse events. Built with CrewAI, Streamlit, and OpenAI GPT-4 for high-performance document processing with AI agents and Fast Mode.",
        mainImage: "assets/images/ai_ml/Gemini_Generated_Image_f0ipddf0ipddf0ip.png",
        gallery: [
          "assets/images/ai_ml/Gemini_Generated_Image_f0ipddf0ipddf0ip.png"
        ],
        techStack: ["Python", "CrewAI", "Streamlit", "OpenAI GPT-4", "Multi-Agent Systems", "Document Processing", "Pharmacovigilance", "AstraDB", "Vector Storage", "Medical AI"],
        githubLink: "https://github.com/prakharsinghpersonal/multi-agent-document-processor",
        demoLink: "",
        websiteLink: ""
      },
      {
        id: "medical-ai-models",
        title: "Medical AI Models: Longformer & NER for Healthcare",
        category: "Medical NLP & Text Classification",
        description: "Comprehensive medical AI solution combining fine-tuned Longformer for medical text classification and specialized NER model for healthcare entity recognition. Features state-of-the-art transformer models optimized for medical domain with 149M parameters for long document processing and 13.6M parameters for named entity recognition. Achieves 40% accuracy on medical text classification and robust entity extraction for clinical applications.",
        mainImage: "assets/images/ai_ml/Gemini_Generated_Image_kjo72rkjo72rkjo7.png",
        gallery: [
          "assets/images/ai_ml/Gemini_Generated_Image_kjo72rkjo72rkjo7.png"
        ],
        techStack: ["PyTorch", "Transformers", "Hugging Face", "Medical NLP", "Longformer", "Named Entity Recognition", "Healthcare AI", "Text Classification", "i2b2 Dataset", "Clinical Text Processing"],
        githubLink: "",
        demoLink: "",
        websiteLink: "https://huggingface.co/prakharsinghAI"
      },
      {
        id: "ai-car-racing-rl",
        title: "AI Car Racing with Reinforcement Learning",
        category: "Reinforcement Learning & Game AI",
        description: "Intelligent car racing simulation using reinforcement learning (PPO algorithm) where an AI agent learns to drive around a track and complete laps autonomously. Features real-time visualization, track navigation, lap completion rewards, and multiple track layouts. The AI agent uses PPO (Proximal Policy Optimization) to learn optimal driving strategies through trial and error with sophisticated reward engineering.",
        mainImage: "assets/images/ai_ml/Gemini_Generated_Image_a6pnyra6pnyra6pn.png",
        gallery: [
          "assets/images/ai_ml/Gemini_Generated_Image_a6pnyra6pnyra6pn.png"
        ],
        techStack: ["Python", "Reinforcement Learning", "PPO Algorithm", "Gymnasium", "Stable-Baselines3", "Pygame", "Game AI", "Neural Networks", "Deep Learning", "Computer Vision", "Collision Detection", "Reward Engineering"],
        githubLink: "https://github.com/prakharsinghpersonal/ai-car-racing-rl",
        demoLink: "",
        websiteLink: ""
      },
      {
        id: "ai-fitness-coach",
        title: "AI Fitness Coach - Bicep Curl Counter",
        category: "Computer Vision & Health AI",
        description: "Real-time AI-powered fitness application that uses computer vision to count bicep curls and track workout progress. Built with OpenCV and MediaPipe for pose detection and analysis. Features dual arm tracking, real-time pose detection, visual feedback, and live camera feed for comprehensive workout monitoring with automatic rep counting.",
        mainImage: "assets/images/ai_ml/Gemini_Generated_Image_dq4xv6dq4xv6dq4x.png",
        gallery: [
          "assets/images/ai_ml/Gemini_Generated_Image_dq4xv6dq4xv6dq4x.png"
        ],
        techStack: ["Python", "OpenCV", "MediaPipe", "Computer Vision", "Pose Detection", "Real-time Analysis", "Health AI", "Fitness Tracking", "NumPy", "Webcam Integration", "Angle Calculation", "State Machine"],
        githubLink: "https://github.com/prakharsinghpersonal/ai-fitness-coach",
        demoLink: "",
        websiteLink: ""
      },
      {
        id: "sales-call-analysis-microservice",
        title: "Sales Call Analysis Microservice",
        category: "Speech AI & NLP",
        description: "AI-powered FastAPI microservice that transcribes sales calls, analyzes sentiment, detects coachable moments, and generates executive summaries with optional TTS. Async pipelines via Celery/Redis, PostgreSQL storage, and a lightweight HTML/JS UI.",
        mainImage: "assets/images/ai_ml/Gemini_Generated_Image_lf0yujlf0yujlf0y.png",
        gallery: [
          "assets/images/ai_ml/Gemini_Generated_Image_lf0yujlf0yujlf0y.png"
        ],
        techStack: ["Python", "FastAPI", "PostgreSQL", "Celery", "Redis", "Whisper", "Hugging Face Transformers", "TTS", "Docker", "Pytest"],
        githubLink: "https://github.com/prakharsinghpersonal/sales-call-analysis-micro-service",
        demoLink: "",
        websiteLink: ""
      }
    ],
    misc: [
      {
        id: "portfolio-website",
        title: "Personal Portfolio Website",
        category: "Full-Stack Development",
        description: "Modern responsive portfolio website showcasing AI/ML projects, research work, and technical expertise. Built with React.js featuring interactive elements, dynamic animations, color-coded skill badges, and professional design. Includes comprehensive project galleries, resume integration, and optimized performance for seamless user experience.",
        mainImage: "assets/images/misc/portfolio-screenshot.png",
        gallery: [
          "assets/images/misc/portfolio-screenshot.png"
        ],
        techStack: ["React.js", "JavaScript", "CSS3", "HTML5", "Framer Motion", "Responsive Design", "Performance Optimization", "Modern CSS", "Interactive UI", "Portfolio Development"],
        githubLink: "https://github.com/prakharsinghpersonal",
        demoLink: "",
        websiteLink: ""
      }
    ]
  };
  
const contactInfo = {
  name: "Prakhar Kumar Singh",
  title: "AI/ML Engineer",
  bio: "Applied Data Intelligence Master's student at San Jose State University with a deep passion for building autonomous AI systems. I'm driven by the potential to transform complex, unstructured data into decisive action, creating truly intelligent and automated workflows. With proven success in developing enterprise-grade MLOps pipelines and a diverse portfolio spanning multi-agent systems, NLP, and computer vision, I bring expertise in Large Language Models (LLMs), scalable cloud infrastructure, and end-to-end data engineering. My goal is to be at the forefront of solving high-impact challenges through cutting-edge intelligent automation and robust data architecture.",
  email: {
    personal: "prakhar.connects@gmail.com",
    professional: "prakhar.connects@gmail.com"
  },
  linkedin: "https://www.linkedin.com/in/prakhar-singh1/",
  github: "https://github.com/prakharsinghpersonal",
  huggingface: "https://huggingface.co/prakharsinghAI",
  resume: "assets/PrakharSingh_MachineLearningResume.pdf"
};

// Social media icons with image paths
const socialIcons = {
    linkedin: {
      icon: "/assets/images/icons/linkedin.png",
      alt: "LinkedIn"
    },
    github: {
      icon: "/assets/images/icons/github.png",
      alt: "GitHub"
    },
    resume: {
      icon: "/assets/images/icons/resume.png",
      alt: "Resume"
    },
    email: {
      icon: "/assets/images/icons/email.png",
      alt: "Email"
    },
    huggingface: {
      icon: "/assets/images/icons/hf-logo.png",
      alt: "Hugging Face"
    }
  };

// Default images configuration
const defaultImages = {
    projectMain: "/assets/images/default/project_default.jpg",
    gameDesign: "/assets/images/default/game_design_default.jpg",
    aiMl: "/assets/images/default/ai_ml_default.jpg", 
    misc: "/assets/images/default/misc_default.jpg",
    profile: "/assets/images/default/profile_default.jpg"
  };
  
// Updated getImageWithFallback function
export const getImageWithFallback = (imagePath, category) => {
  if (!imagePath || imagePath === "" || imagePath.includes("undefined")) {
    if (category === "game-design") return "/assets/images/default/game_design_default.jpg";
    if (category === "ai-ml") return "/assets/images/default/ai_ml_default.jpg";
    if (category === "misc") return "/assets/images/default/misc_default.jpg";
    if (category === "profile") return "/assets/images/profile.jpg"; // use uploaded profile image
    return "/assets/images/default/project_default.jpg";
  }
  
  return imagePath.startsWith('/') ? imagePath : '/' + imagePath;
};

export { projects, contactInfo, defaultImages, socialIcons };