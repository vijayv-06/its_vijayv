import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Phone, Mail, Globe, Download, Calendar, Building, GraduationCap, Award, Code, Languages } from 'lucide-react';
import Cursor from './Cursor';
import ScrollToTop from '../ScrollToTop';   // ✅ Add this line
import { useState, useEffect} from 'react';


const Resume = () => {
const [isNavVisible, setIsNavVisible] = useState(true);
const [lastScrollY, setLastScrollY] = useState(0);

useEffect(() => {
        const handleScroll = () => {
          const currentScrollY = window.scrollY;
          if (currentScrollY > lastScrollY && currentScrollY > 100) {
            setIsNavVisible(false);
          } else {
            setIsNavVisible(true);
          }
          setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
      }, [lastScrollY]);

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
            href="https://drive.google.com/file/d/1rZRnwSFLA6hB4hOD-5xq0hGGxwJTl7US/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center bg-blue-600 hover:bg-blue-700 px-3 py-2 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
            <Download className="w-8 h-8 mr-2" />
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
            Aspiring Computer Engineer | Full Stack Developer with exposure to DevOps | AI Enthusiast
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 text-slate-600">
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-2 text-blue-600" />
              Chennai, TN
            </div>
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-2 text-blue-600" />
              +91 6374642974
            </div>
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-2 text-blue-600" />
              vijayvenkatesh841@gmail.com
            </div>
            <div className="flex items-center">
              <Globe className="w-4 h-4 mr-2 text-blue-600" />
              linkedin.com/in/vijay-v-73a7982a5
            </div>
          </div>
        </div>

        {/* Professional Summary */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b-2 border-blue-600 pb-2">
            Professional Summary
          </h2>
          <p className="text-slate-700  leading-relaxed">
            I am Passionate and results-driven Computer Science student with hands-on experience in
            full stack development and digital marketing, along with a growing foundation in AI. Eager
            to apply technical skills and leadership experience to create meaningful and innovative
            software solutions
          </p>
        </section>

        {/* Work Experience */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-blue-600 pb-2">
            Work Experience
          </h2>
          
          <div className="space-y-8">
            <div className="border-l-4 border-green-600 pl-6">
              <div className="flex flex-wrap items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-slate-800">Digital Marketing Intern → Team Lead</h3>
                <div className="flex items-center text-slate-600">
                  <Calendar className="w-4 h-4 mr-1" />
                  Jul 2024 - Sep 2024
                </div>
              </div>
              <div className="flex items-center mb-3 text-slate-600">
                <Building className="w-4 h-4 mr-2" />
                DNYX BUSINESS SOLUTIONS PVT, Chennai, TN
              </div>
              <ul className="text-slate-700 space-y-2 list-disc list-inside">
                <li>Started as an intern handling SEO optimization, keyword research, and digital campaigns.</li>
                <li>Promoted to Team Lead, where I guided a group of interns in executing social media marketing strategies.</li>
                <li>Tools: Google Analytics, Canva, SEO, Social Media Marketing.</li>
              </ul>
            </div> 

            <div className="border-l-4 border-yellow-600 pl-6">
              <div className="flex flex-wrap items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-slate-800">Microsoft Learn Student Ambassador</h3>
                <div className="flex items-center text-slate-600">
                  <Calendar className="w-4 h-4 mr-1" />
                  Aug 2025 – Present
                </div>
              </div>
              <div className="flex items-center mb-3 text-slate-600">
                <Building className="w-4 h-4 mr-2" />
                Microsoft, Remote, IN
              </div>
              <ul className="text-slate-700 space-y-2 list-disc list-inside">
                <li>Represented Microsoft at campus level by conducting workshops, coding sessions, and tech events.</li>
                <li>Helped students adopt Azure, GitHub, and other Microsoft technologies.</li>
                <li>Built a strong developer community and supported peers in learning modern tools.</li>
              </ul>
            </div>  

            <div className="border-l-4 border-red-600 pl-6">
              <div className="flex flex-wrap items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-slate-800">Campus Mantri (Ambassador)</h3>
                <div className="flex items-center text-slate-600">
                  <Calendar className="w-4 h-4 mr-1" />
                  Jun 2024 - Present
                </div>
              </div>
              <div className="flex items-center mb-3 text-slate-600">
                <Building className="w-4 h-4 mr-2" />
                GeeksforGeeks, Remote, IN
              </div>
              <ul className="text-slate-700 space-y-2 list-disc list-inside">
                <li>Acted as the bridge between GeeksforGeeks and campus students.</li>
                <li>Organized coding contests, webinars, and career guidance sessions.</li>
                <li>Promoted GeeksforGeeks learning resources and increased student participation by 40%.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-blue-600 pb-2">
            Education
          </h2>
          
  
            <div className="border-l-4 border-green-600 pl-6 ">
            <div className="flex flex-wrap items-center justify-between mb-2">
              <h3 className="text-xl font-bold text-slate-800">Bachelor of Engineering in Computer Science and Engineering</h3>
              <div className="flex items-center text-slate-600">
                <Calendar className="w-4 h-4 mr-1" />
                2023 - 2027
              </div>
            </div>
            <div className="flex items-center mb-3 text-slate-600">
              <GraduationCap className="w-4 h-4 mr-2" />
              Mohamed Sathak A. J. College of Engineering (MSAJCE), Anna University, IN
            </div>
            <p className="text-slate-700">
              Current GPA: 8.0 / 10<br></br>Innovation Ambassador (Coordinator), Institution’s Innovation Council (IIC) – Promoted innovation and entrepreneurship through workshops, hackathons, and mentoring sessions.
            </p>
           </div>
          
           <div className="border-l-4 border-red-600 pl-6 mt-9">
            <div className="flex flex-wrap items-center justify-between mb-2">
              <h3 className="text-xl font-bold text-slate-800">Higher Secondary Certificate (HSC) – Maths with Computer Science(A1)</h3>
              <div className="flex items-center text-slate-600">
                <Calendar className="w-4 h-4 mr-1" />
                2022 - 2023
              </div>
            </div>
            <div className="flex items-center mb-3 text-slate-600">
              <GraduationCap className="w-4 h-4 mr-2" />
              Sri Vivekanandha Matric Higher Secondary School, Vellore, TN
            </div>
            <p className="text-slate-700">
              Scored 75%<br></br>Gained strong foundation in Mathematics, Physics, and Computer Science, which helped build analytical and problem-solving skills for engineering studies
            </p>
           </div>


        </section>

        {/* Skills */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-blue-600 pb-2">
            Technical Skills
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-slate-800 mb-3 flex items-center">
                <Code className="w-4 h-4 mr-2 text-blue-600" />
                Programming Languages
              </h4>
              <div className="flex flex-wrap gap-2">
                {['JavaScript', 'TypeScript', 'Java', 'SQL', 'HTML', 'CSS'].map((skill) => (
                  <span key={skill} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-800 mb-3">Frameworks & Libraries</h4>
              <div className="flex flex-wrap gap-2">
                {['React', 'Tailwind CSS'].map((skill) => (
                  <span key={skill} className="bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-800 mb-3">Databases</h4>
              <div className="flex flex-wrap gap-2">
                {['MongoDB','MySQL'].map((skill) => (
                  <span key={skill} className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-800 mb-3">Tools & Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {['Git', 'Figma'].map((skill) => (
                  <span key={skill} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-blue-600 pb-2">
            Certifications
          </h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <Link to="/certificates" className="flex items-center p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-all duration-300 hover:shadow-md transform hover:-translate-y-1 group">
              <Award className="w-6 h-6 text-blue-600 mr-3" />
              <div>
                <h4 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">NPTEL Exam in Java Programming</h4>
                <p className="text-slate-600 text-sm">Java Programming - 2024</p>
              </div>
              <svg className="w-4 h-4 ml-auto text-slate-400 group-hover:text-blue-600 transition-all duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            
            <Link to="/certificates" className="flex items-center p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-all duration-300 hover:shadow-md transform hover:-translate-y-1 group">
              <Award className="w-6 h-6 text-teal-600 mr-3" />
              <div>
                <h4 className="font-bold text-slate-800 group-hover:text-teal-600 transition-colors">IoT Devices & Systems 540 hours</h4>
                <p className="text-slate-600 text-sm">Telecom Sector Skill Council - 2024</p>
              </div>
              <svg className="w-4 h-4 ml-auto text-slate-400 group-hover:text-teal-600 transition-all duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

        {/* Languages */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-blue-600 pb-2">
            Languages
          </h2>
          
          <div className="flex items-center space-x-8">
            <div className="flex items-center">
              <Languages className="w-4 h-4 text-blue-600 mr-2" />
              <span className="text-slate-700">Tamil (Native)</span>
            </div>
            <div className="flex items-center">
              <Languages className="w-4 h-4 text-teal-600 mr-2" />
              <span className="text-slate-700">English</span>
            </div>
          </div>
        </section>

        {/* Key Achievements */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-blue-600 pb-2">
            Key Achievements
          </h2>
          
          <ul className="text-slate-700 space-y-3">
            <li className="flex items-start">
              <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              🏅 NPTEL Gold Medalist in Business Communication
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              ✅ Passed NPTEL Exam in Java Programming
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              🎓 Successfully completed 40-hour Cybersecurity for Beginners course (TATA STRIVERS)
            </li>
            
          </ul>
        </section>
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b-2 border-blue-600 pb-2">
           🌍 Leadership Roles:
          </h2>
          <ul className="text-slate-700 space-y-3">
            <li className="flex items-start">
              <div className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              Campus Ambassador / Mantri – GeeksforGeeks
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              Microsoft Learn Student Ambassador
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
              Innovation Ambassador (Coordinator) – IIC Council at MSAJCE
            </li>
          </ul>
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