import { useNavigate } from "react-router-dom";


const Homes: React.FC = () => {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-gradient-to-br  from-gray-900 to-gray-900 text-white">
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h1 className="text-4xl font-bold text-center mb-12 text-green-400">
            Discover My Work, Skills & Professional Growth
          </h1>
          <div className="grid md:grid-cols-3 gap-8">

            {/* Resume */}
            <button
              onClick={() => navigate("/resume")}
              className="group relative bg-gray-800/30 backdrop-blur-xl rounded-2xl p-8 border border-gray-700/50 hover:border-green-400/50 transition-all duration-500 hover:scale-105"
            >
              <div className="space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-2xl mx-auto">
                  📄
                </div>
                <h3 className="text-2xl font-bold text-green-400">Resume</h3>
                <p className="text-gray-400">
                  View my professional resume and career summary
                </p>
              </div>
            </button>

            {/* Certificates */}
            <button
              onClick={() => navigate("/LinkedInPage")}
              className="group relative bg-gray-800/30 backdrop-blur-xl rounded-2xl p-8 border border-gray-700/50 hover:border-blue-400/50 transition-all duration-500 hover:scale-105"
            >
              <div className="space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-2xl mx-auto">
                  🏆
                </div>
                <h3 className="text-2xl font-bold text-blue-400">Featured</h3>
                <p className="text-gray-400">
                  Professional certifications and achievements
                </p>
              </div>
            </button>

            {/* Projects */}
            <button
              onClick={() => navigate("/projects")}
              className="group relative bg-gray-800/30 backdrop-blur-xl rounded-2xl p-8 border border-gray-700/50 hover:border-purple-400/50 transition-all duration-500 hover:scale-105"
            >
              <div className="space-y-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-500 rounded-full flex items-center justify-center text-2xl mx-auto">
                  💻
                </div>
                <h3 className="text-2xl font-bold text-purple-400">Projects</h3>
                <p className="text-gray-400">
                  Showcase of my best work and projects
                </p>
              </div>
            </button>
          </div>
        </div>
        <h1 className="text-2xl font-bold text-center mb-12 pt-20 animate-[colorPulse_3s_linear_infinite]">
          I declare that all the information, project links, and content provided here are true and based on my own learning and work.
        </h1>
      </section>
      
    </div>
  );
};

export default Homes;
