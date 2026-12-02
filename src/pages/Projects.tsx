import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, ArrowLeft, Github, X } from 'lucide-react';
import ScrollToTop from '../ScrollToTop';   // ✅ Add this line
import BackgroundAnimation from './BackgroundAnimation';

interface Project {
  id: string;
  title: string;
  description: string;
  detailed_description: string;
  image_url: string;
  is_featured: boolean;
  tags: string[];
  category: string;
  github_url: string;
  features: string[];
  technologies: string[];
}

interface ProjectsPageProps {
  onNavigateHome: () => void;
}

const PROJECTS: Project[] = [
  {
      id: '1',
      title: 'LUMOS — Dual-Index Water Quality Analyzer',
      description: 'Full-stack geospatial analytics dashboard automating HMPI and MHEI computation.',
      detailed_description: 'Developed a full-stack web application using React.js and Django with a PostGIS-backed database to automate HMPI and MHEI computation per WHO and CGWB standards. Applied PCA and cluster analysis to detect contamination patterns and presented results through an interactive geospatial dashboard.',
      image_url: 'https://geimshospital.com/wp-content/uploads/2025/03/aquA0LOI-Human-Metapneumovirus-HMPV-jpg-1024x512.webp',
      is_featured: true,
      tags: ['React.js', 'Django', 'PostGIS', 'PCA', 'Cluster Analysis'],
      category: 'AI & GIS',
      github_url: '',
      features: ['HMPI Automation', 'MHEI Automation', 'GIS Visualization', 'PCA Analysis', 'Cluster Mapping'],
      technologies: ['React.js', 'Django', 'PostgreSQL + PostGIS', 'Python', 'Machine Learning']
    },
    {
      id: '2',
      title: 'MEDBAY — Assistive Medication Management & Smart Dispensing System',
      description: 'Accessibility-first medication platform with AI/OCR prescription parsing and ESP32 IoT dispenser.',
      detailed_description: 'Built the mobile application for an accessibility-first medication platform (AI/OCR prescription parsing, scheduling, adherence tracking) in a 4-member team. Integrated REST APIs between the app, a Supabase (PostgreSQL) backend, and an ESP32 IoT dispenser for real-time schedule sync and time-stamped dose logging.',
      image_url: 'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=800',
      is_featured: true,
      tags: ['ESP32', 'REST API', 'Supabase', 'PostgreSQL', 'IoT'],
      category: 'IoT & Full-Stack',
      github_url: 'https://github.com/vijayv-06',
      features: ['AI/OCR Prescription Parsing', 'Adherence Tracking', 'REST API Sync', 'ESP32 Smart Dispenser', 'Time-Stamped Dose Logging'],
      technologies: ['ESP32', 'REST APIs', 'Supabase (PostgreSQL)', 'Mobile App']
    },
    {
      id: '3',
      title: 'Pixel Racer Mania — Multiplayer Car Racing Game',
      description: 'Real-time multiplayer racing game built during internship at Thermodyn Edutech.',
      detailed_description: 'Built Pixel Racer Mania, a real-time multiplayer racing game, using JavaScript, HTML5 Canvas, Node.js, and Socket.IO, with live synchronization, collision detection, AI-controlled cars, and a leaderboard.',
      image_url: 'https://img.utdstc.com/screen/4d8/978/4d89787cab30d6a3364c6cc440809eb0ef11365271dbfadd588f8b5a6b5109e0:600',
      is_featured: true,
      tags: ['JavaScript', 'Socket.IO', 'HTML5 Canvas', 'Node.js'],
      category: 'Game Development',
      github_url: 'https://github.com/vijayv-06/Pixce-Race',
      features: ['Real-Time Multiplayer', 'Collision Detection', 'AI-Controlled Cars', 'Live Leaderboard'],
      technologies: ['JavaScript', 'Node.js', 'Socket.IO', 'HTML5 Canvas']
    },
    {
      id: '4',
      title: 'Alzheimer’s Disease Prediction using Machine Learning',
      description: 'Streamlit web app classifying Alzheimer’s stages from MRI features with 93% accuracy.',
      detailed_description: 'Built a Streamlit web app to classify Alzheimer’s stages from MRI-derived features using Random Forest and PCA, achieving 93% accuracy; code and model published on GitHub.',
      image_url: 'https://images.pexels.com/photos/601170/pexels-photo-601170.jpeg?auto=compress&cs=tinysrgb&w=800',
      is_featured: true,
      tags: ['Python', 'Streamlit', 'scikit-learn', 'Random Forest', 'PCA'],
      category: 'AI & Health',
      github_url: 'https://github.com/vijayv-06/Alzheimer-Detection',
      features: ['Stage Classification', 'PCA Processing', '93% Accuracy Model', 'Streamlit UI'],
      technologies: ['Python', 'scikit-learn', 'Pandas', 'Streamlit']
    },
    {
      id: '5',
      title: 'Vijay Internship & Training Partner – Website',
      description: 'A responsive education and training website with forms and payment module.',
      detailed_description: 'A fully responsive training platform website built with HTML5, CSS3, and JavaScript. Includes a landing page, home page, interactive contact form, and payment section with JavaScript-based validation and alerts. Designed to work on all screen sizes with smooth responsive UI.',
      image_url: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800',
      is_featured: true,
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
      category: 'Web Development',
      github_url: '',
      features: ['Landing Page', 'Contact Form', 'Payment Page', 'Responsive Layout', 'Form Validation'],
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Media Queries']
    },
    {
      id: '6',
      title: 'SYZYG – Modern Responsive Web Application',
      description: 'A TypeScript, Vite, and Tailwind-based modern web UI project.',
      detailed_description: 'SYZYG is a responsive front-end application built using Node.js, Vite, TypeScript, and Tailwind CSS. The project focuses on scalable UI architecture, reusable components, and optimized build performance. It provides a clean modular structure ideal for production deployment.',
      image_url: 'https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=800',
      is_featured: true,
      tags: ['TypeScript', 'Vite', 'Tailwind CSS', 'Frontend'],
      category: 'Frontend Development',
      github_url: 'https://github.com/ram-2005/SYZYG',
      features: ['Responsive UI', 'Component Architecture', 'Optimized Builds'],
      technologies: ['TypeScript', 'Vite', 'Tailwind CSS', 'Node.js']
  },
];

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
}

