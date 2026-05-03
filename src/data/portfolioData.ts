import profileImg from '../images/vimala_photo.png';
import projectImgPlaceholder from '../images/Vimala_photo2.png';

export const personalInfo = {
  name: "Vimala K V",
  email: "vimalakv251@gmail.com",
  linkedin: "https://www.linkedin.com/in/vimalagowda/",
  github: "https://github.com/vimalagowda",
  location: "Germany",
  profileImage: profileImg,
};

export const skills = {
  programming: ["Python", "C", "C++", "JavaScript", "SQL", "R"],
  mlFrameworks: ["TensorFlow", "Keras", "PyTorch", "Scikit-learn", "HuggingFace"],
  computerVision: ["OpenCV", "MediaPipe", "YOLO", "CNNs"],
  nlp: ["NLTK", "Spacy", "Transformers", "BERT"],
  tools: ["Docker", "Git", "Azure", "Jupyter", "Linux", "MLflow"]
};

export const certifications = [
  { name: "Machine Learning with Python", provider: "IBM", link: "#" },
  { name: "Azure Fundamentals (AZ-900)", provider: "Microsoft", link: "#" },
  { name: "Python for Data Science", provider: "Udemy", link: "#" },
  { name: "Advanced Deep Learning", provider: "DeepLearning.AI", link: "#" }
];

