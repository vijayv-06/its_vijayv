import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import ScrollToTop from '../ScrollToTop';   // ✅ Add this line
import BackgroundAnimation from './BackgroundAnimation';

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  description: string;
  detailed_description: string;
  image_url: string;
  certificate_url: string;
  category: 'technical' | 'non-technical';
  issue_date: string;
  expiry_date?: string;
  skills: string[];
  credential_id?: string;
}



interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
}

const CERTIFICATES: Certificate[] = [
  {
    id: "1",
    title: "Introduction to Python",
    issuer: "IBM Career Education Program",
    description: "Completed a foundational course on Python programming.",
    detailed_description: "A beginner-friendly Python course powered by IBM Developer Skills Network covering programming basics, syntax, functions, and problem-solving techniques.",
    image_url: "https://drive.google.com/thumbnail?id=1phwvOH3CIkkKQG_yJz9nlkYh70f4Py6o&sz=w800",
    certificate_url: "https://drive.google.com/file/d/1phwvOH3CIkkKQG_yJz9nlkYh70f4Py6o/view",
    category: "technical",
    issue_date: "2024-03-14",
    skills: ["Python", "Programming", "Problem Solving"],
    credential_id: "CERT-001"
  },
  {
    id: "2",
    title: "Data Science Foundation",
    issuer: "Great Learning",
    description: "Completed foundation-level training in Data Science.",
    detailed_description: "Covered essential concepts in data science including data analysis, visualization, statistics, and real-world analytical workflows.",
    image_url: "https://drive.google.com/thumbnail?id=1OWIhygzAZW3G0FmQNsM-oYxwGpPaumTC&sz=w800",
    certificate_url: "https://drive.google.com/file/d/1OWIhygzAZW3G0FmQNsM-oYxwGpPaumTC/view",
    category: "technical",
    issue_date: "2024-09-01",
    skills: ["Data Science", "Statistics", "Data Analysis"],
    credential_id: "CERT-002"
  },
  {
    id: "3",
    title: "CSI Technical Event Participation",
    issuer: "Computer Society of India",
    description: "Participated in CSI Convention 2K25.",
    detailed_description: "Engaged in technical activities and events conducted during the CSI Convention 2K25 held from 21–23 April 2025.",
    image_url: "https://drive.google.com/thumbnail?id=1Cvc3jEufhXrl0glcN9scJkUAAse2COxH&sz=w800",
    certificate_url: "https://drive.google.com/file/d/1Cvc3jEufhXrl0glcN9scJkUAAse2COxH/view",
    category: "technical",
    issue_date: "2025-04-21",
    skills: ["Teamwork", "Technical Skills", "Collaboration"],
    credential_id: "CERT-003"
  },
  {
    id: "4",
    title: "Build With India – Certificate of Participation",
    issuer: "Google Build With India Initiative",
    description: "Recognized for top performance among 25,000 teams.",
    detailed_description: "Achieved a top-5,000 ranking in BuildWithIndia, demonstrating innovation and teamwork. Finale held at Google Office.",
    image_url: "https://drive.google.com/thumbnail?id=1C5VhbRUflbukg6GSBuUQpEnBmt34t8zb&sz=w800",
    certificate_url: "https://drive.google.com/file/d/1C5VhbRUflbukg6GSBuUQpEnBmt34t8zb/view",
    category: "technical",
    issue_date: "2024-01-01",
    skills: ["Teamwork", "Innovation", "Problem Solving"],
    credential_id: "CERT-004"
  },
  {
    id: "5",
    title: "Web Development Internship",
    issuer: "VaultofCodes",
    description: "Completed a 2-month internship in web development.",
    detailed_description: "Worked on real-world web development tasks involving HTML, CSS, JavaScript, and deployment practices.",
    image_url: "https://drive.google.com/thumbnail?id=1AkgW3ND3Ms_EbEm74SQdblgn3KtMRRVB&sz=w800",
    certificate_url: "https://drive.google.com/file/d/1AkgW3ND3Ms_EbEm74SQdblgn3KtMRRVB/view",
    category: "technical",
    issue_date: "2023-11-05",
    skills: ["HTML", "CSS", "JavaScript", "Web Development"],
    credential_id: "CERT-005"
  },
  {
    id: "6",
    title: "E-Summit 24 – Certificate of Appreciation",
    issuer: "Entrepreneurship Cell, IIT Madras",
    description: "Participated in the Teach For India workshop.",
    detailed_description: "Engaged in entrepreneurship and leadership development activities at E-Summit 2023–24 organized by IIT Madras.",
    image_url: "https://drive.google.com/thumbnail?id=1676LbD9ULBIQiIyF7xXNHcMx35pXzGZB&sz=w800",
    certificate_url: "https://drive.google.com/file/d/1676LbD9ULBIQiIyF7xXNHcMx35pXzGZB/view",
    category: "technical",
    issue_date: "2024-01-01",
    skills: ["Leadership", "Entrepreneurship", "Teamwork"],
    credential_id: "CERT-006"
  },
  {
    id: "7",
    title: "Telecom Technician – IoT Devices & Systems (540 hours)",
    issuer: "Telecom Sector Skill Council (NCVET)",
    description: "Completed 540-hour technical training.",
    detailed_description: "Training covered IoT devices, telecom systems, troubleshooting, and hands-on equipment handling.",
    image_url: "https://drive.google.com/thumbnail?id=1DeaiAA4Hq260CDbr0SN_FhvVLEGviYhF&sz=w800",
    certificate_url: "https://drive.google.com/file/d/1DeaiAA4Hq260CDbr0SN_FhvVLEGviYhF/view",
    category: "technical",
    issue_date: "2024-07-02",
    skills: ["IoT", "Telecom Systems", "Device Management"],
    credential_id: "CERT-007"
  },
  {  
    id: "8",
    title: "Java Programming Training",
    issuer: "VaultofCodes",
    description: "Completed 1-month Java training program.",
    detailed_description: "Covered core Java, OOP concepts, applications, and real-world development exercises.",
    image_url: "https://drive.google.com/thumbnail?id=16YU98CZRIkyBRcaQ1xj1Lryvg9Atcckm&sz=w800",
    certificate_url: "https://drive.google.com/file/d/16YU98CZRIkyBRcaQ1xj1Lryvg9Atcckm/view",
    category: "technical",
    issue_date: "2023-11-05",
    skills: ["Java", "OOP", "Problem Solving"],
    credential_id: "CERT-008"
  },
  {
    id: "9",
    title: "Online Internship – Multiplayer Gaming App",
    issuer: "Thermodyn Edutech",
    description: "Completed an internship developing multiplayer gaming applications.",
    detailed_description: "Worked on multi-user, multi-player gaming app development covering logic, UI, backend, and collaboration.",
    image_url: "https://drive.google.com/thumbnail?id=1J337Z2ldH3SVz8YM_E5zNV_fbFl5hmbC&sz=w800",
    certificate_url: "https://drive.google.com/file/d/1J337Z2ldH3SVz8YM_E5zNV_fbFl5hmbC/view",
    category: "technical",
    issue_date: "2025-01-27",
    skills: ["App Development", "Teamwork", "Backend Logic"],
    credential_id: "CERT-009"
  },
  {
    id: "10",
    title: "Cybersecurity for Beginners",
    issuer: "TATA Strives & Microsoft",
    description: "Completed 40-hour cybersecurity foundation course.",
    detailed_description: "Learned fundamentals of cybersecurity including threats, prevention, basics of networks, and security operations.",
    image_url: "https://drive.google.com/thumbnail?id=1aNKqzC5KFgTAYMcyv-IJUeZ0CuuhvhAN&sz=w800",
    certificate_url: "https://drive.google.com/file/d/1aNKqzC5KFgTAYMcyv-IJUeZ0CuuhvhAN/view",
    category: "technical",
    issue_date: "2024-11-15",
    skills: ["Cybersecurity", "Networking", "Security Basics"],
    credential_id: "CERT-010"
  },
  {
    id: "11",
    title: "On-the-Job Training – Telecom Technician IoT",
    issuer: "SVIOS Technologies & Mohamed Sathak Trust",
    description: "Completed OJT for IoT Telecom Technician role.",
    detailed_description: "Performed real-world tasks involving telecom IoT systems and device installation.",
    image_url: "https://drive.google.com/thumbnail?id=1QbdOkAfr7266U_0NOEBdC2f3988BIUA_&sz=w800",
    certificate_url: "https://drive.google.com/file/d/1QbdOkAfr7266U_0NOEBdC2f3988BIUA_/view",
    category: "technical",
    issue_date: "2024-04-17",
    skills: ["IoT", "Telecom", "Field Training"],
    credential_id: "CERT-011"
  },
  {
    id: "12",
    title: "Python 3.4.3 Training",
    issuer: "Spoken Tutorial Project – IIT Bombay",
    description: "Completed Python training under IIT Bombay initiative.",
    detailed_description: "Learned Python fundamentals including functions, loops, file handling, and scripting.",
    image_url: "https://drive.google.com/thumbnail?id=1ACBT8SuEwCKJyk7H0oM3HnCJH19MU3dK&sz=w800",
    certificate_url: "https://drive.google.com/file/d/1ACBT8SuEwCKJyk7H0oM3HnCJH19MU3dK/view",
    category: "technical",
    issue_date: "2024-06-01",
    skills: ["Python", "Scripting", "Programming"],
    credential_id: "CERT-012"
  },
  {
    id: "13",
    title: "Java Programming Internship",
    issuer: "VaultofCodes",
    description: "Completed 2-month internship in Java development.",
    detailed_description: "Worked on Java-based applications, OOP concepts, debugging, and technical project execution.",
    image_url: "https://drive.google.com/thumbnail?id=1NQW9wx1lmWUUbCYz11BVA7jUe41XHQcH&sz=w800",
    certificate_url: "https://drive.google.com/file/d/1NQW9wx1lmWUUbCYz11BVA7jUe41XHQcH/view",
    category: "technical",
    issue_date: "2023-11-05",
    skills: ["Java", "OOP", "Application Development"],
    credential_id: "CERT-013"
  },
  {
    id: "14",
    title: "Telecom Technician – IoT Devices (NSQF Level 4)",
    issuer: "Skill India",
    description: "Cleared assessment for Telecom Technician IoT Systems.",
    detailed_description: "Certified at NSQF Level 4 for IoT and telecom system management.",
    image_url: "https://drive.google.com/thumbnail?id=1fc9w__l9JCMr6C_ub5Z8ycHdMbr2ndC1&sz=w800",
    certificate_url: "https://drive.google.com/file/d/1fc9w__l9JCMr6C_ub5Z8ycHdMbr2ndC1/view",
    category: "technical",
    issue_date: "2024-01-01",
    skills: ["IoT", "Telecom Systems", "Device Handling"],
    credential_id: "CERT-014"
  },
  {
    id: "15",
    title: "Digital Marketing Internship",
    issuer: "DNYX Business Solutions",
    description: "Completed 3-month digital marketing internship.",
    detailed_description: "Worked on SEO, campaigns, social media, branding, and analytics tasks.",
    image_url: "https://drive.google.com/thumbnail?id=18urOODXANOsTEyTAatidrV1Rj17fTaip&sz=w800",
    certificate_url: "https://drive.google.com/file/d/18urOODXANOsTEyTAatidrV1Rj17fTaip/view",
    category: "technical",
    issue_date: "2024-07-01",
    skills: ["SEO", "Social Media", "Digital Marketing"],
    credential_id: "CERT-015"
  },
  {
    id: "16",
    title: "Microsoft Learn Student Ambassador",
    issuer: "Microsoft",
    description: "Recognized as Microsoft Learn Student Ambassador.",
    detailed_description: "Awarded for dedication, leadership, and contribution to the global student community.",
    image_url: "https://drive.google.com/thumbnail?id=1Wp1rchZ3F1OhYpDkP8IWJMUDYH3cnwQK&sz=w800",
    certificate_url: "https://drive.google.com/file/d/1Wp1rchZ3F1OhYpDkP8IWJMUDYH3cnwQK/view",
    category: "technical",
    issue_date: "2025-01-01",
    skills: ["Leadership", "Community Engagement"],
    credential_id: "CERT-016"
  },
  {
    id: "17",
    title: "Business Communication",
    issuer: "SWAYAM & Jain University",
    description: "Completed 3-credit course in Business Communication.",
    detailed_description: "Covered professional writing, presentations, workplace communication, and soft skills.",
    image_url: "https://drive.google.com/thumbnail?id=14MlVReCh_zEWThxJZyOh3zdgR_L7FP0K&sz=w800",
    certificate_url: "https://drive.google.com/file/d/14MlVReCh_zEWThxJZyOh3zdgR_L7FP0K/view",
    category: "non-technical",
    issue_date: "2024-05-26",
    skills: ["Communication", "Soft Skills", "Writing"],
    credential_id: "CERT-017"
  },
  {
    id: "18",
    title: "Innovation Ambassador – Advanced Level",
    issuer: "MoE's Innovation Cell & AICTE",
    description: "Completed Innovation Ambassador Advanced training.",
    detailed_description: "Advanced-level training covering innovation frameworks, design thinking, and entrepreneurship.",
    image_url: "https://drive.google.com/thumbnail?id=1C_rCPlrxGXkaLrsHmpG8QXFQ91-fWKV8&sz=w800",
    certificate_url: "https://drive.google.com/file/d/1C_rCPlrxGXkaLrsHmpG8QXFQ91-fWKV8/view",
    category: "non-technical",
    issue_date: "2024-01-01",
    skills: ["Innovation", "Leadership", "Entrepreneurship"],
    credential_id: "CERT-018"
  },
  {
    id: "19",
    title: "Innovation Ambassador – Foundation Level",
    issuer: "MoE's Innovation Cell & AICTE",
    description: "Completed Innovation Ambassador Foundation training.",
    detailed_description: "Foundation-level innovation training with 16 online sessions (30 contact hours).",
    image_url: "https://drive.google.com/thumbnail?id=19MsRDvhTzzlMFeCwQey6cCUxwqK7P0Et&sz=w800",
    certificate_url: "https://drive.google.com/file/d/19MsRDvhTzzlMFeCwQey6cCUxwqK7P0Et/view",
    category: "non-technical",
    issue_date: "2024-01-01",
    skills: ["Innovation", "Design Thinking", "Leadership"],
    credential_id: "CERT-019"
  },
  {
    id: "20",
    title: "Campus Mantri – GeeksforGeeks",
    issuer: "GeeksforGeeks",
    description: "Completed 1-year tenure as Campus Mantri.",
    detailed_description: "Handled technical events, workshops, and campus engagement initiatives for GeeksforGeeks.",
    image_url: "https://drive.google.com/thumbnail?id=1bmAl0px-Z0eTJ4tx3DKj2b1oyFcvRHBG&sz=w800",
    certificate_url: "https://drive.google.com/file/d/1bmAl0px-Z0eTJ4tx3DKj2b1oyFcvRHBG/view",
    category: "non-technical",
    issue_date: "2024-01-01",
    skills: ["Leadership", "Management", "Community Engagement"],
    credential_id: "CERT-020"
  },
  {
    id: "21",
    title: "Programming in Java – NPTEL",
    issuer: "NPTEL & IIT Kharagpur",
    description: "Completed NPTEL Java programming course.",
    detailed_description: "Covered OOP, Java foundations, coding assignments, and proctored exam.",
    image_url: "https://drive.google.com/thumbnail?id=18urOODXANOsTEyTAatidrV1Rj17fTaip&sz=w800",
    certificate_url: "https://drive.google.com/file/d/18urOODXANOsTEyTAatidrV1Rj17fTaip/view",
    category: "technical",
    issue_date: "2024-10-01",
    skills: ["Java", "OOP", "Coding"],
    credential_id: "CERT-021"
  },
  {
    id: "22",
    title: "Innovation Ambassador – Reskilling",
    issuer: "MoE's Innovation Cell & AICTE",
    description: "Completed Innovation Ambassador Reskilling training.",
    detailed_description: "Covered 21 sessions focusing on reskilling, innovation strategy, and leadership development.",
    image_url: "https://drive.google.com/thumbnail?id=1C_rCPlrxGXkaLrsHmpG8QXFQ91-fWKV8&sz=w800",
    certificate_url: "https://drive.google.com/file/d/1C_rCPlrxGXkaLrsHmpG8QXFQ91-fWKV8/view?usp=drive_link",
    category: "non-technical",
    issue_date: "2024-01-01",
    skills: ["Innovation", "Reskilling", "Leadership"],
    credential_id: "CERT-022"
  },
  {
    id: "23",
    title: "Java Training – VaultofCodes",
    issuer: "VaultofCodes",
    description: "1-month Java training program completed.",
    detailed_description: "Completed structured Java coursework involving core programming, problem solving, and application building.",
    image_url: "https://drive.google.com/thumbnail?id=16YU98CZRIkyBRcaQ1xj1Lryvg9Atcckm&sz=w800",
    certificate_url: "https://drive.google.com/file/d/16YU98CZRIkyBRcaQ1xj1Lryvg9Atcckm/view",
    category: "technical",
    issue_date: "2023-11-05",
    skills: ["Java", "Programming", "OOP"],
    credential_id: "CERT-023"
  }
];

