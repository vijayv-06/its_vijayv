import { useState, useRef, useEffect } from 'react';
import { ThumbsUp, MessageCircle, Repeat2, Send, MoreHorizontal, Image, Video, FileText, ChevronLeft, ChevronRight, Award, X, MapPin, Briefcase, Users, Link as LinkIcon } from 'lucide-react';
import ScrollToTop from '../ScrollToTop';
interface Post {
  id: string;
  author: { name: string; title: string; avatar: string; connections: string };
  content: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
  timestamp: string;
  isLiked: boolean;
  isExpanded?: boolean;
}

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  credentialId?: string;
}

const MOCK_POSTS: Post[] = [
      {
        id: '1',
        author: {
          name: 'Vijay V',
          title: 'Microsoft Learn Student Ambassador | Full Stack Developer',
          avatar: 'https://drive.google.com/thumbnail?id=1OqMFteGkdtv6L-ZTPUsUc9adKNyXHO1z&sz=w500',
          connections: '500+ connections'
        },
        content: 'Excited to announce my upcoming workshop! 💻 “Code. Commit. Collaborate. — A Beginner’s Guide to Git & GitHub”. This hands-on session is designed to help students understand version control, collaboration, and open-source contribution using Git and GitHub — tools used by developers worldwide, including at Microsoft. 📅 Date: 13/11/2025 | 📍 Venue: MSAJCE – Cisco 105. Looking forward to connecting with passionate learners and helping them take their first step into collaborative software development. 💪 #MicrosoftLearn #MSFTStudentAmbassadors #GitHub #Git #CodingWorkshop #VersionControl',
        image: 'https://drive.google.com/thumbnail?id=1Dzr_epr-dLlXoY573F3I5heLKPUdOO8h&sz=w800',
        likes: 30,
        comments: 10,
        shares: 10,
        timestamp: '',
        isLiked: false,
        isExpanded: false
      },
      {
        id: '2',
        author: {
          name: 'Vijay V',
          title: 'Microsoft Learn Student Ambassador',
          avatar: 'https://drive.google.com/thumbnail?id=1OqMFteGkdtv6L-ZTPUsUc9adKNyXHO1z&sz=w500',
          connections: '500+ connections'
        },
        content: 'I’m delighted to announce that I’ve officially joined as a Microsoft Learn Student Ambassador (MLSA)! 🚀 This opportunity allows me to explore Microsoft technologies, build and share knowledge with peers, empower the student community through workshops, and develop technical and leadership skills. Becoming part of this global student network is a big step in my journey, and I’m excited to learn, grow, and contribute. 💡 #MicrosoftLearn #MLSA #StudentAmbassador #TechCommunity',
        image: 'https://drive.google.com/thumbnail?id=1IKKH5b_bj3UdTxuikwOUveisnYkKJUp5&sz=w800',
        likes: 160,
        comments: 50,
        shares: 20,
        timestamp: '',
        isLiked: false,
        isExpanded: false
      },
      {
        id: '3',
        author: {
          name: 'Vijay V',
          title: 'AIML Student | Aspiring AI Engineer',
          avatar: 'https://drive.google.com/thumbnail?id=1OqMFteGkdtv6L-ZTPUsUc9adKNyXHO1z&sz=w500',
          connections: '500+ connections'
        },
        content: 'My First AIML Project: Predicting Alzheimer’s Disease 🧠 I’m excited to share the completion of my first AI & ML project focused on early diagnosis using MRI brain volume features. Achieved 93% accuracy using Random Forest, along with SVM and Logistic Regression. Built an interactive Streamlit app and learned end-to-end ML workflows, preprocessing, PCA, deployment, and healthcare AI applications. Special thanks to my faculty mentor for the guidance. This marks the beginning of my journey into AI for healthcare. Let’s connect and collaborate! #AIML #MachineLearning #HealthcareAI #Python #Streamlit',
        image: 'https://drive.google.com/thumbnail?id=1kesWFqcjqhLTH_hcFleFAX12oKqrgpsA&sz=w800',
        likes: 30,
        comments: 10,
        shares: 10,
        timestamp: '',
        isLiked: false,
        isExpanded: false
      },
      {
        id: '4',
        author: {
          name: 'Vijay V',
          title: 'Campus Mantri – GeeksforGeeks',
          avatar: 'https://drive.google.com/thumbnail?id=1OqMFteGkdtv6L-ZTPUsUc9adKNyXHO1z&sz=w500',
          connections: '500+ connections'
        },
        content: 'Thrilled to receive a Campus Mantri T-shirt and hoodie from GeeksforGeeks for my performance in a task! ✨ Grateful to GeeksforGeeks, CEO Sandeep Jain sir, and my mentors for their constant guidance. As a Campus Mantri at Mohamed Sathak A.J. College of Engineering, I got the opportunity to interact with juniors and peers. Special thanks to our Principal sir and HOD for their great support. #GeeksforGeeks #CampusMantri #Gratitude #TechCommunity',
        image: 'https://drive.google.com/thumbnail?id=1YzxXo3zjNa5mjidhItl8gLAZsG0YgbDC&sz=w800',
        likes: 0,
        comments: 0,
        shares: 0,
        timestamp: '',
        isLiked: false,
        isExpanded: false
      }
    ];


