import { useState, useEffect, useRef } from 'react';
import { Home, User, Wrench, GraduationCap, FileText, Menu, X } from 'lucide-react';

const navItems = [
  { id: 'home', label: 'Home', icon: Home, href: '#home' },
  { id: 'about', label: 'About Me', icon: User, href: '#about' },
  { id: 'skills', label: 'Skills', icon: Wrench, href: '#skills' },
  { id: 'education', label: 'Education', icon: GraduationCap, href: '#education' },
  { id: 'homes', label: 'Resume', icon: FileText, href: '#homes' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [, setIsMobile] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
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

  return (
    <>
      {/* DESKTOP NAV */}
      <nav className={`fixed top-0 left-0 right-0 z-50 hidden md:block transition-all duration-300 ${
        isNavVisible ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <div className="backdrop-blur-md bg-blue/80 dark:bg-gray-900/80 shadow-lg">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <ul className="flex items-center justify-center space-x-8">

              {navItems.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => {
                        setActiveSection(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`group relative flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                        activeSection === item.id
                          ? 'text-blue-500 dark:text-blue-900'
                          : 'text-green-500 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-500'
                      }`}
                    >
                      <Icon size={20} className="transition-transform duration-300 group-hover:scale-110" />
                      <span className="font-medium">{item.label}</span>

                      {activeSection === item.id && (
                        <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full shadow-lg shadow-blue-500/50"></span>
                      )}

                      <span className="absolute inset-0 rounded-lg bg-blue-900/10 scale-0 group-hover:scale-100 transition-transform duration-300 -z-10"></span>
                    </a>
                  </li>
                );
              })}

            </ul>
          </div>
        </div>
      </nav>

      {/* MOBILE NAV */}
      <div className="md:hidden">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-16 h-16 rounded-full backdrop-blur-xl bg-gradient-to-br from-green-500 via-blue-500 to-green-900 shadow-2xl shadow-blue-500/40 flex items-center justify-center transition-all duration-300 ${
            isMobileMenuOpen ? 'rotate-90 scale-110' : 'hover:scale-110'
          }`}
        >
          {isMobileMenuOpen ? (
            <X size={40} className="text-white" />
          ) : (
            <Menu size={28} className="text-white" />
          )}
        </button>

        {isMobileMenuOpen && (
          <>
            <div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            ></div>

            <div className="fixed bottom-32 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-4">
              {navItems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      setActiveSection(item.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className="group"
                    style={{
                      animation: `slideUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.08}s both`,
                    }}
                  >
                    <div
                      className={`relative flex flex-row items-center gap-3 px-4 py-3 rounded-full backdrop-blur-xl transition-all duration-300 ${
                        activeSection === item.id ? 'scale-105' : ''
                      }`}
                    >
                      <div
                        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
                          activeSection === item.id
                            ? 'bg-gradient-to-br from-blue-500 to-purple-500 shadow-blue-500/50'
                            : 'bg-red/90 dark:bg-gray-800/90 shadow-gray-300 dark:shadow-gray-700 group-hover:shadow-blue-500/40 group-hover:bg-gradient-to-br group-hover:from-blue-500 group-hover:to-purple-500'
                        }`}
                      >
                        <Icon
                          size={30}
                          className={`transition-colors duration-300 ${
                            activeSection === item.id
                              ? 'text-blue-100'
                              : 'text-green-500 dark:text-gray-300 group-hover:text-white'
                          }`}
                        />
                      </div>

                      <span
                        className={`font-semibold whitespace-nowrap transition-all duration-300 ${
                          activeSection === item.id
                            ? 'text-blue-600 dark:text-blue-400'
                            : 'text-gray-100 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </>
        )}
      </div>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.8);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </>
  );
}
