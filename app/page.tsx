"use client";

import React, { useState, useEffect } from 'react';
import { 
  Mail, ExternalLink, Code2, BrainCircuit, 
  TerminalSquare, Database, Layout, ChevronRight, Award, MapPin, Brain,
  Image as ImageIcon, MessageSquare, Quote, GraduationCap, BookOpen, Sparkles, ScrollText
} from 'lucide-react';

// --- CUSTOM SVG ICONS (Replacing removed Lucide brand icons) ---
const GithubIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path></svg>
);

const LinkedinIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

// --- TYPE DEFINITIONS TO FIX TYPESCRIPT ERRORS ---
interface Testimonial {
  name: string;
  role: string;
  relation?: string;
  image?: string;
  paragraphs: string[];
}

interface Certificate {
  title: string;
  issuer: string;
  file: string;
}

// --- DATA FROM CV & UPLOADS ---
const PORTFOLIO_DATA = {
  personal: {
    name: "Muhammad Fattah",
    title: "8th Semester Informatic Student ",
    email: "muhammadfth1408@gmail.com",
    phone: "+62 812 8946 5123",
    location: "Jakarta Utara, DKI Jakarta",
    linkedin: "https://linkedin.com/in/MuhFattah",
    github: "https://github.com/MuhFth",
    profileImage: "/fotosendiri.jpg", 
    summary: [
      "I am an Informatics scholar and forward-thinking developer, deeply fascinated by the synergy between Artificial Intelligence and scalable Web Architecture.",
      "My expertise lies in architecting end-to-end systems—from engineering robust machine learning pipelines to crafting intuitive, high-performance web applications. Serving as a High-Performance Computing (HPC) Assistant has sharply honed my analytical rigor, empowering me to transform complex data into actionable, real-world innovations.",
      "I thrive in dynamic, collaborative environments where technical precision meets creative problem-solving, always striving to build digital solutions that leave a meaningful and lasting impact."
    ],
    education: {
      degree: "Bachelor's degree, Informatics",
      university: "Universitas Gunadarma",
      period: "Aug 2022 - Present",
      gpa: "3.69"
    }
  },
  skills: {
    languages: ["Python", "Java", "JavaScript", "TypeScript", "PHP", "SQL", "HTML/CSS"],
    ai_ml: ["CNN", "Transfer Learning", "MobileNetV2", "EfficientNet", "RawNet3", "Gated ConvNeXt", "TensorFlow/Keras", "scikit-learn"],
    frameworks: ["Next.js", "Node.js", "Flask", "Streamlit", "Tailwind CSS", "Bootstrap"],
    data: ["pandas", "NumPy", "matplotlib", "seaborn", "Predictive Modeling"]
  },
  education_details: [
    {
      university: "Universitas Gunadarma",
      degree: "Bachelor's degree, Informatics",
      period: "Aug 2022 - Present",
      grade: "3.69",
      activities: "Former Vice Manager of R&D at HIMTI Gunadarma. Previously served as Vice Chair of Region 1 English Club by NovoClub and active member of Sxclntersummit. Served as Teaching Assistant for DGX AI Practicum. Led product development as Project Hustler at CompeteMate by GDGoC. Involved in tech competitions, innovation programs, and student empowerment initiatives.",
      skills: ["Python (Programming Language)", "HTML", "+18 more skills"],
      image: "/logogunadarma.png" 
    }
  ],
  projects: [
    {
      id: 1,
      title: "Robustness Analysis of GatedConvNext-based RawNet3 Architecture in Detecting Deepfake Voice Manipulation over Telephone Transmission Channels",
      category: "AI/ML",
      tech: ["Python", "RawNet3", "Gated ConvNeXt", "Streamlit"],
      desc: "Engineered foundational codebase from scratch. Partnered to integrate Gated ConvNeXt into RawNet3 for high-fidelity feature extraction. Deployed live interactive Streamlit dashboard.",
      year: "2026",
      type: "Research FGD - DGX",
      link: "https://rawnet3-aigeneratevoicedetection-49btyaj33ymc4q5ddw64hm.streamlit.app/",
      image: "/voicedetect.jpg" 
    },
    {
      id: 2,
      title: "FrameMatch - AI Eyewear",
      category: "AI/ML",
      tech: ["Python", "TensorFlow", "Flask", "Tailwind CSS"],
      desc: "Built AI-powered recommendation system using CNN with transfer learning to classify face shapes. Real-time inference with lightweight mobile-friendly interface.",
      year: "2025",
      github: "https://github.com/MuhFth/Eyeframe-Detector",
      image: "/eyeframe.png"
    },
    {
      id: 3,
      title: "MateStuff Marketplace",
      category: "Full-Stack",
      tech: ["Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
      desc: "An app developed as a dedicated platform for buying and selling preloved items. Focuses on a clean, modern interface and offers portability across multiple devices.",
      year: "2025",
      link: "https://mate-stuff.vercel.app/",
      image: "/matestuff.png"
    },
    {
      id: 4,
      title: "Comparative Analysis on Formula 1 Winner Prediction using Boosting Algorithms with Hyperparameter Tuning",
      category: "AI/ML",
      tech: ["Python", "scikit-learn", "Streamlit", "Railway", "Boosting"],
      desc: "Built race outcome prediction app using sector times. Decoupled architecture: Streamlit UI and prediction model served as independent API on Railway.",
      year: "2025",
      link: "https://f1-predictor-fgdm3.streamlit.app/",
      image: "/f1pred.jpeg" 
    },
    {
      id: 5,
      title: "CupsLibs Library System",
      category: "Full-Stack",
      tech: ["PHP", "MySQL", "JavaScript", "HTML/CSS", "Bootstrap"],
      desc: "Web-based library book lending system. Allows users to view a complete catalog, borrow books, and automatically implements return deadlines and late fees.",
      year: "2025",
      github: "https://github.com/MuhFth/eperpus-cupslibs",
      image: "/cupslibs.jpg" 
    },
    {
      id: 6,
      title: "Concrete Strength Predictor",
      category: "AI/ML",
      tech: ["Python", "Machine Learning", "Streamlit"],
      desc: "Interactive AI-powered web application deployed via Streamlit for predicting the compressive strength of concrete based on its mixture components.",
      year: "2025",
      link: "https://concretestrengthpredictor-dgxlab.streamlit.app/",
      image : "/concrete.png" 
    }
  ],
  experience: [
    {
      role: "High Performance Computing DGX  Assistant",
      company: "Universitas Gunadarma",
      period: "Sep 2025 - Present",
      bullets: [
        "Mentored undergraduate students in Deep Learning and HPC, actively troubleshooting complex technical obstacles to reinforce the practical application of theoretical frameworks.",
        "Spearheaded a dedicated Focus Group Discussion (FGD) project, successfully validating and presenting research methodologies to internal reviewers and faculty members.",
        "Accelerated academic knowledge transfer by translating intricate technical insights into comprehensive, publication-ready presentations."
      ],
      images: [
        "/hpcdgx1.jpeg", 
        "/HPCdgx2.jpeg",     
        "/certificatespeaker.jpg"      
      ]
    },
    {
      role: "Data Science Course Assistant",
      company: "Lembaga Pengembangan Komputerisasi Universitas Gunadarma",
      period: "Nov 2025 - Present",
      bullets: [
        "Elevated the technical readiness of 3rd and 4th-year cohorts by facilitating hands-on mastery of advanced Data Science and predictive modeling pipelines.",
        "Accelerated student success in end-to-end ML deployment by providing strategic guidance on data preprocessing, feature engineering, and model evaluation.",
        "Improved overall project quality by conducting rigorous code reviews and delivering actionable feedback to solve real-world data constraints."
      ],
      images: [
        "/DSCourse2.jpeg", 
        "/DsCourse3.jpeg",     
        "/sertifikatasisten.png"      
      ]
    },
    {
      role: "Staff - Vice Manager of Research & Development",
      company: "Himpunan Mahasiswa Teknik Informatika Universitas Gunadarma",
      period: "Aug 2023 - Jul 2025",
      bullets: [
        "Engineered data-driven organizational strategies by designing and analyzing comprehensive surveys—spanning 4-year talent trends and student satisfaction—to determine event themes and improve overall program effectiveness.",
        "Spearheaded B2B outreach initiatives to 100+ prospective companies, successfully pitching and securing 5 high-value Company Partners and 12 Media Partners for the Campus Hiring event.",
        "Oversaw cross-functional operations and led the Decoration & Documentation team, orchestrating event rundowns, designing key visual assets (including strategic digital campaigns), and managing on-site technical execution."
      ],
      images: [
        "/hIMTI1.jpeg", 
        "/himti2.jpeg",     
        "/himti3.jpeg"      
      ]
    },
    {
      role: " Project Lead - Autocare AI",
      company: "CompeteMate by GDGoC",
      period: "Feb 2025 - Apr 2025",
      bullets: [
        "Spearheaded the product vision and technical roadmap for an AI-driven health application, successfully aligning development with core market needs.",
        "Accelerated the product ideation cycle by seamlessly bridging cross-functional workflows between software engineering and UI/UX design teams."
      ],
      images: [
        "/autocare1.jpeg",
        "/autocare2.jpeg",
        "/sertifcompete.png"
      ]
    },
    {
      role: "Vice Head of English Club Region 1",
      company: "NOVO CLUB by ParagonCorp",
      period: "May 2024 - Dec 2024",
      bullets: [
        "Orchestrated high-impact workshops and cross-university networking programs, measurably improving professional English communication skills among students.",
        "Conceptualized and executed an exclusive 'English in the Business World' seminar by successfully pitching the initiative to corporate staff at the Paragon branch office, driving targeted professional development for 20 attendees."
      ],
      images: [
        "/novoclub1.jpeg",
        "/novoclub2.jpeg",
        "/novo3.png"
      ]
    },
    {
      role: "Community Contributor & Speaker",
      company: "PT. IDstar Cipta Teknologi (Techlent Community)",
      period: "Oct 2024 - Nov 2024",
      bullets: [
        "Empowered aspiring tech practitioners by translating complex machine learning concepts into actionable, real-world deployment strategies.",
        "Drove high audience engagement during live technical sessions, earning official recognition for accelerating the learning curve of community members."
      ],
      images: [
        "/certificate_DSML_MuhammadFattah.jpg",
        "idstar2.jpeg"
      ] 
    },
    {
      role: "Logistic Staff",
      company: "StudentXCEOs International Summit",
      period: "Aug 2025 - Mar 2026",
      bullets: [
        "Optimized the procurement lifecycle and managed comprehensive asset acquisition, ensuring 100% budget compliance for a large-scale international summit.",
        "Secured premium venue and technical partnerships through rigorous market analysis and vendor negotiations, maximizing event quality within strict financial constraints.",
        "Engineered resilient broadcasting architecture as the primary OBS Operator, guaranteeing flawless, zero-downtime live streaming for global attendees."
      ],
      images: [
        "/SxC3.jpeg", 
        "/Sxc2.jpeg",     
        "/SxC1.jpeg"      
      ]
    }
  ],
  // --- NEW: CERTIFICATES DATA ---
  certificates: [
    { title: "IBM Design Certification", issuer: "IBM", file: "/IBMDesign20250725-30-9irlc8.pdf" },
    { title: "Belajar Dasar Pemrograman", issuer: "Dicoding", file: "/Sertif Dicoding BP.pdf" },
    { title: "Belajar Dasar Visualisasi Data", issuer: "Dicoding", file: "/Sertif Dicoding VD.pdf" },
    { title: "Belajar Dasar AI", issuer: "Dicoding", file: "/Sertifikan AI_Dicoding.pdf" },
    { title: "DGX AI Practicum Assistant", issuer: "Universitas Gunadarma", file: "/Muhammad Fattah_SertifDGX20252026.pdf" },
    { title: "Training of Trainers (TOT)", issuer: "Universitas Gunadarma", file: "/TOTMuhammadFattah.pdf" },
    { title: "Gunadarma Institutional Certification", issuer: "Universitas Gunadarma", file: "/SertifGunadarma_MuhammadFattah.pdf" },
    { title: "Novo Club Batch 3 Participant", issuer: "Novo Club by ParagonCorp", file: "/Muhammad Fattah - Sertifikat Partisipasi Novo Club Batch 3.pdf" },
    { title: "Certificate of Achievement", issuer: "Professional Certification", file: "/muhammad_fattah_20260121_024857.pdf" }
  ] as Certificate[],
  
  testimonials: [
    {
      name: "Hanif Sayyid Taftazani",
      role: "HR Strategist & Analyst | Employer Branding | People Partner",
      relation: "", 
      image: "/hanif.jpg",
      paragraphs: [
        "Fattah showed a good level of dedication and collaboration during our time working together. He approached his role with responsibility and maintained open communication with the team.",
        "As part of a Data Science webinar collaboration, Fattah was able to relate his academic learning experience to Data Science topics in a relevant and thoughtful manner. His perspective was particularly helpful for participants who are still early in their learning journey.",
        "Fattah is a committed learner and a reliable team member who contributes positively to group collaboration."
      ]
    }
  ] as Testimonial[]
};

// --- LOGO DATA FOR SLIDER ---
const TECH_ROW_1 = [
  { name: 'Python', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'JavaScript', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
  { name: 'TypeScript', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
  { name: 'Java', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
  { name: 'PHP', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg' },
  { name: 'Next.js', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg', invert: true },
  { name: 'Node.js', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
  { name: 'Tailwind CSS', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'MySQL', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
  { name: 'Figma', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg' },
  { name: 'Google Colab', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecolab/googlecolab-original.svg' },
  { name: 'PostgreSQL', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { name: 'MongoDB', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' }
];

const TECH_ROW_2 = [
  { name: 'PyTorch', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg' },
  { name: 'TensorFlow', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg' },
  { name: 'scikit-learn', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/scikitlearn/scikitlearn-original.svg' },
  { name: 'Pandas', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg' },
  { name: 'NumPy', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg' },
  { name: 'Flask', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg', invert: true },
  { name: 'Streamlit', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/streamlit/streamlit-original.svg' },
  { name: 'CNN', icon: true },
  { name: 'MobileNetV2', icon: true },
  { name: 'RawNet3', icon: true },
  { name: 'Capcut', icon: true }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('All');
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle navbar styling & Web Title on load
  useEffect(() => {
    // Merubah Title Browser
    document.title = "My Portofolio";
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredProjects = activeTab === 'All' 
    ? PORTFOLIO_DATA.projects 
    : PORTFOLIO_DATA.projects.filter(p => p.category === activeTab);

  return (
    <div className="min-h-screen bg-[#030014] text-slate-200 font-sans selection:bg-fuchsia-500/30 selection:text-fuchsia-100 overflow-x-hidden relative">
      
      {/* --- SPECTACULAR ANIMATED BACKGROUND --- */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full mix-blend-screen filter blur-[150px] opacity-30 bg-fuchsia-600 animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[60%] rounded-full mix-blend-screen filter blur-[150px] opacity-20 bg-cyan-500 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[50%] rounded-full mix-blend-screen filter blur-[150px] opacity-30 bg-violet-600 animate-blob animation-delay-4000"></div>
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      {/* --- FLOATING GLASS NAVBAR --- */}
      <nav className={`fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-5xl z-50 transition-all duration-500 rounded-full border ${isScrolled ? 'bg-[#030014]/60 border-white/10 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.5)]' : 'bg-transparent border-transparent'} py-3 px-6 lg:px-8`}>
        <div className="flex justify-between items-center">
          
          {/* --- BEAUTIFUL NEW LOGO SECTION --- */}
          <div className="group flex items-center gap-2.5 cursor-pointer">
            {/* Monogram Icon Box */}
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-white/5 border border-white/10 overflow-hidden shadow-[0_0_15px_rgba(217,70,239,0.2)] group-hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] group-hover:border-cyan-500/50 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-600/20 to-cyan-600/20 opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
              <span className="font-black text-lg tracking-tighter text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-cyan-200 transition-all duration-300 z-10">
                MF
              </span>
            </div>
            {/* Stacked Name Display */}
            <div className="flex flex-col justify-center">
              <span className="text-base font-black tracking-tight text-white leading-none mb-0.5 group-hover:text-fuchsia-100 transition-colors">
                Muhammad
              </span>
              <span className="text-[10px] font-black tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400 leading-none">
                FATTAH
              </span>
            </div>
          </div>

          <div className="hidden lg:flex space-x-6 text-sm font-bold text-slate-300">
            <a href="#about" className="hover:text-fuchsia-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Expertise</a>
            <a href="#projects" className="hover:text-violet-400 transition-colors">Work</a>
            <a href="#education" className="hover:text-fuchsia-400 transition-colors">Education</a>
            <a href="#experience" className="hover:text-cyan-400 transition-colors">Timeline</a>
            <a href="#certificates" className="hover:text-fuchsia-400 transition-colors">Certificates</a>
          </div>
        </div>
      </nav>

      {/* Main Content Container (relative z-10 puts it above the background blobs) */}
      <main className="relative z-10 pt-32 pb-16 px-4 sm:px-6 max-w-6xl mx-auto flex flex-col gap-32">
        
        {/* --- HERO SECTION --- */}
        <section id="about" className="min-h-[85vh] flex flex-col justify-center relative">
          
          <div className="flex flex-wrap gap-3 mb-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-[0_0_15px_rgba(255,255,255,0.05)] w-fit">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399] animate-pulse"></span>
              <span className="text-xs font-bold tracking-wide text-slate-200">Available for Opportunities</span>
            </div>
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter text-white mb-8 animate-fade-in-up leading-[1.1]" style={{ animationDelay: '0.1s' }}>
            Bridging <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400 filter drop-shadow-[0_0_20px_rgba(217,70,239,0.3)]">
              Data Intelligence
            </span><br />
            with Scalable Web.
          </h1>
          
          <div className="relative p-6 md:p-10 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl max-w-4xl mb-10 animate-fade-in-up group hover:bg-white/10 transition-colors duration-500" style={{ animationDelay: '0.2s' }}>
            {/* Subtle glow on hover inside the card */}
            <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"></div>
            
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
              
              {/* --- PROFILE PICTURE PLACEHOLDER --- */}
              <div className="w-36 h-36 md:w-48 md:h-48 shrink-0 rounded-2xl overflow-hidden border-2 border-white/10 shadow-[0_0_30px_rgba(217,70,239,0.2)] bg-gradient-to-br from-white/5 to-white/10 relative group/pic flex items-center justify-center">
                {/* User Image (Error fixed to satisfy TypeScript) */}
                <img 
                  src={PORTFOLIO_DATA.personal.profileImage} 
                  alt="Profile" 
                  className="w-full h-full object-cover group-hover/pic:scale-110 transition-transform duration-700 relative z-10"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} 
                />
                {/* Fallback Icon if you haven't uploaded the image yet */}
                <ImageIcon size={40} className="text-white/20 absolute z-0" />
              </div>

              {/* Summary Text */}
              <div className="flex-1 mt-4 md:mt-0 flex flex-col justify-center">
                <h3 className="text-2xl md:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 mb-5 text-center md:text-left tracking-tight">
                  Crafting digital experiences through <br className="hidden lg:block"/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400">Logic & Creativity.</span>
                </h3>
                <div className="space-y-4 text-base md:text-lg text-slate-300/90 leading-relaxed font-medium text-center md:text-left">
                  {PORTFOLIO_DATA.personal.summary.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>

            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <a href="mailto:muhammadfth1408@gmail.com" className="flex items-center gap-2 bg-gradient-to-r from-fuchsia-600 to-violet-600 hover:from-fuchsia-500 hover:to-violet-500 text-white px-8 py-4 rounded-xl font-bold transition-all transform hover:-translate-y-1 shadow-[0_0_30px_rgba(168,85,247,0.4)]">
              <Mail size={20} /> Let's Connect
            </a>
            <a href={PORTFOLIO_DATA.personal.github} target="_blank" rel="noreferrer" className="p-4 bg-white/5 border border-white/10 rounded-xl hover:border-fuchsia-500/50 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(217,70,239,0.2)] transition-all text-slate-200 backdrop-blur-md">
              <GithubIcon size={24} />
            </a>
            <a href={PORTFOLIO_DATA.personal.linkedin} target="_blank" rel="noreferrer" className="p-4 bg-white/5 border border-white/10 rounded-xl hover:border-cyan-500/50 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all text-slate-200 backdrop-blur-md">
              <LinkedinIcon size={24} />
            </a>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-white/10 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
             <div className="flex items-start gap-4">
               <div className="p-3 bg-white/5 border border-white/10 backdrop-blur-md rounded-xl text-fuchsia-400 shadow-[0_0_15px_rgba(217,70,239,0.15)]"><Award size={24} /></div>
               <div>
                 <h3 className="font-bold text-white text-lg">GPA: {PORTFOLIO_DATA.personal.education.gpa}</h3>
                 <p className="text-sm text-slate-400 font-medium">{PORTFOLIO_DATA.personal.education.university}</p>
               </div>
             </div>
             <div className="flex items-start gap-4">
               <div className="p-3 bg-white/5 border border-white/10 backdrop-blur-md rounded-xl text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.15)]"><MapPin size={24} /></div>
               <div>
                 <h3 className="font-bold text-white text-lg">Location</h3>
                 <p className="text-sm text-slate-400 font-medium">{PORTFOLIO_DATA.personal.location}</p>
               </div>
             </div>
             <div className="flex items-start gap-4">
               <div className="p-3 bg-white/5 border border-white/10 backdrop-blur-md rounded-xl text-violet-400 shadow-[0_0_15px_rgba(139,92,246,0.15)]"><TerminalSquare size={24} /></div>
               <div>
                 <h3 className="font-bold text-white text-lg">HPC/DGX Assistant</h3>
                 <p className="text-sm text-slate-400 font-medium">Current Role</p>
               </div>
             </div>
          </div>
        </section>

        {/* --- SKILLS SECTION --- */}
        <section id="skills" className="relative">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 mb-4 flex justify-center items-center gap-3">
              <Code2 className="text-cyan-400 w-10 h-10" /> Tech Stacks
            </h2>
            <p className="text-slate-300 font-medium text-lg">A comprehensive stack spanning Web Architecture and Artificial Intelligence.</p>
          </div>
          
          <div className="relative flex flex-col gap-6 w-full max-w-full overflow-hidden mask-edges py-4">
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#030014] to-transparent z-10 pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#030014] to-transparent z-10 pointer-events-none"></div>

            <div className="flex w-max animate-marquee-left group hover:[animation-play-state:paused]">
              <div className="flex gap-6 pr-6">
                {[...TECH_ROW_1, ...TECH_ROW_1, ...TECH_ROW_1].map((skill, idx) => (
                  <LogoCard key={`row1-${idx}`} skill={skill} />
                ))}
              </div>
            </div>

            <div className="flex w-max animate-marquee-right group hover:[animation-play-state:paused]">
              <div className="flex gap-6 pr-6">
                {[...TECH_ROW_2, ...TECH_ROW_2, ...TECH_ROW_2].map((skill, idx) => (
                  <LogoCard key={`row2-${idx}`} skill={skill} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- PROJECTS SECTION --- */}
        <section id="projects" className="relative">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-500 mb-4">Featured Work</h2>
              <p className="text-slate-300 font-medium max-w-xl text-lg">A selection of my recent developments across machine learning research and full-stack web applications.</p>
            </div>
            
            <div className="flex p-1.5 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.3)]">
              {['All', 'AI/ML', 'Full-Stack'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-8 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                    activeTab === tab 
                    ? 'bg-gradient-to-r from-fuchsia-600 to-violet-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]' 
                    : 'text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <div 
                key={project.id} 
                className="group relative flex flex-col justify-between bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden hover:border-fuchsia-500/50 hover:shadow-[0_0_30px_rgba(217,70,239,0.15)] transition-all duration-500 hover:-translate-y-2"
                style={{ animation: `fadeIn 0.5s ease-out ${idx * 0.1}s both` }}
              >
                {/* Glow behind card */}
                <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/0 to-cyan-500/0 group-hover:from-fuchsia-500/10 group-hover:to-cyan-500/10 transition-all duration-500 pointer-events-none z-0"></div>

                {project.image && (
                  <div className="h-56 w-full overflow-hidden border-b border-white/10 relative z-10 shrink-0">
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700" />
                  </div>
                )}

                <div className="p-8 flex flex-col flex-1 relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <span className={`text-xs font-extrabold tracking-wider px-3 py-1.5 rounded-lg border ${project.category === 'AI/ML' ? 'bg-violet-500/10 border-violet-500/30 text-violet-300' : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-300'}`}>
                      {project.category}
                    </span>
                    <div className="flex gap-3 text-slate-400">
                      {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="p-2 bg-white/5 rounded-lg hover:text-white hover:bg-white/20 transition-all"><GithubIcon size={18} /></a>}
                      {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="p-2 bg-white/5 rounded-lg hover:text-white hover:bg-white/20 transition-all"><ExternalLink size={18} /></a>}
                    </div>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-fuchsia-400 group-hover:to-cyan-400 transition-all">{project.title}</h3>
                  <p className="text-slate-300 font-medium mb-8 leading-relaxed">{project.desc}</p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-white/10">
                    {project.tech.map(t => (
                      <span key={t} className="text-xs font-semibold text-slate-200 bg-white/10 border border-white/5 px-3 py-1.5 rounded-lg">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- EDUCATION SECTION --- */}
        <section id="education" className="relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500 mb-4 flex justify-center items-center gap-3">
              <GraduationCap className="text-emerald-400 w-10 h-10" /> Education
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            {PORTFOLIO_DATA.education_details.map((edu, idx) => (
              <div key={idx} className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row gap-10 items-start hover:bg-white/[0.05] hover:border-emerald-500/30 hover:shadow-[0_0_40px_rgba(52,211,153,0.1)] transition-all duration-500 group">
                
                <div className="w-full md:w-1/3 shrink-0 flex flex-col gap-5 border-b md:border-b-0 md:border-r border-white/10 pb-8 md:pb-0 md:pr-8">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-white/10 flex items-center justify-center text-emerald-400 mb-2 group-hover:scale-110 transition-transform duration-500">
                    {edu.image ? (
                      <img 
                        src={edu.image} 
                        alt={edu.university} 
                        className="w-full h-full object-cover" 
                        onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} 
                      />
                    ) : (
                      <BookOpen size={36} />
                    )}
                  </div>

                  <div>
                    <h3 className="text-2xl font-black text-white mb-2 leading-snug">{edu.university}</h3>
                    <p className="text-emerald-400 font-bold text-base mb-4">{edu.degree}</p>
                    <div className="flex flex-col gap-2 text-sm text-slate-300 font-medium">
                      <span className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg w-fit"><MapPin size={16} className="text-cyan-400"/> {edu.period}</span>
                      <span className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg w-fit text-white"><Award size={16} className="text-fuchsia-400"/> Grade: <span className="font-black text-fuchsia-400">{edu.grade}</span></span>
                    </div>
                  </div>
                </div>

                <div className="w-full md:w-2/3 flex flex-col justify-center">
                  <h4 className="text-sm font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-300 to-white mb-4 uppercase tracking-widest">Activities & Societies</h4>
                  <p className="text-slate-300 text-base leading-relaxed font-medium mb-8">
                    {edu.activities}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {edu.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="text-xs font-bold px-4 py-2 bg-white/5 text-slate-200 rounded-xl border border-white/10 shadow-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* --- EXPERIENCE SECTION --- */}
        <section id="experience" className="relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-4 flex justify-center items-center gap-3">
              <Layout className="text-cyan-400 w-10 h-10" /> Experience & Leadership
            </h2>
            <p className="text-slate-300 font-medium max-w-2xl mx-auto text-lg">
              A timeline of my professional roles, research assistantships, and organizational leadership.
            </p>
          </div>

          <div className="space-y-8 relative">
            {/* Glowing line running down the middle (desktop) or left (mobile) */}
            <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-fuchsia-500 via-cyan-500 to-violet-500 opacity-20 hidden lg:block rounded-full"></div>

            {PORTFOLIO_DATA.experience.map((exp, idx) => (
              <div 
                key={idx} 
                className="flex flex-col lg:flex-row gap-8 bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-8 hover:bg-white/[0.05] hover:border-cyan-500/30 hover:shadow-[0_0_40px_rgba(34,211,238,0.1)] transition-all duration-500 relative group"
              >
                
                <div className="flex-1 z-10">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-6 border-b border-white/10 pb-6">
                    <div>
                      {/* SWAPPED: Company is now the Main Heading, Role is the Subheading */}
                      <h3 className="text-3xl font-black text-white mb-2">{exp.company}</h3>
                      <p className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-400 font-bold text-lg">{exp.role}</p>
                    </div>
                    <span className="inline-block px-4 py-2 bg-gradient-to-r from-white/10 to-white/5 border border-white/10 text-white font-bold rounded-xl whitespace-nowrap shadow-inner">
                      {exp.period}
                    </span>
                  </div>
                  
                  <ul className="space-y-4">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-4 text-slate-300 font-medium text-base leading-relaxed">
                        <div className="mt-1.5 p-1 rounded-full bg-white/10 text-cyan-400">
                          <ChevronRight size={14} strokeWidth={3} />
                        </div>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="w-full lg:w-[40%] shrink-0 z-10">
                  <div className="grid grid-cols-2 gap-4 h-full">
                    {/* --- FRAME 1 (Besar - Atas) --- */}
                    <div className={`col-span-2 h-40 md:h-48 rounded-2xl overflow-hidden border-2 ${exp.images && exp.images[0] ? 'border-white/20' : 'border-dashed border-white/20'} bg-white/5 flex flex-col items-center justify-center text-slate-400 group/img relative shadow-[0_0_20px_rgba(0,0,0,0.3)]`}>
                      {exp.images && exp.images[0] ? (
                        <img src={exp.images[0]} alt="Event highlight 1" className="w-full h-full object-cover object-center group-hover/img:scale-110 transition-transform duration-700" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
                      ) : (
                        <>
                          <ImageIcon size={36} className="mb-3 opacity-50 group-hover/img:opacity-100 group-hover/img:scale-110 transition-all group-hover/img:text-fuchsia-400" />
                          <span className="text-sm font-bold uppercase tracking-widest group-hover/img:text-fuchsia-400 transition-colors">Event Photo</span>
                        </>
                      )}
                    </div>
                    
                    {/* --- FRAME 2 (Kecil - Kiri Bawah) --- */}
                    <div className={`h-28 md:h-36 rounded-2xl overflow-hidden border-2 ${exp.images && exp.images[1] ? 'border-white/20' : 'border-dashed border-white/20'} bg-white/5 flex flex-col items-center justify-center text-slate-400 group/img relative shadow-[0_0_15px_rgba(0,0,0,0.2)]`}>
                      {exp.images && exp.images[1] ? (
                        <img src={exp.images[1]} alt="Event highlight 2" className="w-full h-full object-cover object-center group-hover/img:scale-110 transition-transform duration-700" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
                      ) : (
                        <ImageIcon size={24} className="opacity-50 group-hover/img:opacity-100 group-hover/img:scale-110 transition-all group-hover/img:text-cyan-400" />
                      )}
                    </div>

                    {/* --- FRAME 3 (Kecil - Kanan Bawah) --- */}
                    <div className={`h-28 md:h-36 rounded-2xl overflow-hidden border-2 ${exp.images && exp.images[2] ? 'border-white/20' : 'border-dashed border-white/20'} bg-white/5 flex flex-col items-center justify-center text-slate-400 group/img relative shadow-[0_0_15px_rgba(0,0,0,0.2)]`}>
                      {exp.images && exp.images[2] ? (
                        <img src={exp.images[2]} alt="Event highlight 3" className="w-full h-full object-cover object-center group-hover/img:scale-110 transition-transform duration-700" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} />
                      ) : (
                        <ImageIcon size={24} className="opacity-50 group-hover/img:opacity-100 group-hover/img:scale-110 transition-all group-hover/img:text-violet-400" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- NEW: CERTIFICATES SECTION --- */}
        <section id="certificates" className="relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-500 mb-4 flex justify-center items-center gap-3">
              <ScrollText className="text-fuchsia-400 w-10 h-10" /> Licenses & Certifications
            </h2>
            <p className="text-slate-300 font-medium max-w-2xl mx-auto text-lg">
              A collection of my professional credentials and academic achievements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {PORTFOLIO_DATA.certificates.map((cert, idx) => (
              <a 
                key={idx}
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 p-6 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl hover:bg-white/[0.05] hover:border-cyan-500/40 hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="p-3 bg-white/5 rounded-xl text-cyan-400 group-hover:text-fuchsia-400 transition-colors shrink-0 z-10 border border-white/5">
                  <Award size={24} />
                </div>
                
                <div className="flex-1 z-10">
                  <h4 className="font-bold text-slate-100 group-hover:text-white mb-1 leading-snug line-clamp-2 transition-colors">
                    {cert.title}
                  </h4>
                  <p className="text-sm text-slate-400 font-medium">
                    {cert.issuer}
                  </p>
                </div>

                <div className="text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity z-10 group-hover:text-cyan-400">
                  <ExternalLink size={18} />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* --- FEEDBACK SECTION --- */}
        <section id="feedback" className="relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-purple-500 mb-4 flex justify-center items-center gap-3">
              <MessageSquare className="text-fuchsia-400 w-10 h-10" /> Professional Feedback
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 max-w-4xl mx-auto">
            {PORTFOLIO_DATA.testimonials.map((testimonial, idx) => (
              <div 
                key={idx} 
                className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-10 md:p-14 relative hover:bg-white/[0.05] hover:border-fuchsia-500/30 hover:shadow-[0_0_40px_rgba(217,70,239,0.1)] transition-all duration-500 overflow-hidden group"
              >
                <div className="absolute -top-10 -right-10 text-white/5 group-hover:text-fuchsia-500/10 transition-colors duration-700 pointer-events-none transform group-hover:scale-110 group-hover:rotate-12">
                  <Quote size={200} strokeWidth={1} />
                </div>
                
                <div className="relative z-10 mb-10 space-y-6">
                  {testimonial.paragraphs.map((para, pIdx) => (
                    <p key={pIdx} className="text-slate-200 text-lg md:text-xl font-medium leading-relaxed italic">
                      "{para}"
                    </p>
                  ))}
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-6 border-t border-white/10 pt-8 relative z-10">
                  {testimonial.image ? (
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name} 
                      className="w-16 h-16 rounded-2xl object-cover shrink-0 shadow-[0_0_20px_rgba(217,70,239,0.3)]" 
                      onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }} 
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-fuchsia-600 to-violet-600 flex items-center justify-center text-white font-black text-3xl shrink-0 shadow-[0_0_20px_rgba(217,70,239,0.3)]">
                      {testimonial.name.charAt(0)}
                    </div>
                  )}
                  <div>
                    <h4 className="font-black text-2xl text-white mb-1">{testimonial.name}</h4>
                    <p className="text-sm font-bold text-fuchsia-400 mb-1">{testimonial.role}</p>
                    {testimonial.relation && (
                      <p className="text-xs font-medium text-slate-400 px-3 py-1 bg-white/5 rounded-full w-fit border border-white/5">{testimonial.relation}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* --- COLLABORATE SECTION --- */}
        <section id="contact" className="py-20 relative overflow-hidden flex flex-col items-center justify-center text-center rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-md shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-t from-fuchsia-900/20 to-transparent pointer-events-none"></div>
          
          <h2 className="text-6xl md:text-8xl lg:text-[140px] font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-slate-800 tracking-tighter mb-8 z-10" style={{ lineHeight: '0.9' }}>
            LET'S <br/> COLLABORATE!
          </h2>
          
          <p className="text-slate-300 font-medium text-xl max-w-2xl mx-auto mb-12 z-10">
            Open for new opportunities, freelance projects, or a cup of coffee. Let's build something amazing together.
          </p>

          <div className="flex flex-wrap justify-center gap-6 z-10">
            <a href="mailto:muhammadfth1408@gmail.com" className="flex items-center gap-3 bg-white text-black hover:bg-slate-200 px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.4)]">
              <Mail size={24} /> Get in Touch
            </a>
            <a href={PORTFOLIO_DATA.personal.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 hover:border-white/40 px-10 py-5 rounded-2xl font-black text-lg transition-all transform hover:scale-105 shadow-xl">
              <LinkedinIcon size={24} /> LinkedIn
            </a>
          </div>
        </section>

      </main>

      {/* --- FOOTER --- */}
      <footer className="border-t border-white/10 bg-black/40 backdrop-blur-md py-10 relative z-10 mt-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 font-medium">
            © {new Date().getFullYear()} Muhammad Fattah. Built with React & Tailwind.
          </p>
          <div className="flex gap-6">
            <a href={PORTFOLIO_DATA.personal.linkedin} className="text-slate-400 hover:text-white transition-colors p-2 bg-white/5 rounded-full"><LinkedinIcon size={20} /></a>
            <a href={PORTFOLIO_DATA.personal.github} className="text-slate-400 hover:text-white transition-colors p-2 bg-white/5 rounded-full"><GithubIcon size={20} /></a>
          </div>
        </div>
      </footer>

      {/* --- CUSTOM CSS ANIMATIONS --- */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes marqueeLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        @keyframes marqueeRight {
          0% { transform: translateX(-33.33%); }
          100% { transform: translateX(0); }
        }
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 1s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .animate-marquee-left {
          animation: marqueeLeft 30s linear infinite;
        }
        .animate-marquee-right {
          animation: marqueeRight 30s linear infinite;
        }
        .animate-blob {
          animation: blob 15s infinite alternate ease-in-out;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .mask-edges {
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
      `}} />
    </div>
  );
}

// --- HELPER COMPONENT FOR LOGOS (TypeScript Fixes Applied) ---
interface SkillType {
  name: string;
  url?: string;
  icon?: boolean;
  invert?: boolean;
}

function LogoCard({ skill }: { skill: SkillType }) {
  return (
    <div className="flex items-center gap-4 px-8 py-5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-fuchsia-500/50 hover:shadow-[0_0_20px_rgba(217,70,239,0.2)] transition-all duration-300 cursor-pointer backdrop-blur-md min-w-fit group">
      {skill.icon ? (
        <BrainCircuit className="text-fuchsia-400 group-hover:scale-110 transition-transform" size={28} />
      ) : (
        <img 
          src={skill.url} 
          alt={skill.name} 
          className={`w-10 h-10 object-contain group-hover:scale-110 transition-transform ${skill.invert ? 'filter invert brightness-200' : ''}`} 
          loading="lazy"
        />
      )}
      <span className="font-bold text-white whitespace-nowrap text-lg">{skill.name}</span>
    </div>
  );
}