const FEATURED_POSTS = [

       {
          title: 'Microsoft Learn Student Ambassador | 2025',
          date: 'Jun 01, 2025',
          image: 'https://drive.google.com/thumbnail?id=1Wp1rchZ3F1OhYpDkP8IWJMUDYH3cnwQK&sz=w800',
          reactions: 100,
          comments: 20
        },
        {
          title: 'NPTEL 🏅 in Business Communication',
          date: 'May 26, 2024',
          image: 'https://drive.google.com/thumbnail?id=14MlVReCh_zEWThxJZyOh3zdgR_L7FP0K&sz=w800',
          reactions: 200,
          comments: 15
        },
        {
          title: 'IIC Innovation Ambassador',
          date: 'Mar 03, 2025',
          image: 'https://lh3.googleusercontent.com/d/1Z9xvNC1ZTE_zi2aw4YuEEsi0wxVP7ABB=w800',
          reactions: 300,
          comments: 20
        },
        {
          title: 'NPTEL Java Programming Exam',
          date: 'Nov 27, 2025',
          image: 'https://drive.google.com/thumbnail?id=19JND_YvDf8kmiNKJhfWUhdqKnB8gGkVU&sz=w800',
          reactions: 500,
          comments: 40
        },
        {
          title: 'GeeksforGeeks Campus Ambassador',
          date: 'Jul 23, 2024',
          image: 'https://drive.google.com/thumbnail?id=1wkuheLe63v7MMr3696HfG4H1vsZnFV2O&sz=w800',
          reactions: 250,
          comments: 35
        }
    ];