export default function Certificate({ }: { onNavigateHome: () => void }) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'technical' | 'non-technical'>('all');
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [animateCount, setAnimateCount] = useState(false);
  const particleIdRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const lastScrollYRef = useRef(0);

  const filteredCertificates = selectedCategory === 'all'
    ? CERTIFICATES
    : CERTIFICATES.filter((cert) => cert.category === selectedCategory);

  const techCount = CERTIFICATES.filter((cert) => cert.category === 'technical').length;
  const nonTechCount = CERTIFICATES.filter((cert) => cert.category === 'non-technical').length;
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
    setAnimateCount(true);
    const timer = setTimeout(() => setAnimateCount(false), 600);
    return () => clearTimeout(timer);
  }, [selectedCategory]);

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-gradient-to-br bg-gray-900  cursor-none relative overflow-hidden"
      style={{ cursor: 'none' }}
    >
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        
       <BackgroundAnimation/> 
        {/* Parallax Background Layers */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(circle at 20% 50%, #00ff88 0%, transparent 50%), radial-gradient(circle at 80% 20%, #0066ff 0%, transparent 50%), radial-gradient(circle at 40% 80%, #ff0066 0%, transparent 50%)',
            transform: `translateY(${scrollY * 0.2}px) scale(1.1)`,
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
      <ScrollToTop />   {/* ✅ FIX — scrolls to top when route changes */}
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
                  <ArrowLeft className="w-7 h-7" />
                  <h1 className="text-2xl font-bold text-green-500 hover:text-blue-900">Back to Home</h1>
              </div>
            </button>
          </div>
        </div>
      </nav>

      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-950 mb-4">My Certifications</h2>
          <p className="text-gray-100 text-lg">
            Professional certifications and credentials demonstrating expertise and commitment to continuous learning
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div
            className={`bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500 transform transition-all duration-300 ${
              animateCount ? 'scale-105' : 'scale-100'
            }`}
          >
            <h3 className="text-gray-600 font-medium mb-2">Total Certificates</h3>
            <p className="text-4xl font-bold text-blue-600">
              {CERTIFICATES.length}
            </p>
          </div>

          <div
            className={`bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500 transform transition-all duration-300 cursor-pointer hover:shadow-lg ${
              selectedCategory === 'technical' ? 'ring-2 ring-green-500' : ''
            } ${animateCount && selectedCategory === 'technical' ? 'scale-105' : 'scale-100'}`}
            onClick={() => setSelectedCategory('technical')}
          >
            <h3 className="text-gray-600 font-medium mb-2">Technical</h3>
            <p className="text-4xl font-bold text-green-600">
              {techCount}
            </p>
          </div>

          <div
            className={`bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500 transform transition-all duration-300 cursor-pointer hover:shadow-lg ${
              selectedCategory === 'non-technical' ? 'ring-2 ring-purple-500' : ''
            } ${animateCount && selectedCategory === 'non-technical' ? 'scale-105' : 'scale-100'}`}
            onClick={() => setSelectedCategory('non-technical')}
          >
            <h3 className="text-gray-600 font-medium mb-2">Non-Technical</h3>
            <p className="text-4xl font-bold text-purple-600">
              {nonTechCount}
            </p>
          </div>
        </div>

        <div className="flex gap-3 mb-8">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-700 border border-gray-300 hover:border-gray-400'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setSelectedCategory('technical')}
            className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 ${
              selectedCategory === 'technical'
                ? 'bg-green-600 text-white shadow-lg'
                : 'bg-white text-gray-700 border border-gray-300 hover:border-gray-400'
            }`}
          >
            Technical
          </button>
          <button
            onClick={() => setSelectedCategory('non-technical')}
            className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 ${
              selectedCategory === 'non-technical'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'bg-white text-gray-700 border border-gray-300 hover:border-gray-400'
            }`}
          >
            Non-Technical
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCertificates.map((certificate, index) => (
            <div
              key={certificate.id}
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 animate-fadeInUp"
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100">
                <img
                  src={certificate.image_url}
                  alt={certificate.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-3 right-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold text-white ${
                      certificate.category === 'technical'
                        ? 'bg-green-600'
                        : 'bg-purple-600'
                    }`}
                  >
                    {certificate.category === 'technical' ? 'Technical' : 'Non-Tech'}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-500 transition-colors line-clamp-2">
                  {certificate.title}
                </h3>

                <p className="text-sm text-gray-600 mb-3">
                  {certificate.issuer}
                </p>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {certificate.description}
                </p>

                <div className="mb-4">
                  <p className="text-xs text-gray-500 font-medium mb-2">Issue Date: {certificate.issue_date}</p>
                  {certificate.expiry_date && (
                    <p className="text-xs text-gray-500 font-medium">Expires: {certificate.expiry_date}</p>
                  )}
                </div>

                {certificate.skills && certificate.skills.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {certificate.skills.slice(0, 3).map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded"
                      >
                        {skill}
                      </span>
                    ))}
                    {certificate.skills.length > 3 && (
                      <span className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded">
                        +{certificate.skills.length - 3}
                      </span>
                    )}
                  </div>
                )}

                <button
                  onClick={() => setSelectedCertificate(certificate)}
                  className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-900 hover:from-green-700 hover:to-green-500 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105"
                >
                  View Certificate
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredCertificates.length === 0 && (
          <div className="text-center py-12">
            <p className="text-2xl text-gray-600 font-semibold">No certificates found</p>
          </div>
        )}
      </div>

      {selectedCertificate && (
        <div className="fixed inset-0 bg-black/50 z-30 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 flex items-center justify-between p-6 rounded-t-2xl">
              <h2 className="text-3xl font-bold text-white">{selectedCertificate.title}</h2>
              <button
                onClick={() => setSelectedCertificate(null)}
                className="p-2 text-white hover:bg-white/20 rounded-lg transition-all"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8">
              <img
                src={selectedCertificate.image_url}
                alt={selectedCertificate.title}
                className="w-full h-64 object-cover rounded-xl mb-6"
              />

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Issued by</h3>
                <p className="text-gray-700 text-lg font-medium">{selectedCertificate.issuer}</p>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                <p className="text-gray-700 leading-relaxed">
                  {selectedCertificate.detailed_description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Dates</h3>
                  <p className="text-gray-700">Issued: {selectedCertificate.issue_date}</p>
                  {selectedCertificate.expiry_date && (
                    <p className="text-gray-700">Expires: {selectedCertificate.expiry_date}</p>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Type</h3>
                  <p className="text-gray-700 capitalize">
                    {selectedCertificate.category === 'technical' ? 'Technical' : 'Non-Technical'}
                  </p>
                  {selectedCertificate.credential_id && (
                    <p className="text-sm text-gray-500 mt-2">ID: {selectedCertificate.credential_id}</p>
                  )}
                </div>
              </div>

              {selectedCertificate.skills && selectedCertificate.skills.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCertificate.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-blue-100 text-blue-700 text-sm font-medium rounded-lg"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-4">
                <a
                  href={selectedCertificate.certificate_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-lg transition-all duration-200 text-center"
                >
                  View Full Certificate
                </a>
                <button
                  onClick={() => setSelectedCertificate(null)}
                  className="flex-1 px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold rounded-lg transition-all duration-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
