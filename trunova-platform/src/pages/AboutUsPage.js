import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft,
  Users,
  Award,
  Globe,
  Heart,
  Target,
  Shield,
  TrendingUp,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Sun,
  Moon,
  Linkedin,
  Twitter,
  Instagram,
  Zap
} from 'lucide-react';

const AboutUsPage = () => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const teamMembers = [
    { name: "Irudayaraj Samson", role: "CEO & Founder", experience: "15+ years in FinTech" },
    { name: "	Ganapathy Rajalingam", role: "CTO", experience: "12+ years in Payment Systems" },
    { name: "Mohandoss Karthick", role: "VP of Sales", experience: "10+ years in B2B Sales" },
  ];

  const milestones = [
    { year: "2018", event: "Company Founded", description: "Started with a vision to simplify digital payments" },
    { year: "2019", event: "First 100 Merchants", description: "Onboarded first 100 merchant partners" },
    { year: "2020", event: "PCI DSS Level 1 Certified", description: "Achieved highest security certification" },
    { year: "2021", event: "Expanded to 10+ Countries", description: "Started international operations" },
    { year: "2022", event: "Processed ₹10,000Cr+", description: "Crossed significant transaction volume" },
    { year: "2023", event: "50,000+ Merchants", description: "Reached major milestone in merchant base" },
  ];

  const values = [
    { icon: Shield, title: "Security First", description: "We prioritize the security of every transaction above all else" },
    { icon: Target, title: "Customer Focus", description: "Our solutions are built around customer needs and pain points" },
    { icon: TrendingUp, title: "Innovation", description: "Constantly evolving to provide cutting-edge payment solutions" },
    { icon: Heart, title: "Integrity", description: "Transparent operations and ethical business practices" },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-gradient-to-b from-gray-50 to-white text-gray-900'}`}>
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <button onClick={() => navigate('/')} className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
          </div>
          
          <div className="flex items-center space-x-4">
            <button onClick={toggleDarkMode} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-teal-400 mb-8">
            <Zap className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Trunova</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We're revolutionizing digital payment infrastructure with secure, scalable, and innovative solutions for businesses worldwide.
          </p>
        </div>

        {/* Our Story */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-300">
              <p>
                Founded in 2024, Trunova began with a simple yet powerful vision: to make digital payments accessible, secure, and efficient for businesses of all sizes. Our founders, veterans in the FinTech industry, recognized the complexities merchants faced in managing multiple payment gateways, compliance requirements, and reconciliation processes.
              </p>
              <p>
                What started as a small team in Mumbai has grown into a global payment infrastructure platform serving 50,000+ merchants across 15+ countries. We've processed over ₹50,000 crores in transactions while maintaining a 99.9% platform uptime.
              </p>
              <p>
                Today, Trunova stands at the forefront of payment innovation, combining cutting-edge technology with deep industry expertise to deliver exceptional payment experiences.
              </p>
            </div>
          </div>
          
          <div className={`rounded-2xl p-8 ${darkMode ? 'bg-gray-800/50' : 'bg-gradient-to-br from-blue-50 to-teal-50'}`}>
            <h3 className="text-2xl font-bold mb-6">By The Numbers</h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">50K+</div>
                <div className="text-gray-600 dark:text-gray-400">Merchant Partners</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">15+</div>
                <div className="text-gray-600 dark:text-gray-400">Countries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-600 dark:text-teal-400 mb-2">200+</div>
                <div className="text-gray-600 dark:text-gray-400">Team Members</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">99.9%</div>
                <div className="text-gray-600 dark:text-gray-400">Uptime</div>
              </div>
            </div>
          </div>
        </div>

        {/* Our Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800/50 border border-gray-700' : 'bg-white border border-gray-200'}`}>
                <div className="w-12 h-12 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership Team */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Leadership Team</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <div key={index} className={`p-6 rounded-xl text-center ${darkMode ? 'bg-gray-800/50' : 'bg-white'} shadow-lg`}>
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-teal-300 mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <div className="text-blue-600 dark:text-blue-400 font-medium mb-2">{member.role}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">{member.experience}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Journey</h2>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-400 to-teal-400"></div>
            
            {milestones.map((milestone, index) => (
              <div key={index} className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className="w-1/2 px-8">
                  <div className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800/50' : 'bg-white'} shadow-lg`}>
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-2">{milestone.year}</div>
                    <h3 className="text-xl font-semibold mb-2">{milestone.event}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{milestone.description}</p>
                  </div>
                </div>
                
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-teal-400 border-4 border-white dark:border-gray-900"></div>
                
                <div className="w-1/2"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className={`rounded-2xl p-8 md:p-12 mb-12 ${darkMode ? 'bg-gray-800/50' : 'bg-gradient-to-br from-blue-50 to-teal-50'}`}>
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Get In Touch</h2>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                Have questions about our platform or interested in partnership opportunities? 
                Our team is here to help you succeed with digital payments.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-blue-600 dark:text-blue-400 mt-1" />
                  <div>
                    <div className="font-semibold">Sales & Support</div>
                    <div className="text-gray-600 dark:text-gray-400">1800-123-4567</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Mail className="w-6 h-6 text-blue-600 dark:text-blue-400 mt-1" />
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-gray-600 dark:text-gray-400">sales@trunovatech.com</div>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-blue-600 dark:text-blue-400 mt-1" />
                  <div>
                    <div className="font-semibold">Headquarters</div>
                    <div className="text-gray-600 dark:text-gray-400">
                      No.10, SF No.7162, Sri Mahalakshmi Co-op Nagar Kunnathur (Kanchipuram) Kanchipuram Tamil Nadu India 600069
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex space-x-4 mt-8">
                <a href="#" className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <div className={`p-8 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
                <h3 className="text-xl font-semibold mb-6">Ready to Transform Your Payments?</h3>
                <button
                  onClick={() => navigate('/apply-now')}
                  className="w-full py-3.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105 mb-4"
                >
                  Start Your Journey
                </button>
                <button
                  onClick={() => navigate('/')}
                  className="w-full py-3.5 border-2 border-blue-500 text-blue-600 dark:text-blue-400 font-semibold rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300"
                >
                  Request a Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;