const CERTIFICATES: Certificate[] = [
        {
          id: '1',
          title: 'Introduction to Python',
          issuer: 'IBM Career Education Program',
          date: 'Mar 2024',
          image: 'https://drive.google.com/thumbnail?id=1phwvOH3CIkkKQG_yJz9nlkYh70f4Py6o&sz=w800',
          credentialId: 'CERT-001'
        },
        {
          id: '2',
          title: 'Data Science Foundation',
          issuer: 'Great Learning',
          date: 'Sep 2024',
          image: 'https://drive.google.com/thumbnail?id=1OWIhygzAZW3G0FmQNsM-oYxwGpPaumTC&sz=w800',
          credentialId: 'CERT-002'
        },
        {
          id: '3',
          title: 'CSI Technical Event Participation',
          issuer: 'Computer Society of India',
          date: 'Apr 2025',
          image: 'https://drive.google.com/thumbnail?id=1Cvc3jEufhXrl0glcN9scJkUAAse2COxH&sz=w800',
          credentialId: 'CERT-003'
        },
        {
          id: '4',
          title: 'Build With India – Participation',
          issuer: 'Google Build With India',
          date: 'Jan 2024',
          image: 'https://drive.google.com/thumbnail?id=1C5VhbRUflbukg6GSBuUQpEnBmt34t8zb&sz=w800',
          credentialId: 'CERT-004'
        },
        {
          id: '5',
          title: 'Web Development Internship',
          issuer: 'VaultofCodes',
          date: 'Nov 2023',
          image: 'https://drive.google.com/thumbnail?id=1AkgW3ND3Ms_EbEm74SQdblgn3KtMRRVB&sz=w800',
          credentialId: 'CERT-005'
        },
        {
          id: '6',
          title: 'E-Summit 24 – Appreciation',
          issuer: 'E-Cell, IIT Madras',
          date: 'Jan 2024',
          image: 'https://drive.google.com/thumbnail?id=1676LbD9ULBIQiIyF7xXNHcMx35pXzGZB&sz=w800',
          credentialId: 'CERT-006'
        },
        {
          id: '7',
          title: 'Telecom Technician – IoT Devices & Systems',
          issuer: 'Telecom Sector Skill Council',
          date: 'Jul 2024',
          image: 'https://drive.google.com/thumbnail?id=1DeaiAA4Hq260CDbr0SN_FhvVLEGviYhF&sz=w800',
          credentialId: 'CERT-007'
        },
        {
          id: '8',
          title: 'Java Programming Training',
          issuer: 'VaultofCodes',
          date: 'Nov 2023',
          image: 'https://drive.google.com/thumbnail?id=16YU98CZRIkyBRcaQ1xj1Lryvg9Atcckm&sz=w800',
          credentialId: 'CERT-008'
        },
        {
          id: '9',
          title: 'Multiplayer Gaming App Internship',
          issuer: 'Thermodyn Edutech',
          date: 'Jan 2025',
          image: 'https://drive.google.com/thumbnail?id=1J337Z2ldH3SVz8YM_E5zNV_fbFl5hmbC&sz=w800',
          credentialId: 'CERT-009'
        },
        {
          id: '10',
          title: 'Cybersecurity for Beginners',
          issuer: 'TATA Strives & Microsoft',
          date: 'Nov 2024',
          image: 'https://drive.google.com/thumbnail?id=1aNKqzC5KFgTAYMcyv-IJUeZ0CuuhvhAN&sz=w800',
          credentialId: 'CERT-010'
        },
        {
          id: '11',
          title: 'OJT – Telecom Technician IoT',
          issuer: 'SVIOS Technologies',
          date: 'Apr 2024',
          image: 'https://drive.google.com/thumbnail?id=1QbdOkAfr7266U_0NOEBdC2f3988BIUA_&sz=w800',
          credentialId: 'CERT-011'
        },
        {
          id: '12',
          title: 'Python 3.4.3 Training',
          issuer: 'Spoken Tutorial – IIT Bombay',
          date: 'Jun 2024',
          image: 'https://drive.google.com/thumbnail?id=1ACBT8SuEwCKJyk7H0oM3HnCJH19MU3dK&sz=w800',
          credentialId: 'CERT-012'
        },
        {
          id: '13',
          title: 'Java Programming Internship',
          issuer: 'VaultofCodes',
          date: 'Nov 2023',
          image: 'https://drive.google.com/thumbnail?id=1NQW9wx1lmWUUbCYz11BVA7jUe41XHQcH&sz=w800',
          credentialId: 'CERT-013'
        },
        {
          id: '14',
          title: 'Telecom Technician – IoT Devices (NSQF L4)',
          issuer: 'Skill India',
          date: 'Jan 2024',
          image: 'https://drive.google.com/thumbnail?id=1fc9w__l9JCMr6C_ub5Z8ycHdMbr2ndC1&sz=w800',
          credentialId: 'CERT-014'
        },
        {
          id: '15',
          title: 'Digital Marketing Internship',
          issuer: 'DNYX Business Solutions',
          date: 'Jul 2024',
          image: 'https://drive.google.com/thumbnail?id=18urOODXANOsTEyTAatidrV1Rj17fTaip&sz=w800',
          credentialId: 'CERT-015'
        },
        {
          id: '16',
          title: 'Microsoft Learn Student Ambassador',
          issuer: 'Microsoft',
          date: 'Jan 2025',
          image: 'https://drive.google.com/thumbnail?id=1Wp1rchZ3F1OhYpDkP8IWJMUDYH3cnwQK&sz=w800',
          credentialId: 'CERT-016'
        },
        {
          id: '17',
          title: 'Business Communication',
          issuer: 'SWAYAM & Jain University',
          date: 'May 2024',
          image: 'https://drive.google.com/thumbnail?id=14MlVReCh_zEWThxJZyOh3zdgR_L7FP0K&sz=w800',
          credentialId: 'CERT-017'
        },
        {
          id: '18',
          title: 'Innovation Ambassador – Advanced',
          issuer: 'MoE & AICTE',
          date: 'Jan 2024',
          image: 'https://drive.google.com/thumbnail?id=1C_rCPlrxGXkaLrsHmpG8QXFQ91-fWKV8&sz=w800',
          credentialId: 'CERT-018'
        },
        {
          id: '19',
          title: 'Innovation Ambassador – Foundation',
          issuer: 'MoE & AICTE',
          date: 'Jan 2024',
          image: 'https://drive.google.com/thumbnail?id=19MsRDvhTzzlMFeCwQey6cCUxwqK7P0Et&sz=w800',
          credentialId: 'CERT-019'
        },
        {
          id: '20',
          title: 'Campus Mantri',
          issuer: 'GeeksforGeeks',
          date: 'Jan 2024',
          image: 'https://drive.google.com/thumbnail?id=1bmAl0px-Z0eTJ4tx3DKj2b1oyFcvRHBG&sz=w800',
          credentialId: 'CERT-020'
        },
        {
          id: '21',
          title: 'Programming in Java',
          issuer: 'NPTEL & IIT Kharagpur',
          date: 'Oct 2024',
          image: 'https://drive.google.com/thumbnail?id=18urOODXANOsTEyTAatidrV1Rj17fTaip&sz=w800',
          credentialId: 'CERT-021'
        },
        {
          id: '22',
          title: 'Innovation Ambassador – Reskilling',
          issuer: 'MoE & AICTE',
          date: 'Jan 2024',
          image: 'https://drive.google.com/thumbnail?id=1C_rCPlrxGXkaLrsHmpG8QXFQ91-fWKV8&sz=w800',
          credentialId: 'CERT-022'
        },
        {
          id: '23',
          title: 'Java Training',
          issuer: 'VaultofCodes',
          date: 'Nov 2023',
          image: 'https://drive.google.com/thumbnail?id=16YU98CZRIkyBRcaQ1xj1Lryvg9Atcckm&sz=w800',
          credentialId: 'CERT-023'
        }
      ];