export default function ProjectsPage({ }: ProjectsPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const particleIdRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const featuredProjects = PROJECTS.filter((p) => p.is_featured);
  const allProjects = PROJECTS;
  const [isNavVisible, setIsNavVisible] = useState(true);
  const lastScrollYRef = useRef(0);
  useEffect(() => {
    if (featuredProjects.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredProjects.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [featuredProjects.length]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      const newParticle: Particle = {
        id: particleIdRef.current++,
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 4 - 2,
        vy: (Math.random() - 0.5) * 4 + 2,
        life: 1,
        size: Math.random() * 4 + 2,
      };

      setParticles((prev) => [...prev, newParticle].slice(-50));
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const animationFrame = setInterval(() => {
      setParticles((prev) =>
        prev
          .map((particle) => ({
            ...particle,
            x: particle.x + particle.vx,
            y: particle.y + particle.vy,
            vy: particle.vy + 0.15,
            life: particle.life - 0.02,
          }))
          .filter((particle) => particle.life > 0)
      );
    }, 16);

    return () => clearInterval(animationFrame);
  }, []);
  useEffect(() => {
        let ticking = false;
        const handleScroll = () => {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(() => {
            const currentScrollY = window.scrollY;
            const shouldShow = !(currentScrollY > lastScrollYRef.current && currentScrollY > 100);
            setIsNavVisible((prev) => (prev === shouldShow ? prev : shouldShow));
            lastScrollYRef.current = currentScrollY;
            ticking = false;
          });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
      }, []);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? featuredProjects.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredProjects.length);
  };

  const currentProject = featuredProjects[currentIndex];

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-gradient-to-br  from-gray-900 to-gray-900 cursor-none relative overflow-hidden"
      style={{ cursor: 'none' }}
    >
    <ScrollToTop />   {/* ✅ FIX — scrolls to top when route changes */}
    {/* Animated Background */}
      <div className="fixed inset-0 z-0">
            
           <BackgroundAnimation/> 
            {/* Parallax Background Layers */}
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                background: 'radial-gradient(circle at 20% 50%, #00ff88 0%, transparent 50%), radial-gradient(circle at 80% 20%, #0066ff 0%, transparent 50%), radial-gradient(circle at 40% 80%, #ff0066 0%, transparent 50%)',
                transform: `translateY(${scrollY * 0.4}px) scale(1.1)`,
              }}
            />
            <div 
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `
                  linear-gradient(45deg, transparent 40%, rgba(0, 255, 136, 0.1) 50%, transparent 60%),
                  linear-gradient(-45deg, transparent 40%, rgba(0, 102, 255, 0.1) 50%, transparent 60%)
                `,
                transform: `translateY(${scrollY * 0.2}px) rotate(${scrollY * 0.01}deg)`,
              }}
            />
            <div 
              className="absolute inset-0"
              style={{
                background: `
                  radial-gradient(circle at ${50 + scrollY * 0.01}% ${50 + scrollY * 0.005}%, rgba(0, 255, 136, 0.05) 0%, transparent 70%),
                  radial-gradient(circle at ${50 - scrollY * 0.008}% ${70 + scrollY * 0.003}%, rgba(0, 102, 255, 0.05) 0%, transparent 70%)
                `,
              }}
            />
      </div> 
      <div className="fixed inset-0 pointer-events-none z-50">
        <svg
          className="absolute"
          width="24"
          height="32"
          style={{
            left: `${mousePos.x - 12}px`,
            top: `${mousePos.y - 16}px`,
          }}
          viewBox="0 0 24 32"
          fill="none"
        >
          <defs>
            <linearGradient id="rocketGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#fbbf24', stopOpacity: 1 }} />
              <stop offset="50%" style={{ stopColor: '#f97316', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#dc2626', stopOpacity: 1 }} />
            </linearGradient>
            <linearGradient id="tipGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#dbeafe', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#0284c7', stopOpacity: 1 }} />
            </linearGradient>
          </defs>

          <path
            d="M 12 0 L 14 8 L 18 8 L 15 12 L 16 18 L 12 15 L 8 18 L 9 12 L 6 8 L 10 8 Z"
            fill="url(#tipGradient)"
            stroke="#0284c7"
            strokeWidth="0.5"
          />

          <path
            d="M 12 8 L 14 8 L 14 24 L 10 24 L 10 8 Z"
            fill="url(#rocketGradient)"
            stroke="#b45309"
            strokeWidth="0.5"
          />

          <circle cx="12" cy="14" r="1.5" fill="#ffffff" opacity="0.7" />
          <circle cx="12" cy="18" r="1.5" fill="#ffffff" opacity="0.7" />

          <path d="M 8 24 L 6 32 L 8 28 Z" fill="#ef4444" />
          <path d="M 16 24 L 18 32 L 16 28 Z" fill="#ef4444" />
          <path d="M 10 24 L 8 31 L 10 27 Z" fill="#f97316" opacity="0.8" />
          <path d="M 14 24 L 16 31 L 14 27 Z" fill="#f97316" opacity="0.8" />

          <circle cx="12" cy="26" r="0.5" fill="#fbbf24" />
        </svg>

        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-gradient-to-br from-orange-400 to-red-500"
            style={{
              left: `${particle.x}px`,
              top: `${particle.y}px`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.life * 0.6,
              transform: 'translate(-50%, -50%)',
              boxShadow: `0 0 ${particle.size * 2}px rgba(249, 115, 22, ${particle.life * 0.8})`,
            }}
          />
        ))}
      </div>
      <nav className={`fixed top-0 left-0 right-0 z-50  transition-all duration-300 ${
        isNavVisible ? 'translate-y-0' : '-translate-y-full'
        }`}>
        
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 h-16 backdrop-blur-md bg-blue/80 dark:bg-gray-900/80 shadow-lg flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => window.location.href = '/'}
              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-green-500 rounded-lg border border-green-500 transition-all"
              aria-label="Back to home"
            >
              <div className="flex items-center gap-2">
                  <ArrowLeft className="w-7 h-7 " />
                  <h1 className="text-2xl font-bold text-green-500 hover:text-blue-900">Back to Home</h1>
              </div>
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-100 mb-4">My Projects</h1>
          <p className="text-xl text-gray-200 mb-6">
            Explore My latest work and innovations
          </p>
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-md">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-gray-700 font-semibold">
              Total Projects: {allProjects.length}
            </span>
          </div>
        </div>

        {featuredProjects.length > 0 && (
          <div className="mb-16">
            <div className="relative w-full bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 rounded-2xl overflow-hidden shadow-2xl">
              <div className="relative h-[500px] flex items-center">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out"
                  style={{
                    backgroundImage: `url(${currentProject.image_url})`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-12 w-full">
                  <div className="max-w-2xl">
                    <div className="inline-block px-4 py-1 bg-blue-500/20 backdrop-blur-sm border border-blue-400/30 rounded-full mb-4">
                      <span className="text-blue-300 text-sm font-semibold uppercase tracking-wider">
                        Featured Project
                      </span>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                      {currentProject.title}
                    </h2>

                    <p className="text-lg text-gray-200 mb-6 leading-relaxed">
                      {currentProject.description}
                    </p>

                    {currentProject.tags && currentProject.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {currentProject.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white text-sm font-medium rounded-lg border border-white/20"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <button  onClick={() => setSelectedProject(currentProject)} className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                      View Details
                    </button>
                  </div>
                </div>

                <button
                  onClick={goToPrevious}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full transition-all duration-300 hover:scale-110"
                  aria-label="Previous project"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <button
                  onClick={goToNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full transition-all duration-300 hover:scale-110"
                  aria-label="Next project"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                {featuredProjects.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'w-8 bg-blue-500'
                        : 'w-2 bg-white/40 hover:bg-white/60'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">All Projects</h2>
          <p className="text-gray-600">
            Discover all our innovative solutions and creative works
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors flex-1">
                    {project.title}
                  </h3>
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 flex-shrink-0"
                    aria-label="View on GitHub"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>

                {project.tags && project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {project.category && (
                  <div className="mb-4">
                    <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                )}

                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors group/btn"
                >
                  Learn More
                  <ExternalLink className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer className="bg-gray-800 border-t border-green-500 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-black">
            &copy; {new Date().getFullYear()} Projects Showcase. All rights reserved.
          </p>
        </div>
      </footer>

      {selectedProject && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 flex items-center justify-between p-6 rounded-t-2xl">
              <h2 className="text-3xl font-bold text-gray-900">{selectedProject.title}</h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8">
              <img
                src={selectedProject.image_url}
                alt={selectedProject.title}
                className="w-full h-80 object-cover rounded-xl mb-8"
              />

              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">About this project</h3>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {selectedProject.detailed_description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Features</h3>
                  <ul className="space-y-3">
                    {selectedProject.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="flex-shrink-0 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold mt-0.5">
                          ✓
                        </span>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-blue-100 text-blue-700 text-sm font-medium rounded-lg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Category</h3>
                <p className="text-gray-700">{selectedProject.category}</p>
              </div>

              <div className="flex gap-4">
                <a
                  href={selectedProject.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg transition-all duration-200"
                >
                  <Github className="w-5 h-5" />
                  View on GitHub
                </a>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="flex-1 px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold rounded-lg transition-all duration-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
