import React, { useState } from 'react';
import { 
  DocumentArrowDownIcon, 
  CalendarIcon,
  MapPinIcon,
  EnvelopeIcon,
  PhoneIcon,
  CodeBracketIcon,
  AcademicCapIcon,
  BriefcaseIcon,
  StarIcon,
  PrinterIcon
} from '@heroicons/react/24/outline';

const Resume = () => {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    
    // Simulate download process
    setTimeout(() => {
      // In a real app, this would download the actual PDF
      const link = document.createElement('a');
      link.href = '/resume.pdf';
      link.download = 'Bunjamin_Ismaili_Resume.pdf';
      link.click();
      
      setIsDownloading(false);
    }, 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const experience = [
    {
      title: 'Senior Full Stack Developer',
      company: 'Tech Solutions Inc.',
      period: '2022 - Present',
      location: 'Remote',
      description: 'Leading development of scalable web applications using React, Node.js, and cloud technologies.',
      achievements: [
        'Increased application performance by 40% through optimization',
        'Led a team of 5 developers on major projects',
        'Implemented CI/CD pipelines reducing deployment time by 60%'
      ]
    },
    {
      title: 'Frontend Developer',
      company: 'Digital Agency Co.',
      period: '2020 - 2022',
      location: 'New York, NY',
      description: 'Developed responsive web applications and mobile-first designs for various clients.',
      achievements: [
        'Built 20+ client websites with 100% mobile responsiveness',
        'Reduced page load times by 35% on average',
        'Mentored 3 junior developers'
      ]
    },
    {
      title: 'Junior Web Developer',
      company: 'StartupXYZ',
      period: '2019 - 2020',
      location: 'San Francisco, CA',
      description: 'Started career building web applications and learning modern development practices.',
      achievements: [
        'Developed first production application from scratch',
        'Learned React, Node.js, and database management',
        'Contributed to open-source projects'
      ]
    }
  ];

  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of Technology',
      period: '2015 - 2019',
      location: 'Boston, MA',
      gpa: '3.8/4.0'
    },
    {
      degree: 'Full Stack Web Development Bootcamp',
      school: 'Tech Academy',
      period: '2019',
      location: 'Online',
      gpa: 'Top 5% of cohort'
    }
  ];

  const skills = {
    'Frontend': ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux', 'Vue.js'],
    'Backend': ['Node.js', 'Express.js', 'Python', 'Django', 'Laravel', 'PostgreSQL'],
    'Cloud & DevOps': ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Git', 'Linux'],
    'Design': ['Figma', 'Adobe XD', 'Sketch', 'Photoshop', 'Illustrator', 'Principle']
  };

  const certifications = [
    'AWS Certified Solutions Architect',
    'Google Cloud Professional Developer',
    'Certified Scrum Master (CSM)',
    'React Developer Certification'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md shadow-strong sticky top-0 z-50 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
              <a href="/" className="text-3xl font-display text-slate-900 hover:text-blue-600 transition-colors duration-300">
                Bunjamin Ismaili
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={handleDownload}
                disabled={isDownloading}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center group transition-all duration-300 shadow-soft hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <DocumentArrowDownIcon className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                {isDownloading ? 'Preparing...' : 'Download PDF'}
              </button>
              <button 
                onClick={handlePrint}
                className="bg-white border-2 border-slate-200 hover:border-blue-300 hover:bg-blue-50 text-slate-700 hover:text-blue-700 px-6 py-3 rounded-xl font-semibold flex items-center group transition-all duration-300 shadow-soft hover:shadow-lg"
              >
                <PrinterIcon className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                Print
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Resume Content */}
      <main className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Experience */}
              <div className="bg-white border border-slate-200/60 rounded-2xl p-8 shadow-sm animate-fade-in-up">
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center mr-4">
                    <BriefcaseIcon className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">Professional Experience</h2>
                </div>
                
                <div className="space-y-8">
                  {experience.map((exp, index) => (
                    <div key={index} className="border-l-4 border-blue-200 pl-6 relative">
                      <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 rounded-full"></div>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                        <h3 className="text-xl font-semibold text-slate-900">{exp.title}</h3>
                        <span className="text-slate-500 text-sm font-medium">{exp.period}</span>
                      </div>
                      <div className="flex items-center text-slate-600 mb-3">
                        <span className="font-semibold text-blue-600">{exp.company}</span>
                        <span className="mx-2">•</span>
                        <span className="flex items-center text-sm">
                          <MapPinIcon className="w-4 h-4 mr-1" />
                          {exp.location}
                        </span>
                      </div>
                      <p className="text-slate-600 mb-4 leading-relaxed">{exp.description}</p>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="flex items-start text-slate-600">
                            <StarIcon className="w-4 h-4 text-yellow-500 mr-2 mt-1 flex-shrink-0" />
                            <span className="text-sm">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="bg-white border border-slate-200/60 rounded-2xl p-8 shadow-sm animate-fade-in-up">
                <div className="flex items-center mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mr-4">
                    <AcademicCapIcon className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900">Education</h2>
                </div>
                
                <div className="space-y-6">
                  {education.map((edu, index) => (
                    <div key={index} className="border-l-4 border-green-200 pl-6 relative">
                      <div className="absolute -left-2 top-0 w-4 h-4 bg-green-500 rounded-full"></div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-1">{edu.degree}</h3>
                      <div className="flex items-center text-slate-600 mb-2">
                        <span className="font-semibold text-green-600">{edu.school}</span>
                        <span className="mx-2">•</span>
                        <span className="flex items-center text-sm">
                          <MapPinIcon className="w-4 h-4 mr-1" />
                          {edu.location}
                        </span>
                      </div>
                      <div className="flex items-center text-slate-500 text-sm">
                        <CalendarIcon className="w-4 h-4 mr-2" />
                        {edu.period}
                        <span className="mx-2">•</span>
                        <span className="font-medium">{edu.gpa}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Skills */}
              <div className="bg-white border border-slate-200/60 rounded-2xl p-8 shadow-sm animate-fade-in-up">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mr-3">
                    <CodeBracketIcon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Skills</h3>
                </div>
                
                <div className="space-y-6">
                  {Object.entries(skills).map(([category, skillList]) => (
                    <div key={category}>
                      <h4 className="text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wide">{category}</h4>
                      <div className="flex flex-wrap gap-2">
                        {skillList.map((skill, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-md font-medium hover:bg-blue-100 hover:text-blue-700 transition-colors duration-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="bg-white border border-slate-200/60 rounded-2xl p-8 shadow-sm animate-fade-in-up">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Certifications</h3>
                <div className="space-y-4">
                  {certifications.map((cert, index) => (
                    <div key={index} className="flex items-center text-slate-600">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 flex-shrink-0"></div>
                      <span className="text-sm font-medium">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white animate-fade-in-up">
                <h3 className="text-xl font-bold mb-6">Let's Connect</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <EnvelopeIcon className="w-5 h-5 mr-3" />
                    <span className="text-sm">bunjamin@example.com</span>
                  </div>
                  <div className="flex items-center">
                    <PhoneIcon className="w-5 h-5 mr-3" />
                    <span className="text-sm">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center">
                    <MapPinIcon className="w-5 h-5 mr-3" />
                    <span className="text-sm">New York, NY</span>
                  </div>
                </div>
                <a 
                  href="mailto:bunjamin@example.com" 
                  className="w-full mt-6 bg-white/20 hover:bg-white/30 text-white py-3 px-4 rounded-xl font-semibold transition-all duration-300 block text-center"
                >
                  Get In Touch
                </a>
              </div>
            </div>
          </div>

          {/* Back to Top Button */}
          <div className="text-center mt-12 print:hidden">
            <button
              onClick={scrollToTop}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-soft hover:shadow-lg"
            >
              Back to Top
            </button>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-display mb-4">Bunjamin Ismaili</h3>
            <p className="text-slate-400 mb-6">Creating beautiful, functional, and user-friendly digital experiences.</p>
            <div className="flex justify-center space-x-8 text-sm text-slate-400">
              <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
              <a href="/terms-of-service" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">Terms of Service</a>
              <a href="/cookie-policy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300">Cookie Policy</a>
            </div>
            <div className="mt-8 pt-8 border-t border-slate-800">
              <p className="text-slate-400">&copy; 2024 Bunjamin Ismaili. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Resume;