const MAX_CONTENT_LENGTH = 200;

export default function LinkedInPage() {
  const [posts, setPosts] = useState<Post[]>(MOCK_POSTS);
  const [content, setContent] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const [featuredView, setFeaturedView] = useState<'posts' | 'certificates'>('posts');
  const [selectedPost, setSelectedPost] = useState<typeof FEATURED_POSTS[0] | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const featuredScrollRef = useRef<HTMLDivElement>(null);

  const scrollFeatured = (direction: 'left' | 'right') => {
    if (featuredScrollRef.current) {
      const scrollAmount = 320;
      const newScrollLeft = featuredScrollRef.current.scrollLeft + (direction === 'right' ? scrollAmount : -scrollAmount);
      featuredScrollRef.current.scrollTo({ left: newScrollLeft, behavior: 'smooth' });
    }
  };

  const handleLike = (id: string) => {
    setPosts(posts.map(p => 
      p.id === id 
        ? { ...p, isLiked: !p.isLiked, likes: p.isLiked ? p.likes - 1 : p.likes + 1 } 
        : p
    ));
  };

  const togglePostExpand = (id: string) => {
    setPosts(posts.map(p => 
      p.id === id ? { ...p, isExpanded: !p.isExpanded } : p
    ));
  };

  const handlePost = () => {
    if (content.trim()) {
      const newPost: Post = { 
        id: Date.now().toString(), 
        author: { 
          name: 'Vijay V', 
          title: 'Student | Software Developer', 
          avatar: 'https://drive.google.com/thumbnail?id=1OqMFteGkdtv6L-ZTPUsUc9adKNyXHO1z&sz=w500', 
          connections: '3000+ connections' 
        }, 
        content, 
        likes: 0, 
        comments: 0, 
        shares: 0, 
        timestamp: 'Just now', 
        isLiked: false,
        isExpanded: false
      };
      setPosts([newPost, ...posts]);
      setContent('');
      setIsExpanded(false);
    }
  };

  const truncateContent = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength);
  };
  useEffect(() => {
  if (window.innerWidth < 768) return;

  const dot = document.createElement("div");
  const ring = document.createElement("div");
  const style = document.createElement("style");

  dot.id = "li-cursor-dot";
  ring.id = "li-cursor-ring";

  style.innerHTML = `
    body { cursor: none; }

    /* LinkedIn dot */
    #li-cursor-dot {
      position: fixed;
      width: 6px;
      height: 6px;
      background: #0A66C2; /* LinkedIn Blue */
      border-radius: 50%;
      pointer-events: none;
      z-index: 99999;
      transform: translate(-50%, -50%);
    }

    /* LinkedIn ring */
    #li-cursor-ring {
      position: fixed;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 2px solid rgba(10, 102, 194, 0.5);
      background: rgba(10, 102, 194, 0.05);
      pointer-events: none;
      z-index: 99998;
      transform: translate(-50%, -50%);
      transition: transform 0.15s ease-out, background 0.15s ease-out;
    }
  `;

  document.head.appendChild(style);
  document.body.appendChild(dot);
  document.body.appendChild(ring);

  const moveCursor = (e: MouseEvent) => {
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
    ring.style.left = `${e.clientX}px`;
    ring.style.top = `${e.clientY}px`;
  };

  window.addEventListener("mousemove", moveCursor);

  return () => {
    window.removeEventListener("mousemove", moveCursor);
    dot.remove();
    ring.remove();
    style.remove();
    document.body.style.cursor = "auto";
  };
}, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-4 sm:py-6">
      <ScrollToTop />
      {/* Profile Section */}
      <div className="bg-white rounded-lg shadow overflow-hidden mb-4">
        {/* Cover Photo */}
        <div className="h-32 sm:h-48 bg-gradient-to-r relative">
          <img 
            src="https://drive.google.com/thumbnail?id=138RfqSrB-0dMR4djesqFYVoVjnRE1DpJ&sz=w800" 
            alt="Cover" 
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Profile Info */}
        <div className="px-4 sm:px-6 pb-4 relative">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between -mt-12 sm:-mt-16 mb-4">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              {/* Profile Picture */}
              <img 
                src="https://drive.google.com/thumbnail?id=1OqMFteGkdtv6L-ZTPUsUc9adKNyXHO1z&sz=w500" 
                alt="Profile" 
                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white object-cover relative z-10"
              />
              
              {/* Name and Title */}
              <div className="sm:mb-2">
                <h1 className="text-2xl  sm:text-3xl font-bold text-gray-900 mb-1">VIJAY V</h1>
                <p className="text-base sm:text-lg text-gray-700 mb-2">Software Developer | DevOps Enthusiast</p>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    Tamil Nady, India
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    500+ connections
                  </span>
                  <span className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" />
                    Tech Corp
                  </span>
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-2 mt-4 sm:mt-0">
              <button className="flex-1 sm:flex-none px-4 sm:px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
                Connect
              </button>
              <button className="flex-1 sm:flex-none px-4 sm:px-6 py-2 border border-blue-600 text-blue-600 rounded-full hover:bg-blue-50 transition-colors">
                Message
              </button>
              <button className="sm:flex-none px-3 py-2 border border-gray-300 text-gray-600 rounded-full hover:bg-gray-50 transition-colors">
                <MoreHorizontal className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          {/* Bio/About */}
          <div className="border-t border-gray-200 pt-4">
            <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
              MSAJCE BE’27 CSE| SIH’23 Software Mentor| β-MLSA |<br />
              HTML5| CSS| Java SE 11|Java Script 14th Edition| <br />
              Python 3.4.3| Vibrant Full Stack Developer| <br />
              Campus Ambassador at E-Cell IIT Bombay & GeeksforGeeks
            </p>
            <div className="flex items-center gap-2 mt-3">
              <a href="https://www.linkedin.com/in/vijay-v-73a7982a5/" className="flex items-center gap-1 text-blue-600 hover:underline text-sm">
                <LinkIcon className="w-4 h-4" />
                portfolio-website.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Large View Modal for Featured Posts */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4" onClick={() => setSelectedPost(null)}>
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Featured Post</h2>
              <button 
                onClick={() => setSelectedPost(null)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>
            <div className="p-6">
              <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-auto max-h-96 object-cover rounded-lg mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">{selectedPost.title}</h3>
              <p className="text-gray-600 mb-4">{selectedPost.date}</p>
              <div className="flex items-center gap-6 text-gray-600 border-t border-gray-200 pt-4">
                <span className="flex items-center gap-2">
                  <ThumbsUp className="w-5 h-5 text-blue-600" />
                  {selectedPost.reactions} reactions
                </span>
                <span className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-green-600" />
                  {selectedPost.comments} comments
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Large View Modal for Certificates */}
      {selectedCertificate && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4" onClick={() => setSelectedCertificate(null)}>
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Certificate Details</h2>
              <button 
                onClick={() => setSelectedCertificate(null)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">{selectedCertificate.title}</h3>
                  <p className="text-lg text-gray-700 mb-1">{selectedCertificate.issuer}</p>
                  <p className="text-gray-600">Issued: {selectedCertificate.date}</p>
                  {selectedCertificate.credentialId && (
                    <p className="text-blue-600 mt-2">Credential ID: {selectedCertificate.credentialId}</p>
                  )}
                </div>
              </div>
              <img src={selectedCertificate.image} alt={selectedCertificate.title} className="w-full h-auto max-h-96 object-cover rounded-lg border border-gray-200" />
            </div>
          </div>
        </div>
      )}

      {/* Featured Section - Horizontal Sliding Carousel */}
      <div className="bg-white rounded-lg shadow overflow-hidden mb-4">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900 flex items-center gap-2">
              {featuredView === 'posts' ? (
                <>
                  <FileText className="w-5 h-5 text-blue-600" />
                  Featured
                </>
              ) : (
                <>
                  <Award className="w-5 h-5 text-blue-600" />
                  Certificates
                </>
              )}
            </h3>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => scrollFeatured('left')}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5 text-gray-600" />
              </button>
              <button 
                onClick={() => scrollFeatured('right')}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
          
          {/* Menu Tabs */}
          <div className="flex gap-2 sm:gap-4">
            <button
              onClick={() => setFeaturedView('posts')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                featuredView === 'posts'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span className="text-sm sm:text-base">Posts</span>
            </button>
            <button
              onClick={() => setFeaturedView('certificates')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                featuredView === 'certificates'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Award className="w-4 h-4" />
              <span className="text-sm sm:text-base">Certificates</span>
            </button>
          </div>
        </div>
        
        <div 
          ref={featuredScrollRef}
          className="flex overflow-x-auto gap-4 p-4 scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {featuredView === 'posts' ? (
            FEATURED_POSTS.map((post, i) => (
              <div 
                key={i} 
                className="min-w-[280px] sm:min-w-[300px] hover:bg-gray-50 cursor-pointer transition-colors rounded-lg p-2 flex-shrink-0"
                onClick={() => setSelectedPost(post)}
              >
                <img src={post.image} alt={post.title} className="w-full h-40 object-cover rounded-lg mb-2" />
                <h4 className="text-gray-900 text-sm mb-1 line-clamp-2">{post.title}</h4>
                <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <span className="flex items-center gap-1">
                    <ThumbsUp className="w-3 h-3" />
                    {post.reactions}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3 h-3" />
                    {post.comments}
                  </span>
                </div>
              </div>
            ))
          ) : (
            CERTIFICATES.map((cert) => (
              <div 
                key={cert.id} 
                className="min-w-[280px] sm:min-w-[300px] bg-white hover:bg-gray-50 cursor-pointer transition-colors rounded-lg border border-gray-200 p-3 flex-shrink-0"
                onClick={() => setSelectedCertificate(cert)}
              >
                <div className="flex items-start gap-3 mb-2">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-gray-900 text-sm mb-1 line-clamp-2">{cert.title}</h4>
                    <p className="text-xs text-gray-600">{cert.issuer}</p>
                  </div>
                </div>
                <img src={cert.image} alt={cert.title} className="w-full h-32 object-cover rounded-lg mb-2" />
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{cert.date}</span>
                  {cert.credentialId && (
                    <span className="text-blue-600">ID: {cert.credentialId.slice(-6)}</span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Main Feed */}
      <div className="space-y-4">
        {/* Create Post */}
        <div className="bg-white rounded-lg shadow p-3 sm:p-4">
          <div className="flex gap-2 sm:gap-3">
            <img src="https://drive.google.com/thumbnail?id=1OqMFteGkdtv6L-ZTPUsUc9adKNyXHO1z&sz=w500" alt="Avatar" className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <textarea 
                placeholder="What do you want to talk about?" 
                value={content} 
                onChange={(e) => setContent(e.target.value)} 
                onFocus={() => setIsExpanded(true)} 
                className="w-full resize-none border border-gray-300 rounded-full px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                rows={isExpanded ? 4 : 1} 
              />
            </div>
          </div>

          {isExpanded && (
            <div className="mt-3 sm:mt-4 space-y-3 sm:space-y-4">
              <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
                <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <Image className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                  <span className="text-sm sm:text-base">Photo</span>
                </button>
                <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <Video className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
                  <span className="text-sm sm:text-base">Video</span>
                </button>
                <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />
                  <span className="text-sm sm:text-base hidden sm:inline">Document</span>
                  <span className="text-sm sm:text-base sm:hidden">Doc</span>
                </button>
              </div>
              <div className="flex justify-end gap-2">
                <button onClick={() => { setIsExpanded(false); setContent(''); }} className="px-4 sm:px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                  Cancel
                </button>
                <button onClick={handlePost} disabled={!content.trim()} className="px-4 sm:px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors">
                  Post
                </button>
              </div>
            </div>
          )}

          {!isExpanded && (
            <div className="flex items-center gap-2 mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-gray-200">
              <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors flex-1 justify-center">
                <Image className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                <span className="text-sm sm:text-base">Media</span>
              </button>
              <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors flex-1 justify-center">
                <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />
                <span className="text-sm sm:text-base">Article</span>
              </button>
            </div>
          )}
        </div>

        {/* Posts */}
        <div className="space-y-4">
          {posts.map((post) => {
            const shouldTruncate = post.content.length > MAX_CONTENT_LENGTH;
            const displayContent = post.isExpanded || !shouldTruncate 
              ? post.content 
              : truncateContent(post.content, MAX_CONTENT_LENGTH);
            
            return (
              <div key={post.id} className="bg-white rounded-lg shadow">
                <div className="p-3 sm:p-4 flex items-start justify-between">
                  <div className="flex gap-2 sm:gap-3 min-w-0 flex-1">
                    <img src={post.author.avatar} alt={post.author.name} className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <h3 className="text-gray-900 truncate">{post.author.name}</h3>
                      <p className="text-gray-600 text-sm truncate">{post.author.title}</p>
                      <p className="text-gray-500 text-sm">{post.timestamp} • {post.author.connections}</p>
                    </div>
                  </div>
                  <button className="text-gray-600 hover:bg-gray-100 p-2 rounded-full flex-shrink-0">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
                <div className="px-3 sm:px-4 pb-3">
                  <p className="text-gray-800 whitespace-pre-wrap">
                    {displayContent}
                    {!post.isExpanded && shouldTruncate && '...'}
                  </p>
                  {shouldTruncate && (
                    <button 
                      onClick={() => togglePostExpand(post.id)}
                      className="text-gray-600 hover:text-blue-600 mt-2 text-sm flex items-center gap-1"
                    >
                      {post.isExpanded ? '...see less' : '...see more'}
                    </button>
                  )}
                </div>
                {post.image && <img src={post.image} alt="Post" className="w-full h-auto object-cover" />}
                <div className="px-3 sm:px-4 py-2 flex items-center justify-between border-b border-gray-200 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                      <ThumbsUp className="w-3 h-3 text-white" fill="white" />
                    </div>
                    <span className="text-gray-600">{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-4 text-gray-600">
                    <span className="hidden sm:inline">{post.comments} comments</span>
                    <span className="sm:hidden">{post.comments}</span>
                    <span className="hidden sm:inline">{post.shares} shares</span>
                    <span className="sm:hidden">{post.shares}</span>
                  </div>
                </div>
                <div className="px-2 sm:px-4 py-2 flex items-center justify-around">
                  <button onClick={() => handleLike(post.id)} className={`flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg transition-colors ${post.isLiked ? 'text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}>
                    <ThumbsUp className="w-4 h-4 sm:w-5 sm:h-5" fill={post.isLiked ? 'currentColor' : 'none'} />
                    <span className="text-sm sm:text-base">Like</span>
                  </button>
                  <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="text-sm sm:text-base">Comment</span>
                  </button>
                  <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Repeat2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="text-sm sm:text-base">Repost</span>
                  </button>
                  <button className="flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="text-sm sm:text-base">Send</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}