import  { useEffect, useState, useMemo } from 'react';
import Cursor from './pages/Cursor';
import Contact from './pages/Contact';
import Homes from './pages/Homes';
import { Footer } from './pages/Footer'
import Navbar from './pages/Navbar';
import BackgroundAnimation from './pages/BackgroundAnimation';
import profilePhoto from './public/vijay_home.jpg';



import { Github, Linkedin, Phone, Mail, ChevronDown, ExternalLink,  Code, BookOpen, GraduationCap, Trophy, Target } from 'lucide-react';


function App() {
  const [scrollY] = useState(0);
  const [, setActiveSection] = useState('home');
  const [, setMobileMenuOpen] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState('frontend');
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const [terminalStarted, setTerminalStarted] = useState(false);
  const [skillsAnimated, setSkillsAnimated] = useState(false);


  

  const terminalContent = useMemo(() => [
    'C:\\Users\\VijayV> About Me',
    '-------------------------',
    'Role: Front-End Focused Full-Stack Developer',
    'Skills: JavaScript, React.js, HTML5, CSS3, Node.js, Django, PostGIS...',
    'Additional: Web Dev Intern @ Frytbox | MLSA (Alpha Ambassador)',
    '',
    "Let's Connect: Chennai, India | +91 6374642974 | vijayvenkatesh841@gmail.com",
    'Portfolio: itsvijay.dev | GitHub: github.com/vijayv-06',
    'Open to Frontend Engineering internships and building developer-focused UIs.',
    '',
    'C:\\Users\\VijayV> _'
  ], []);
  const skillCategories = [
    {
      title: 'Frontend',
      skills: [
        { name: 'React.js', percentage: 90 },
        { name: 'HTML5', percentage: 95 },
        { name: 'CSS3', percentage: 92 },
        { name: 'JavaScript', percentage: 90 },
        { name: 'Bootstrap', percentage: 85 },
        { name: 'Figma', percentage: 82 }
      ]
    },
    {
      title: 'Backend',
      skills: [
        { name: 'Node.js', percentage: 82 },
        { name: 'Express.js', percentage: 80 },
        { name: 'Django', percentage: 78 },
        { name: 'REST APIs', percentage: 86 },
        { name: 'Socket.IO', percentage: 78 },
        { name: 'MongoDB', percentage: 80 },
        { name: 'PostgreSQL (Supabase)', percentage: 82 },
        { name: 'MySQL & PostGIS', percentage: 78 }
      ]
    },
    {
      title: 'Languages',
      skills: [
        { name: 'JavaScript', percentage: 90 },
        { name: 'Java', percentage: 85 },
        { name: 'Python', percentage: 80 },
        { name: 'SQL', percentage: 82 }
      ]
    },
    {
      title: 'Tools',
      skills: [
        { name: 'Git', percentage: 90 },
        { name: 'GitHub', percentage: 90 },
        { name: 'Linux', percentage: 78 },
        { name: 'Figma', percentage: 82 }
      ]
    }
  ];

  

  useEffect(() => {
    const handleSectionScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'certifications', 'resume'];
      const scrollPosition = window.scrollY + 200;

      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            
            // Start terminal animation when about section is reached
            if (section === 'about' && !terminalStarted) {
              setTerminalStarted(true);
            }
            // Start skills animation when skills section is reached
            if (section === 'skills' && !skillsAnimated) {
              setSkillsAnimated(true);
            }
            // Update scroll positions for new sections
            if (section === 'education') {
              // Education section specific animations can be added here
            }

          }
        }
      });
    };

    window.addEventListener('scroll', handleSectionScroll);
    return () => window.removeEventListener('scroll', handleSectionScroll);
  }, [terminalStarted, skillsAnimated]);

  // Terminal typing animation
  useEffect(() => {
    if (!terminalStarted) return;

    const typeNextCharacter = () => {
      if (currentLineIndex < terminalContent.length) {
        const currentLine = terminalContent[currentLineIndex];
        
        if (currentCharIndex < currentLine.length) {
          setTerminalLines(prev => {
            const newLines = [...prev];
            if (!newLines[currentLineIndex]) {
              newLines[currentLineIndex] = '';
            }
            newLines[currentLineIndex] = currentLine.substring(0, currentCharIndex + 1);
            return newLines;
          });
          setCurrentCharIndex(prev => prev + 1);
        } else {
          // Move to next line
          setCurrentLineIndex(prev => prev + 1);
          setCurrentCharIndex(0);
        }
      }
    };

    const typingSpeed = currentLineIndex === 0 ? 100 : 
                      currentLineIndex === 1 ? 50 : 
                      terminalContent[currentLineIndex]?.includes('C:\\Users\\VijayV>') ? 150 : 30;
    
    const timer = setTimeout(typeNextCharacter, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentLineIndex, currentCharIndex, terminalStarted, terminalContent]);
  
  // Cursor blinking effect
  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);
    return () => clearInterval(cursorTimer);
  }, []);
  

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="bg-gray-900 text-white overflow-x-hidden">
      <Cursor />
      <Navbar />
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
       <BackgroundAnimation/> 
        {/* Parallax Background Layers */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(circle at 20% 50%, #00ff88 0%, transparent 50%), radial-gradient(circle at 80% 20%, #0066ff 0%, transparent 50%), radial-gradient(circle at 40% 80%, #ff0066 0%, transparent 50%)',
            transform: `translateY(${scrollY * 0.1}px) scale(1.1)`,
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
              radial-gradient(circle at ${30 - scrollY * 0.008}% ${70 + scrollY * 0.003}%, rgba(0, 102, 255, 0.05) 0%, transparent 70%)
            `,
          }}
        />
      </div>
      {/* Hero Section */}
      <section id="home" className="min-h-screen relative overflow-hidden">
        {/* Content */}
        <div className="relative z-10 min-h-screen flex items-center">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Image and Social Media */}
            <div 
              className="flex flex-col items-center space-y-8"
              style={{
                transform: `translateY(${scrollY * 0.1}px)`,
              }}
            >
              <div className="relative group mt-10 sm:mt-4 md:mt-6 lg:mt-10 xl:mt-16">
                <div className="w-80 h-80 rounded-full bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 p-1 ">
                    <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 to-blue-500/10 rounded-full"></div>
                    {/* Profile Image */}
                      <img 
                        src={profilePhoto}
                        alt="Vijay V"
                        className="w-full h-full object-cover object-[35%_22%] rounded-full"
                      />
                    </div>
                </div>
                <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-green-400/10 to-blue-500/10 blur-2xl opacity-50"></div>
              </div>
              
              {/* Social Media Buttons */}
              <div className="flex space-x-6">
                <a
                  href="https://github.com/vijayv-06"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-14 h-14 bg-gray-800/50 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-700/70 hover:scale-125 hover:rotate-12 transition-all duration-500 group border border-gray-700/50 hover:border-green-400/50 hover:shadow-lg hover:shadow-green-400/25"
                >
                  <Github className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a
                  href="https://www.linkedin.com/in/vijay-v-73a7982a5/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-14 h-14 bg-gray-800/50 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-400 hover:text-blue-400 hover:bg-gray-700/70 hover:scale-125 hover:rotate-12 transition-all duration-500 group border border-gray-700/50 hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-400/25"
                >
                  <Linkedin className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a
                  href="tel:+916374642974"
                  aria-label="Phone"
                  className="w-14 h-14 bg-gray-800/50 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-400 hover:text-blue-300 hover:bg-gray-700/70 hover:scale-125 hover:rotate-12 transition-all duration-500 group border border-gray-700/50 hover:border-blue-300/50 hover:shadow-lg hover:shadow-blue-300/25"
                >
                  <Phone className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a
                  href="mailto:vijayvenkatesh841@gmail.com"
                  aria-label="Email"
                  className="w-14 h-14 bg-gray-800/50 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-400 hover:text-red-400 hover:bg-gray-700/70 hover:scale-125 hover:rotate-12 transition-all duration-500 group border border-gray-700/50 hover:border-red-400/50 hover:shadow-lg hover:shadow-red-400/25"
                >
                  <Mail className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                </a>
              </div>
            </div>

            {/* Right Side - Welcome Message */}
            <div 
              className="space-y-6"
              style={{
                transform: `translateY(${scrollY * -0.05}px)`,
              }}
            >
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 animate-pulse">
                    Hello, I'm Vijay V
                  </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed">
                  Computer Science undergraduate and front-end focused full-stack developer skilled in JavaScript, React.js, HTML5, and CSS3, with hands-on experience building web applications and integrating REST APIs.
                </p>
              </div>
              
              <div className="space-y-3">
                <h3 className="text-2xl font-semibold text-green-400">Front-End Focused Full-Stack Developer</h3>
                <div className="space-y-2">
                  <p className="text-gray-400 flex items-center">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 animate-pulse"></span>
                    Built and maintained a company website on the MERN stack
                  </p>
                  <p className="text-gray-400 flex items-center">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 animate-pulse"></span>
                    Developed a geospatial analytics dashboard with React.js, Django, and PostGIS
                  </p>
                  <p className="text-gray-400 flex items-center">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 animate-pulse"></span>
                    Microsoft Learn Student Ambassador (Alpha) leading AI & Azure workshops
                  </p>
                  <p className="text-gray-400 flex items-center">
                    <span className="w-2 h-2 bg-green-400 rounded-full mr-3 animate-pulse"></span>
                    Chennai, India • Seeking Frontend Engineering internships
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-8">
                <div className="flex flex-col sm:flex-row gap-4">
                  <button onClick={() => scrollToSection('homes')} className="px-8 py-3 bg-green-400 text-gray-900 rounded-full font-semibold hover:bg-green-300 hover:scale-105 transition-all duration-300 shadow-lg shadow-green-400/25 flex items-center justify-center space-x-2">
                    <span>View My Work</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                  <a onClick={() => scrollToSection('contact')} className="px-8 py-3 border border-green-400 text-green-400 rounded-full font-semibold hover:bg-green-400 hover:text-gray-900 hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
                    <span>Contact Me</span>
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
                
                <button
                  onClick={() => scrollToSection('about')}
                  className="flex items-center space-x-2 text-gray-400 hover:text-green-400 transition-all duration-300 group hover:scale-105 mt-6"
                >
                  <span>Discover More</span>
                  <ChevronDown className="w-5 h-5 group-hover:translate-y-1 group-hover:scale-110 transition-all duration-300 animate-bounce" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Transition Effect */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
          style={{
            background: `linear-gradient(to bottom, transparent, rgba(17, 24, 39, ${Math.min(scrollY / 300, 0.9)}))`,
          }}
        ></div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen py-20 relative">
        <div 
          className="max-w-4xl mx-auto px-6"
          style={{
            transform: `translateY(${Math.max(0, (scrollY - 800) * 0.1)}px)`,
          }}
        >
          <div className="mb-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">
              About Me
            </h2>
            <p className="text-xl text-gray-400">Getting to know the developer</p>
          </div>

          {/* Terminal Card */}
          <div className="bg-gray-800/30 backdrop-blur-xl rounded-lg border border-gray-700/50 shadow-2xl overflow-hidden transform hover:scale-[1.02] transition-all duration-500 hover:shadow-green-400/10">
            {/* Terminal Header */}
            <div className="bg-gray-700/50 backdrop-blur-sm px-4 py-3 flex items-center space-x-3 border-b border-gray-600/50">
              <div className="flex space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full hover:bg-red-400 transition-colors cursor-pointer"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full hover:bg-yellow-400 transition-colors cursor-pointer"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full hover:bg-green-400 transition-colors cursor-pointer"></div>
              </div>
              <div className="text-sm text-gray-300 font-mono">Terminal - VijayV</div>
            </div>

            {/* Terminal Content */}
            <div className="p-6 font-mono text-sm min-h-[400px]">
              <div className="space-y-2">
                {terminalLines.map((line, index) => {
                    if (typeof line !== "string") return null; // guard
                    return (
                      <div key={index} className="flex items-start">
                        {line.startsWith("C:\\Users\\VijayV>") ? (
                          <div className="flex items-center">
                            <span
                              className="text-green-400"
                              dangerouslySetInnerHTML={{ __html: line }}
                            ></span>
                            {index === terminalLines.length - 1 && showCursor && (
                              <div className="ml-1 w-2 h-5 bg-green-400 animate-pulse"></div>
                            )}
                          </div>
                        ) : line === "-------------------------" ? (
                          <span className="text-green-400 border-b border-gray-600">{line}</span>
                        ) : line.startsWith("Role:") ? (
                          <div>
                            <span className="text-blue-400">Role:</span>
                            <span className="ml-2 text-green-300">{line.substring(5)}</span>
                          </div>
                        ) : line.startsWith("Skills:") ? (
                          <div>
                            <span className="text-blue-400">Skills:</span>
                            <span className="ml-2 text-orange-300">{line.substring(7)}</span>
                          </div>
                        ) : line.startsWith("Additional:") ? (
                          <div>
                            <span className="text-blue-400">Additional:</span>
                            <span className="ml-2 text-purple-300">{line.substring(11)}</span>
                          </div>
                        ) : line.startsWith("Let's Connect:") ? (
                          <span className="text-yellow-300 font-semibold">{line}</span>
                        ) : line === "" ? (
                          <div className="h-4"></div>
                        ) : (
                          <span className="text-gray-300">{line}</span>
                        )}
                      </div>
                    );
                })}
              </div>
            </div>
          </div>

          {/* Additional Info Cards */}
          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="bg-gray-800/20 backdrop-blur-xl rounded-lg p-6 border border-gray-700/50 hover:border-green-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-400/10">
              <h3 className="text-xl font-semibold text-green-400 mb-4">Tech Stack</h3>
              <div className="space-y-3 text-gray-300 text-sm">
                <div className="flex justify-between gap-4">
                  <span>Languages</span>
                  <span className="text-blue-400 text-right">JavaScript, Java, Python, SQL</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Frontend</span>
                  <span className="text-green-300 text-right">React.js, HTML5, CSS3, Bootstrap, Figma</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Backend & APIs</span>
                  <span className="text-orange-400 text-right">Node.js, Express.js, Django, REST APIs, Socket.IO</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Databases & Tools</span>
                  <span className="text-purple-400 text-right">MongoDB, PostgreSQL (Supabase), MySQL, PostGIS, Git, Linux</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-800/20 backdrop-blur-xl rounded-lg p-6 border border-gray-700/50 hover:border-green-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-400/10">
              <h3 className="text-xl font-semibold text-green-400 mb-4">Experience</h3>
              <div className="space-y-3 text-gray-300 text-sm">
                <div>
                  <div className="font-semibold text-white">Web Development Intern</div>
                  <div className="text-gray-400">Frytbox Worldwide Logistics Pvt. Ltd. • Oct 2026 – Present</div>
                </div>
                <div>
                  <div className="font-semibold text-white">Microsoft Learn Student Ambassador (Alpha)</div>
                  <div className="text-gray-400">Microsoft • Jul 2025 – Present</div>
                </div>
                <div>
                  <div className="font-semibold text-white">Game Development Intern</div>
                  <div className="text-gray-400">Thermodyn Edutech • Jan 2025 – Feb 2025</div>
                </div>
                <div>
                  <div className="font-semibold text-white">Digital Marketing Intern (Team Lead)</div>
                  <div className="text-gray-400">DNYX & NainuStartups • Sep 2023 – May 2024</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-green-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Expertise</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Passionate about creating exceptional digital experiences with modern technologies
            </p>
          </div>

          {/* Skill Category Tabs */}
          <div className="flex justify-center mb-12 px-4">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-1.5 border border-gray-700 w-full max-w-2xl">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1">
                {['frontend', 'backend', 'languages', 'tools'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveSkillTab(tab)}
                    className={`px-4 py-2.5 rounded-xl font-medium transition-all duration-300 text-sm sm:text-base capitalize ${
                      activeSkillTab === tab
                        ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white shadow-lg'
                        : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:border-green-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-green-500/10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {skillCategories
                  .filter(category => category.title.toLowerCase() === activeSkillTab)
                  .map(category => 
                    category.skills.map((skill, index) => (
                      <div key={skill.name} className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-200 font-semibold">{skill.name}</span>
                          <span className="text-green-400 font-bold">{skill.percentage}%</span>
                        </div>
                        <div className="w-full bg-gray-700/50 rounded-full h-3 overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-green-400 to-blue-500 rounded-full transition-all duration-1000 ease-out"
                            style={{
                              width: skillsAnimated ? `${skill.percentage}%` : '0%',
                              transitionDelay: `${index * 100}ms`
                            }}
                          ></div>
                        </div>
                      </div>
                    ))
                  )}
              </div>
            </div>
          </div>

          {/* Additional Skills Info */}
          <div className="mt-16 text-center">
            <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-8 hover:border-green-500/50 transition-all duration-300">
              <h3 className="text-2xl font-bold text-green-400 mb-4">Continuous Learning</h3>
              <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed">
                I'm passionate about staying current with the latest technologies and best practices. 
                Always exploring new frameworks, tools, and methodologies to deliver cutting-edge solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 bg-gradient-to-br from-slate-900 via-indigo-900/30 to-purple-900/20 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          {/* Premium Animated Background */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-violet-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-blue-500/15 to-cyan-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          
          {/* Premium Geometric Patterns */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-10 left-20 w-32 h-32 border border-violet-400 rounded-lg rotate-45 animate-spin" style={{ animationDuration: '20s' }}></div>
            <div className="absolute bottom-32 right-32 w-24 h-24 border border-cyan-400 rounded-full animate-ping" style={{ animationDuration: '3s' }}></div>
            <div className="absolute top-1/3 right-20 w-16 h-16 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-lg rotate-12 animate-bounce" style={{ animationDuration: '4s' }}></div>
          </div>
          
          {/* Premium Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-indigo-900/5 to-purple-900/10"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              My Learning <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-400 to-fuchsia-400 animate-pulse">Journey</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto px-4">
              From foundational learning to specialized expertise in modern frameworks and technologies
            </p>
          </div>

          {/* Mobile-First Education Cards */}
          <div className="space-y-8">
            {/* College */}
            <div className="relative">
              <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-600/50 rounded-2xl p-6 hover:border-cyan-400/60 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 hover:scale-[1.02] group">
                {/* Premium Card Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-blue-500/0 to-indigo-500/0 group-hover:from-cyan-500/5 group-hover:via-blue-500/5 group-hover:to-indigo-500/5 rounded-2xl transition-all duration-500"></div>
                
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center transform hover:rotate-12 hover:scale-110 transition-all duration-500 shadow-lg shadow-cyan-500/30">
                      <BookOpen className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 relative">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-0">Bachelor of Engineering, Computer Science & Engineering</h3>
                      <span className="text-sm text-cyan-300 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 px-4 py-2 rounded-full w-fit border border-cyan-400/30 shadow-lg">Sep 2023 - Expected 2027</span>
                    </div>
                    <p className="text-cyan-300 text-sm font-medium mb-2">
                      Mohamed Sathak A. J. College of Engineering, Chennai • CGPA: 7.9
                    </p>
                    <p className="text-gray-300 mb-4 text-sm sm:text-base">
                      Pursuing B.E. in Computer Science and Engineering with hands-on experience in MERN stack web development, Django & PostGIS geospatial analytics, REST API integration, and strong CS fundamentals.
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                      {['DSA', 'OOP', 'DBMS', 'Operating Systems'].map((subject) => (
                        <span key={subject} className="text-xs bg-slate-700/60 text-slate-200 px-3 py-2 rounded-lg text-center border border-slate-600/40 hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all duration-300">
                          {subject}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                      <span className="text-sm text-cyan-400 font-medium">Currently Pursuing • CGPA 7.9</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>


            {/* High School */}
            <div className="relative">
              <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-600/50 rounded-2xl p-6 hover:border-violet-400/60 transition-all duration-500 hover:shadow-2xl hover:shadow-violet-500/20 hover:scale-[1.02] group">
                {/* Premium Card Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-violet-500/0 via-purple-500/0 to-fuchsia-500/0 group-hover:from-violet-500/5 group-hover:via-purple-500/5 group-hover:to-fuchsia-500/5 rounded-2xl transition-all duration-500"></div>
                
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500 rounded-2xl flex items-center justify-center transform hover:rotate-12 hover:scale-110 transition-all duration-500 shadow-lg shadow-violet-500/30">
                      <GraduationCap className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 relative">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-0">12th Grade, State Board</h3>
                      <span className="text-sm text-violet-300 bg-gradient-to-r from-violet-500/20 to-purple-500/20 px-4 py-2 rounded-full w-fit border border-violet-400/30 shadow-lg">Jun 2022 - May 2023</span>
                    </div>
                    <p className="text-violet-300 text-sm font-medium mb-2">
                      Sri Vivekananda Metric Higher Secondary School, Vellore • Score: 74%
                    </p>
                    <p className="text-gray-300 mb-4 text-sm sm:text-base">
                      Completed higher secondary education with a focus on Computer Science and Mathematics, 
                      building strong analytical and problem-solving foundations.
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                      {['Mathematics', 'Physics', 'Chemistry', 'Computer Science'].map((subject) => (
                        <span key={subject} className="text-xs bg-slate-700/60 text-slate-200 px-3 py-2 rounded-lg text-center border border-slate-600/40 hover:border-violet-400/50 hover:bg-violet-500/10 transition-all duration-300">
                          {subject}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                      <span className="text-sm text-emerald-400 font-medium">Completed Successfully • Score: 74%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            
            {/* Modern Frameworks & Continuous Learning */}
            <div className="relative">
              <div className="bg-slate-800/40 backdrop-blur-xl border border-slate-600/50 rounded-2xl p-6 hover:border-emerald-400/60 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/20 hover:scale-[1.02] group">
                {/* Premium Card Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-teal-500/0 to-green-500/0 group-hover:from-emerald-500/5 group-hover:via-teal-500/5 group-hover:to-green-500/5 rounded-2xl transition-all duration-500"></div>
                
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 via-teal-500 to-green-500 rounded-2xl flex items-center justify-center transform hover:rotate-12 hover:scale-110 transition-all duration-500 shadow-lg shadow-emerald-500/30">
                      <Code className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 relative">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-0">Modern Frameworks & Technologies</h3>
                      <span className="text-sm text-emerald-300 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 px-4 py-2 rounded-full w-fit border border-emerald-400/30 shadow-lg">Ongoing</span>
                    </div>
                    <p className="text-gray-300 mb-4 text-sm sm:text-base">
                      Building production web applications, real-time multiplayer systems, and geospatial dashboards through internships, hackathons, and industry certifications.
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
                      {['React.js', 'Node.js', 'Express.js', 'Django', 'PostgreSQL', 'PostGIS'].map((skill) => (
                        <span key={skill} className="text-xs bg-slate-700/60 text-slate-200 px-3 py-2 rounded-lg text-center border border-slate-600/40 hover:border-emerald-400/50 hover:bg-emerald-500/10 transition-all duration-300">
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                      <span className="text-sm text-emerald-400 font-medium">Mastering Modern Stack</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Education Stats - Mobile Responsive */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: <BookOpen className="w-6 h-6" />, value: '3+', label: 'Years of Study', color: 'violet', gradient: 'from-violet-500 to-purple-500' },
              { icon: <Code className="w-6 h-6" />, value: '15+', label: 'Technologies Used', color: 'cyan', gradient: 'from-cyan-500 to-blue-500' },
              { icon: <Trophy className="w-6 h-6" />, value: '10+', label: 'Projects Built', color: 'emerald', gradient: 'from-emerald-500 to-teal-500' },
              { icon: <Target className="w-6 h-6" />, value: '7.9', label: 'Current CGPA', color: 'fuchsia', gradient: 'from-fuchsia-500 to-pink-500' }
            ].map((stat, index) => (
              <div key={index} className={`bg-slate-800/40 backdrop-blur-xl border border-slate-600/50 rounded-xl p-6 text-center hover:border-${stat.color}-400/60 transition-all duration-500 hover:shadow-2xl hover:shadow-${stat.color}-500/25 hover:scale-105 group`}>
                {/* Premium Card Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br from-${stat.color}-500/0 to-${stat.color}-600/0 group-hover:from-${stat.color}-500/5 group-hover:to-${stat.color}-600/5 rounded-xl transition-all duration-500`}></div>
                
                <div className={`w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br ${stat.gradient} rounded-lg flex items-center justify-center mx-auto mb-3 shadow-lg shadow-${stat.color}-500/30 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">{stat.icon}</div>
                </div>
                <div className={`text-xl sm:text-2xl font-bold text-${stat.color}-400 mb-1 relative z-10`}>{stat.value}</div>
                <div className="text-slate-400 text-xs sm:text-sm relative z-10">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="homes">
        <Homes />
      </section>
      <section id="contact">
        <Contact />
      </section>
      <div className=" border-b border-blue-300"></div>
      <Footer />
    </div>
  );
};

export default App;