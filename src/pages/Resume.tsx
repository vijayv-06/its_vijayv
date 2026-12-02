import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, Mail, Globe, Download, Calendar, Building, GraduationCap, Award, Code, Github, Linkedin, FolderGit2 } from 'lucide-react';
import Cursor from './Cursor';
import ScrollToTop from '../ScrollToTop';
import { useState, useEffect, useRef } from 'react';


const Resume = () => {
const [isNavVisible, setIsNavVisible] = useState(true);
const lastScrollYRef = useRef(0);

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

  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      <ScrollToTop />   {/* ✅ FIX — scrolls to top when route changes */}

      <Cursor/>
      {/* Parallax Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-64 h-64 bg-gradient-to-br from-blue-400/10 to-teal-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-64 h-64 bg-gradient-to-br from-purple-400/10 to-orange-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>
      
      <nav className={`fixed top-0 left-0 right-0 z-50  transition-all duration-300 ${
        isNavVisible ? 'translate-y-0' : '-translate-y-full'
       }`}>
        
        <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 h-16 backdrop-blur-md bg-blue/80 dark:bg-gray-900/80 shadow-lg flex items-center justify-between">
          <div className="flex  items-center  justify-between w-full gap-4">
            <button
              onClick={() => window.location.href = '/'}
              className="py-2 text-gray-600 hover:text-gray-900 hover:bg-green-500 rounded-lg border border-black transition-all"
              aria-label="Back to home"
            >
              <div className="flex items-center gap-2">
                  <ArrowLeft className="w-7 h-7" />
                  <h1 className="text-1xl font-bold text-gray-950 hover:text-blue-900">Back to Home</h1>
              </div>
            </button>
            <a
              href="/vijay_res.pdf"
              download="Vijay_V_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-white bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
            >
              <Download className="w-5 h-5 mr-2" />
              Download PDF
            </a>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-8 pt-20 relative z-10">
        {/* Personal Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            VIJAY V
          </h1>
          <p className="text-xl text-slate-600 mb-6">
            Computer Science Undergraduate | Front-End Focused Full-Stack Developer
          </p>
          
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-slate-600">
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-2 text-blue-600" />
              Chennai, India
            </div>
            <a href="tel:+916374642974" className="flex items-center hover:text-blue-600 transition-colors">
              <Phone className="w-4 h-4 mr-2 text-blue-600" />
              +91 6374642974
            </a>
            <a href="mailto:vijayvenkatesh841@gmail.com" className="flex items-center hover:text-blue-600 transition-colors">
              <Mail className="w-4 h-4 mr-2 text-blue-600" />
              vijayvenkatesh841@gmail.com
            </a>
            <a href="https://itsvijay.dev" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-blue-600 transition-colors">
              <Globe className="w-4 h-4 mr-2 text-blue-600" />
              itsvijay.dev
            </a>
            <a href="https://www.linkedin.com/in/vijay-v-73a7982a5/" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-blue-600 transition-colors">
              <Linkedin className="w-4 h-4 mr-2 text-blue-600" />
              linkedin.com/in/vijay-v-73a7982a5
            </a>
            <a href="https://github.com/vijayv-06" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-blue-600 transition-colors">
              <Github className="w-4 h-4 mr-2 text-blue-600" />
              github.com/vijayv-06
            </a>
          </div>
        </div>

        {/* Professional Summary */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b-2 border-blue-600 pb-2">
            Professional Summary
          </h2>
          <p className="text-slate-700 leading-relaxed">
            Computer Science undergraduate and front-end focused full-stack developer skilled in JavaScript, React.js, HTML5, and CSS3, with hands-on experience building web applications and integrating REST APIs. Built and maintained a company website on the MERN stack and developed a geospatial analytics dashboard with React.js, Django, and PostGIS. Microsoft Learn Student Ambassador seeking a Frontend Engineering internship to build high-performance, developer-focused user interfaces.
          </p>
        </section>

        {/* Technical Skills */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-blue-600 pb-2">
            Technical Skills
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-slate-800 mb-3 flex items-center">
                <Code className="w-4 h-4 mr-2 text-blue-600" />
                Languages
              </h4>
              <div className="flex flex-wrap gap-2">
                {['JavaScript', 'Java', 'Python', 'SQL'].map((skill) => (
                  <span key={skill} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-800 mb-3">Frontend</h4>
              <div className="flex flex-wrap gap-2">
                {['React.js', 'HTML5', 'CSS3', 'Bootstrap', 'Figma'].map((skill) => (
                  <span key={skill} className="bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-slate-800 mb-3">Backend & APIs</h4>
              <div className="flex flex-wrap gap-2">
                {['Node.js', 'Express.js', 'Django', 'REST APIs', 'Socket.IO'].map((skill) => (
                  <span key={skill} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-800 mb-3">Databases</h4>
              <div className="flex flex-wrap gap-2">
                {['MongoDB', 'PostgreSQL (Supabase)', 'MySQL', 'PostGIS'].map((skill) => (
                  <span key={skill} className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-800 mb-3">Tools</h4>
              <div className="flex flex-wrap gap-2">
                {['Git', 'GitHub', 'Linux'].map((skill) => (
                  <span key={skill} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-slate-800 mb-3">Core Concepts</h4>
              <div className="flex flex-wrap gap-2">
                {['Data Structures & Algorithms', 'Object-Oriented Programming', 'DBMS', 'Operating Systems'].map((skill) => (
                  <span key={skill} className="bg-slate-100 text-slate-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-blue-600 pb-2">
            Experience
          </h2>
          
          <div className="space-y-8">
            <div className="border-l-4 border-blue-600 pl-6">
              <div className="flex flex-wrap items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-slate-800">Web Development Intern</h3>
                <div className="flex items-center text-slate-600">
                  <Calendar className="w-4 h-4 mr-1" />
                  Oct 2026 – Present
                </div>
              </div>
              <div className="flex items-center mb-3 text-slate-600">
                <Building className="w-4 h-4 mr-2" />
                Frytbox Worldwide Logistics Pvt. Ltd.
              </div>
              <ul className="text-slate-700 space-y-2 list-disc list-inside">
                <li>Designed and developed the company website from scratch using the MERN stack (MongoDB, Express.js, React.js, Node.js).</li>
                <li>Maintained and updated the website after launch, handling content changes and fixes.</li>
              </ul>
            </div>

            <div className="border-l-4 border-teal-600 pl-6">
              <div className="flex flex-wrap items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-slate-800">Game Development Intern</h3>
                <div className="flex items-center text-slate-600">
                  <Calendar className="w-4 h-4 mr-1" />
                  Jan 2025 – Feb 2025
                </div>
              </div>
              <div className="flex items-center mb-3 text-slate-600">
                <Building className="w-4 h-4 mr-2" />
                Thermodyn Edutech
              </div>
              <ul className="text-slate-700 space-y-2 list-disc list-inside">
                <li>Built Pixel Racer Mania, a real-time multiplayer racing game, using JavaScript, HTML5 Canvas, Node.js, and Socket.IO, with live synchronization, collision detection, AI-controlled cars, and a leaderboard.</li>
              </ul>
            </div>

            <div className="border-l-4 border-yellow-600 pl-6">
              <div className="flex flex-wrap items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-slate-800">Microsoft Learn Student Ambassador (Alpha Ambassador)</h3>
                <div className="flex items-center text-slate-600">
                  <Calendar className="w-4 h-4 mr-1" />
                  Jul 2025 – Present
                </div>
              </div>
              <div className="flex items-center mb-3 text-slate-600">
                <Building className="w-4 h-4 mr-2" />
                Microsoft
              </div>
              <ul className="text-slate-700 space-y-2 list-disc list-inside">
                <li>Organize and lead technical workshops and peer-learning sessions on AI, Azure, and developer technologies for student communities.</li>
                <li>Collaborate with fellow ambassadors to plan events and communicate technical concepts clearly to varied audiences.</li>
              </ul>
            </div>

            <div className="border-l-4 border-green-600 pl-6">
              <div className="flex flex-wrap items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-slate-800">Digital Marketing Intern</h3>
                <div className="flex items-center text-slate-600">
                  <Calendar className="w-4 h-4 mr-1" />
                  Sep 2023 – May 2024
                </div>
              </div>
              <div className="flex items-center mb-3 text-slate-600">
                <Building className="w-4 h-4 mr-2" />
                DNYX & NainuStartups
              </div>
              <ul className="text-slate-700 space-y-2 list-disc list-inside">
                <li>Managed SEO strategy and content planning; promoted to Team Lead for consistent performance and ownership.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-blue-600 pb-2">
            Projects
          </h2>

          <div className="space-y-6">
            <div className="border-l-4 border-indigo-600 pl-6">
              <div className="flex flex-wrap items-center justify-between mb-1">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <FolderGit2 className="w-4 h-4 text-indigo-600" />
                  LUMOS — Dual-Index Water Quality Analyzer
                </h3>
                <span className="text-sm text-slate-600">Sep 2025</span>
              </div>
              <p className="text-sm text-blue-700 font-medium mb-2">React.js, Django, PostGIS</p>
              <ul className="text-slate-700 space-y-1 list-disc list-inside">
                <li>Developed a full-stack web application using React.js and Django with a PostGIS-backed database to automate HMPI and MHEI computation per WHO and CGWB standards.</li>
                <li>Applied PCA and cluster analysis to detect contamination patterns and presented results through an interactive geospatial dashboard.</li>
              </ul>
            </div>

            <div className="border-l-4 border-emerald-600 pl-6">
              <div className="flex flex-wrap items-center justify-between mb-1">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <FolderGit2 className="w-4 h-4 text-emerald-600" />
                  MEDBAY — Assistive Medication Management & Smart Dispensing System
                </h3>
                <span className="text-sm text-slate-600">Jul 2026</span>
              </div>
              <p className="text-sm text-blue-700 font-medium mb-2">ESP32, REST API, Supabase</p>
              <ul className="text-slate-700 space-y-1 list-disc list-inside">
                <li>Built the mobile application for an accessibility-first medication platform (AI/OCR prescription parsing, scheduling, adherence tracking) in a 4-member team.</li>
                <li>Integrated REST APIs between the app, a Supabase (PostgreSQL) backend, and an ESP32 IoT dispenser for real-time schedule sync and time-stamped dose logging.</li>
              </ul>
            </div>

            <div className="border-l-4 border-purple-600 pl-6">
              <div className="flex flex-wrap items-center justify-between mb-1">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <FolderGit2 className="w-4 h-4 text-purple-600" />
                  Alzheimer's Disease Prediction using Machine Learning
                </h3>
                <span className="text-sm text-slate-600">Jun 2025</span>
              </div>
              <p className="text-sm text-blue-700 font-medium mb-2">Python, Streamlit, scikit-learn</p>
              <ul className="text-slate-700 space-y-1 list-disc list-inside">
                <li>Built a Streamlit web app to classify Alzheimer's stages from MRI-derived features using Random Forest and PCA, achieving 93% accuracy; code and model published on GitHub.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-blue-600 pb-2">
            Education
          </h2>
          
          <div className="border-l-4 border-green-600 pl-6">
            <div className="flex flex-wrap items-center justify-between mb-2">
              <h3 className="text-xl font-bold text-slate-800">Bachelor of Engineering, Computer Science and Engineering</h3>
              <div className="flex items-center text-slate-600">
                <Calendar className="w-4 h-4 mr-1" />
                Sep 2023 – Expected 2027
              </div>
            </div>
            <div className="flex items-center mb-2 text-slate-600">
              <GraduationCap className="w-4 h-4 mr-2" />
              Mohamed Sathak A. J. College of Engineering, Chennai
            </div>
            <p className="text-slate-700 font-medium">CGPA: 7.9</p>
          </div>
          
          <div className="border-l-4 border-red-600 pl-6 mt-8">
            <div className="flex flex-wrap items-center justify-between mb-2">
              <h3 className="text-xl font-bold text-slate-800">12th Grade, State Board</h3>
              <div className="flex items-center text-slate-600">
                <Calendar className="w-4 h-4 mr-1" />
                Jun 2022 – May 2023
              </div>
            </div>
            <div className="flex items-center mb-2 text-slate-600">
              <GraduationCap className="w-4 h-4 mr-2" />
              Sri Vivekananda Metric Higher Secondary School, Vellore
            </div>
            <p className="text-slate-700 font-medium">Score: 74%</p>
          </div>
        </section>

        {/* Certifications */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-blue-600 pb-2">
            Certifications
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <Link to="/certificates" className="flex items-center p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-all duration-300 hover:shadow-md transform hover:-translate-y-1 group">
              <Award className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">Programming in Java</h4>
                <p className="text-slate-600 text-sm">NPTEL (IIT Kharagpur)</p>
              </div>
              <svg className="w-4 h-4 ml-auto text-slate-400 group-hover:text-blue-600 transition-all duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            
            <Link to="/certificates" className="flex items-center p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-all duration-300 hover:shadow-md transform hover:-translate-y-1 group">
              <Award className="w-6 h-6 text-teal-600 mr-3 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-slate-800 group-hover:text-teal-600 transition-colors">Java Full Stack Development</h4>
                <p className="text-slate-600 text-sm">IBM Developer Skill Network</p>
              </div>
              <svg className="w-4 h-4 ml-auto text-slate-400 group-hover:text-teal-600 transition-all duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            <Link to="/certificates" className="flex items-center p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-all duration-300 hover:shadow-md transform hover:-translate-y-1 group">
              <Award className="w-6 h-6 text-indigo-600 mr-3 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">Introduction to Python</h4>
                <p className="text-slate-600 text-sm">IBM Career Education Program</p>
              </div>
              <svg className="w-4 h-4 ml-auto text-slate-400 group-hover:text-indigo-600 transition-all duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>

            <Link to="/certificates" className="flex items-center p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-all duration-300 hover:shadow-md transform hover:-translate-y-1 group">
              <Award className="w-6 h-6 text-purple-600 mr-3 flex-shrink-0" />
              <div>
                <h4 className="font-bold text-slate-800 group-hover:text-purple-600 transition-colors">Business Communication</h4>
                <p className="text-slate-600 text-sm">SWAYAM (JAIN University)</p>
              </div>
              <svg className="w-4 h-4 ml-auto text-slate-400 group-hover:text-purple-600 transition-all duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          
          <div className="mt-4 text-center">
            <Link to="/certificates" className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors">
              View All Certifications
              <svg className="w-4 h-4 ml-2 transition-transform hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <div className="text-center pt-8 border-t border-slate-200">
          <p className="text-slate-600">
            I hereby declare that the above-furnished information is true and correct to the best of my knowledge and belief.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Resume;