export const translations = {
  en: {
    personal: {
      title: "AI Engineer specializing in Computer Vision & Real-world ML Systems",
      headline: "Transforming Data into Intelligent Systems with Quantifiable Impact",
      summary: "MSc Artificial Intelligence student and VTU Gold Medalist. Expert in building high-performance ML models with experience in Computer Vision, NLP, and Medical Diagnostics. Focused on delivering production-ready AI solutions that solve complex real-world challenges.",
      about: "I am a dedicated MSc Artificial Intelligence student with a strong foundation in Computer Science. As a VTU Gold Medalist (Rank 1) with a CGPA of 8.67, I have demonstrated excellence in my academic journey. My passion lies in leveraging AI and Machine Learning to solve complex real-world problems, specifically through CNNs and Data Science. I am currently pursuing opportunities in the German tech industry to contribute to cutting-edge AI developments."
    },
    hero: {
      sub: "VTU Gold Medalist | MSc AI Student",
      cta1: "Explore Projects",
      cta2: "Download CV",
      cta3: "Let's Talk"
    },
    sections: {
      about: "Professional Profile",
      skills: "Core Competencies",
      experience: "Professional Experience",
      projects: "Impactful Projects",
      achievements: "Key Milestones",
      certifications: "Certifications",
      contact: "Get In Touch"
    },
    stats: [
      { label: "ML Projects", value: "10+" },
      { label: "Avg. Accuracy", value: "92%+" },
      { label: "Dataset Scale", value: "50k+" },
      { label: "Certifications", value: "5+" }
    ],
    experience: [
      {
        company: "Alpixn Technologies Pvt. Ltd",
        role: "AI & Data Strategy Intern",
        duration: "Aug 2025 – Dec 2025",
        description: [
          "Enabled and streamlined AI governance frameworks by optimizing use case intake, evaluation, and prioritization processes.",
          "Analyzed complex datasets to uncover actionable insights, facilitating data-driven strategic decision-making.",
          "Architected structured documentation protocols to enhance data quality and standardize governance across systems.",
          "Collaborated with cross-functional stakeholders to accelerate digital platform adoption and seamless AI integration.",
          "Spearheaded internal workshops and communication initiatives to drive the adoption of scalable AI-driven solutions."
        ]
      },
      {
        company: "HAL (Hindustan Aeronautics Limited)",
        role: "AI & Software Engineering Intern",
        duration: "Summer 2023",
        description: [
          "Designed and implemented an internal data visualization dashboard, improving data access speed by 40% for the engineering team.",
          "Optimized data center monitoring workflows by automating manual reporting tasks using Python scripts.",
          "Collaborated with cross-functional teams to analyze aviation system requirements for future AI integration."
        ]
      },
      {
        company: "Compsoft Technologies",
        role: "Machine Learning Intern",
        duration: "Winter 2022",
        description: [
          "Engineered a predictive maintenance model that improved accuracy by 15% compared to legacy heuristics.",
          "Reduced data preprocessing time by 30% by developing modular feature engineering pipelines in Scikit-learn.",
          "Presented technical feasibility reports to stakeholders, leading to the adoption of a new model architecture."
        ]
      }
    ],
    projects: [
      {
        title: "Lung Cancer Prediction System",
        category: "Deep Learning",
        description: "A high-precision CNN-based diagnostic tool designed to identify early-stage lung cancer from CT scan imagery.",
        metrics: "94.2% Accuracy | 0.95 AUC-ROC | 15k+ Image Dataset",
        tech: ["Python", "TensorFlow", "Keras", "OpenCV"],
        github: "https://github.com/vimalagowda/lung-cancer-prediction",
        image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=1200"
      },
      {
        title: "Real-time Face Mask Detection",
        category: "Computer Vision",
        description: "An automated monitoring system for public safety using live video streams to detect mask compliance.",
        metrics: "98% Precision | 30 FPS Runtime | Real-world Robustness",
        tech: ["Python", "OpenCV", "MobileNetV2", "PyTorch"],
        github: "https://github.com/vimalagowda/face-mask-detection",
        image: "https://images.unsplash.com/photo-1584634731339-252c581abfc5?auto=format&fit=crop&q=80&w=1200"
      },
      {
        title: "Large-scale Fake News Classifier",
        category: "NLP",
        description: "Linguistic analysis engine that distinguishes between credible journalism and misinformation.",
        metrics: "91% F1-Score | 40k+ Article Dataset | 95% Reliability",
        tech: ["Python", "Scikit-Learn", "NLTK", "Tf-Idf"],
        github: "https://github.com/vimalagowda/fake-news-detector",
        image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=1200"
      },
      {
        title: "AI-Powered Seed Quality Assessment",
        category: "Agricultural AI",
        description: "Computer vision application for automating quality control in agricultural seed production.",
        metrics: "89% Accuracy | 70% Faster than Manual Inspection",
        tech: ["Python", "Scikit-Image", "Clustering", "OpenCV"],
        github: "https://github.com/vimalagowda/seed-quality-ai",
        image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1200"
      },
      {
        title: "Sign Language Translation AI",
        category: "Computer Vision",
        description: "Real-time gesture-to-text conversion system using MediaPipe and LSTM networks.",
        metrics: "95% Recognition | <50ms Latency | Multi-gesture Pack",
        tech: ["Python", "MediaPipe", "TensorFlow", "LSTM"],
        github: "https://github.com/vimalagowda/sign-ai",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200"
      },
      {
        title: "Advanced Sentiment Engine",
        category: "NLP",
        description: "Multi-domain sentiment analysis platform for tracking brand perception across social media.",
        metrics: "93% Accuracy | 1M+ Records Processed | Real-time Stream",
        tech: ["PyTorch", "Transformers", "RoBERTa", "FastAPI"],
        github: "https://github.com/vimalagowda/sentiment-engine",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200"
      }
    ],
    achievements: [
      "VTU Gold Medalist (Rank 1 among 20,000+ students)",
      "Published Researcher: 'Deep Learning in Medical Imaging' (IJRAR)",
      "IEEE Conference Participant (MYSURECON 2024)",
      "Microsoft Certified: Azure Fundamentals (AZ-900)"
    ],
    footer: "© 2024 Vimala K V. Designed for impact.",
    cta: {
      headline: "Ready to Build the Next Generation of AI?",
      sub: "Currently open to full-time opportunities and research collaborations in AI/ML. Let's combine our expertise to solve complex challenges.",
      button: "Get in Touch"
    },
    valueProposition: {
      tag: "Value Delivery",
      title1: "What I Bring",
      title2: "to the Table",
      sub: "Combining academic excellence with practical engineering to deliver high-performance AI solutions.",
      items: [
        { title: "Real-world ML Solutions", description: "I build machine learning models that solve real-world problems using practical datasets and optimized approaches." },
        { title: "Strong Problem Solving", description: "Skilled in designing efficient algorithms and improving model performance through experimentation and tuning." },
        { title: "End-to-End Development", description: "Experience in complete ML lifecycle from data preprocessing to model building and deployment." },
        { title: "Clean & Scalable Code", description: "I write maintainable, production-ready code following best practices and scalable architecture." }
      ]
    }
  },
  de: {
    personal: {
      title: "KI-Ingenieurin spezialisiert auf Computer Vision & Reale ML-Systeme",
      headline: "Daten in intelligente Systeme mit quantifizierbarer Wirkung verwandeln",
      summary: "MSc Künstliche Intelligenz Studentin und VTU Goldmedaillengewinnerin. Expertin im Aufbau von Hochleistungs-ML-Modellen mit Erfahrung in Computer Vision, NLP und medizinischer Diagnostik. Fokussiert auf die Bereitstellung produktionsreifer KI-Lösungen für komplexe reale Herausforderungen.",
      about: "Ich bin eine engagierte MSc Künstliche Intelligenz Studentin mit einer starken Basis in Informatik. Als VTU Goldmedaillengewinnerin (Rang 1) mit einem Notendurchschnitt von 8.67 habe ich exzellente akademische Leistungen erbracht. Meine Leidenschaft liegt darin, KI und Machine Learning zu nutzen, um komplexe reale Probleme zu lösen, insbesondere durch CNNs und Data Science. Derzeit suche ich nach Chancen in der deutschen Tech-Industrie, um zu innovativen KI-Entwicklungen beizutragen."
    },
    hero: {
      sub: "VTU Goldmedaillengewinnerin | MSc KI Studentin",
      cta1: "Projekte erkunden",
      cta2: "Lebenslauf laden",
      cta3: "Kontakt aufnehmen"
    },
    sections: {
      about: "Berufliches Profil",
      skills: "Kernkompetenzen",
      experience: "Berufserfahrung",
      projects: "Impact-Projekte",
      achievements: "Meilensteine",
      certifications: "Zertifizierungen",
      contact: "Kontakt"
    },
    stats: [
      { label: "ML Projekte", value: "10+" },
      { label: "Ø Genauigkeit", value: "92%+" },
      { label: "Datenumfang", value: "50k+" },
      { label: "Zertifikate", value: "5+" }
    ],
    experience: [
      {
        company: "Alpixn Technologies Pvt. Ltd",
        role: "AI & Data Strategy Praktikantin",
        duration: "Aug 2025 – Dez 2025",
        description: [
          "Ermöglichte und rationalisierte KI-Governance-Strukturen durch Optimierung der Use-Case-Aufnahme, -Bewertung und -Priorisierung.",
          "Analysierte komplexe Datensätze zur Gewinnung handlungsrelevanter Erkenntnisse für datengesteuerte strategische Entscheidungen.",
          "Architektur von strukturierten Dokumentationsprotokollen zur Verbesserung der Datenqualität und Standardisierung der Governance.",
          "Zusammenarbeit mit funktionsübergreifenden Stakeholdern zur Beschleunigung der digitalen Plattform-Einführung.",
          "Leitung interner Workshops und Kommunikationsinitiativen zur Förderung skalierbarer KI-gesteuerter Lösungen."
        ]
      },
      {
        company: "HAL (Hindustan Aeronautics Limited)",
        role: "KI & Software Engineering Praktikantin",
        duration: "Sommer 2023",
        description: [
          "Entwicklung eines internen Dashboards zur Datenvisualisierung, das die Zugriffsgeschwindigkeit um 40% verbesserte.",
          "Optimierung von Rechenzentrum-Monitoring-Workflows durch Automatisierung manueller Berichte mit Python.",
          "Zusammenarbeit mit Teams zur Analyse von Luftfahrtsystem-Anforderungen für zukünftige KI-Integrationen."
        ]
      },
      {
        company: "Compsoft Technologies",
        role: "Machine Learning Praktikantin",
        duration: "Winter 2022",
        description: [
          "Entwicklung eines Predictive-Maintenance-Modells mit 15% höherer Genauigkeit als bisherige Heuristiken.",
          "Reduzierung der Datenvorbereitungszeit um 30% durch modulare Feature-Engineering-Pipelines in Scikit-learn.",
          "Präsentation technischer Machbarkeitsberichte vor Stakeholdern, was zur Einführung neuer Modellarchitekturen führte."
        ]
      }
    ],
    projects: [
      {
        title: "Lungenkrebs-Vorhersagesystem",
        category: "Deep Learning",
        description: "Ein hochpräzises CNN-basiertes Diagnosetool zur Identifizierung von Lungenkrebs im Frühstadium aus CT-Scans.",
        metrics: "94,2% Genauigkeit | 0,95 AUC-ROC | 15k+ Bilddatensatz",
        tech: ["Python", "TensorFlow", "Keras", "OpenCV"],
        github: "https://github.com/vimalagowda/lung-cancer-prediction",
        image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=1200"
      },
      {
        title: "Echtzeit-Maskenerkennung",
        category: "Computer Vision",
        description: "Ein automatisiertes Überwachungssystem für die öffentliche Sicherheit zur Erkennung der Maskenpflicht.",
        metrics: "98% Präzision | 30 FPS Laufzeit | Robustheit",
        tech: ["Python", "OpenCV", "MobileNetV2", "PyTorch"],
        github: "https://github.com/vimalagowda/face-mask-detection",
        image: "https://images.unsplash.com/photo-1584634731339-252c581abfc5?auto=format&fit=crop&q=80&w=1200"
      },
      {
        title: "Fake News Klassifizierer",
        category: "NLP",
        description: "Analysesystem zur Unterscheidung zwischen glaubwürdigem Journalismus und Desinformation.",
        metrics: "91% F1-Score | 40k+ Artikel | 95% Zuverlässigkeit",
        tech: ["Python", "Scikit-Learn", "NLTK", "Tf-Idf"],
        github: "https://github.com/vimalagowda/fake-news-detector",
        image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=1200"
      },
      {
        title: "KI-Saatgutqualitätsprüfung",
        category: "Agrar-KI",
        description: "Computer-Vision-Anwendung zur Automatisierung der Qualitätssicherung in der Saatgutproduktion.",
        metrics: "89% Genauigkeit | 70% schneller als manuelle Prüfung",
        tech: ["Python", "Scikit-Image", "Clustering", "OpenCV"],
        github: "https://github.com/vimalagowda/seed-quality-ai",
        image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1200"
      },
      {
        title: "Gebärdensprach-KI",
        category: "Computer Vision",
        description: "Echtzeit-System zur Umwandlung von Gesten in Text unter Verwendung von MediaPipe und LSTM-Netzwerken.",
        metrics: "95% Erkennung | <50ms Latenz | Multi-Gesten-Paket",
        tech: ["Python", "MediaPipe", "TensorFlow", "LSTM"],
        github: "https://github.com/vimalagowda/sign-ai",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200"
      },
      {
        title: "Fortschrittliche Sentiment-Engine",
        category: "NLP",
        description: "Multi-Domain-Plattform zur Analyse der Markenwahrnehmung in sozialen Medien.",
        metrics: "93% Genauigkeit | 1M+ Datensätze | Echtzeit-Stream",
        tech: ["PyTorch", "Transformers", "RoBERTa", "FastAPI"],
        github: "https://github.com/vimalagowda/sentiment-engine",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200"
      }
    ],
    achievements: [
      "VTU Goldmedaillengewinnerin (Platz 1 unter 20.000+ Studenten)",
      "Veröffentlichte Forscherin: 'Deep Learning in Medical Imaging' (IJRAR)",
      "Teilnehmerin an IEEE-Konferenzen (MYSURECON 2024)",
      "Microsoft zertifiziert: Azure Fundamentals (AZ-900)"
    ],
    footer: "© 2024 Vimala K V. Erstellt mit Fokus auf Exzellenz.",
    cta: {
      headline: "Bereit, die nächste Generation der KI zu entwickeln?",
      sub: "Derzeit offen für Vollzeitstellen und Forschungskooperationen in KI/ML. Lassen Sie uns unsere Expertise bündeln.",
      button: "Kontakt aufnehmen"
    },
    valueProposition: {
      tag: "Wertschöpfung",
      title1: "Was ich",
      title2: "mitbringe",
      sub: "Kombination aus akademischer Exzellenz und praktischem Engineering für leistungsstarke KI-Lösungen.",
      items: [
        { title: "Reale ML-Lösungen", description: "Ich entwickle Machine-Learning-Modelle, die reale Probleme mit praktischen Datensätzen und optimierten Ansätzen lösen." },
        { title: "Starke Problemlösung", description: "Erfahren im Entwurf effizienter Algorithmen und der Verbesserung der Modellleistung durch Experimente." },
        { title: "End-to-End Entwicklung", description: "Erfahrung im kompletten ML-Lebenszyklus von der Datenvorverarbeitung bis zur Modellentwicklung und Bereitstellung." },
        { title: "Cleaner & Skalierbarer Code", description: "Ich schreibe wartbaren, produktionsreifen Code nach Best Practices und skalierbarer Architektur." }
      ]
    }
  }
};
