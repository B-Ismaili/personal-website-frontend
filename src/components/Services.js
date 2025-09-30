import React, { useState, useEffect } from 'react';
import { 
  CodeBracketIcon, 
  PlayIcon,
  PauseIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  SparklesIcon,
  GlobeAltIcon,
  DevicePhoneMobileIcon,
  CpuChipIcon
} from '@heroicons/react/24/outline';
// import apiService from '../services/api';

const Services = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [loading, setLoading] = useState(true);

  // Single Web Development Service
  const webDevelopmentService = {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Modern, Fast & Beautiful',
    icon: CodeBracketIcon,
    description: 'I create stunning, high-performance websites and web applications that not only look amazing but also deliver exceptional user experiences.',
    features: [
      'Custom React & Next.js Applications',
      'Responsive Design for All Devices',
      'Lightning-Fast Performance',
      'SEO Optimized',
      'Modern UI/UX Design',
      'Cross-Browser Compatibility',
      'API Integration',
      'Database Design & Management'
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PHP', 'Laravel', 'MySQL', 'MongoDB', 'PostgreSQL', 'Vercel', 'AWS'],
    stats: {
      projects: '50+',
      clients: '30+',
      satisfaction: '100%',
      experience: '3+ Years'
    },
    videoUrl: 'https://player.vimeo.com/video/123456789?autoplay=1&muted=1&loop=1&background=1', // Placeholder - you can replace with actual video
    price: 'Starting at $2,500',
    duration: '2-8 weeks'
  };

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToContact = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleVideo = () => {
    setShowVideo(!showVideo);
    setIsVideoPlaying(!isVideoPlaying);
  };

  if (loading) {
    return (
      <section className="section-padding bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-blue-900 relative overflow-hidden">
        <div className="container-custom">
          <div className="max-w-7xl mx-auto">
            <div className="text-center py-24">
              <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500 mx-auto"></div>
              <p className="text-slate-600 dark:text-slate-400 mt-6 text-lg">Loading services...</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="services" className="section-padding bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-blue-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-indigo-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-cyan-400/10 to-blue-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16 md:mb-20 animate-fade-in-up px-4">
            <div className="inline-flex items-center px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-blue-200/50 dark:border-blue-700/50 text-blue-700 dark:text-blue-300 text-xs sm:text-sm font-semibold mb-6 sm:mb-8 md:mb-10 shadow-soft">
              <SparklesIcon className="w-3 h-3 sm:w-4 sm:h-4 mr-2 sm:mr-3 animate-pulse" />
              My Expertise
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display text-slate-900 dark:text-white mb-4 sm:mb-6 md:mb-8 leading-tight">
              Web <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent animate-gradient">Development</span>
            </h2>
            <p className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl text-slate-600 dark:text-slate-400 max-w-4xl mx-auto leading-relaxed font-body">
              Crafting digital experiences that combine stunning design with powerful functionality.
            </p>
          </div>

          {/* Main Service Card */}
          <div className="max-w-6xl mx-auto">
            <div className="group bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-700 hover:-translate-y-2 animate-fade-in-up">
              {/* Hero Section */}
              <div className="relative bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white overflow-hidden">
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                
                {/* Floating Elements */}
                <div className="absolute top-10 right-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
                <div className="absolute bottom-20 left-10 w-16 h-16 bg-white/10 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 right-1/4 w-12 h-12 bg-white/10 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>

                <div className="relative z-10 p-4 sm:p-6 md:p-8 lg:p-12 xl:p-16">
                  <div className="flex flex-col lg:flex-row items-center gap-4 sm:gap-6 md:gap-8 lg:gap-12">
                    {/* Left Content */}
                    <div className="flex-1 text-center lg:text-left">
                      <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start mb-4 sm:mb-6 md:mb-8">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-white/20 rounded-3xl flex items-center justify-center mb-3 sm:mb-0 sm:mr-4 md:mr-6 group-hover:scale-110 transition-transform duration-300">
                          <webDevelopmentService.icon className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10" />
                        </div>
                        <div className="text-center sm:text-left">
                          <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-1 sm:mb-2">{webDevelopmentService.title}</h3>
                          <p className="text-white/90 text-sm sm:text-base md:text-lg lg:text-xl">{webDevelopmentService.subtitle}</p>
                        </div>
                      </div>
                      
                      <p className="text-white/90 text-sm sm:text-base md:text-lg lg:text-xl mb-4 sm:mb-6 md:mb-8 leading-relaxed">
                        {webDevelopmentService.description}
                      </p>

                      {/* Stats */}
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-4 sm:mb-6 md:mb-8">
                        {Object.entries(webDevelopmentService.stats).map(([key, value]) => (
                          <div key={key} className="text-center">
                            <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-1">{value}</div>
                            <div className="text-white/70 text-xs sm:text-sm capitalize">{key}</div>
                          </div>
                        ))}
                      </div>

                      {/* CTA Buttons */}
                      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 md:gap-4 justify-center lg:justify-start">
                        <button
                          onClick={toggleVideo}
                          className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white px-4 py-2.5 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-2xl font-semibold flex items-center justify-center group transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 text-xs sm:text-sm md:text-base"
                        >
                          {isVideoPlaying ? (
                            <PauseIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 mr-1.5 sm:mr-2 md:mr-3 group-hover:scale-110 transition-transform duration-300" />
                          ) : (
                            <PlayIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 mr-1.5 sm:mr-2 md:mr-3 group-hover:scale-110 transition-transform duration-300" />
                          )}
                          {isVideoPlaying ? 'Pause Demo' : 'Watch My Work'}
                        </button>
                        <button
                          onClick={scrollToContact}
                          className="bg-white text-blue-600 hover:bg-blue-50 px-4 py-2.5 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-2xl font-semibold flex items-center justify-center group transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 text-xs sm:text-sm md:text-base"
                        >
                          <span>Get Started</span>
                          <ArrowRightIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 ml-1.5 sm:ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                        </button>
                      </div>
                    </div>

                    {/* Right Content - Video Preview */}
                    <div className="w-full lg:w-96">
                      <div className="relative bg-black/20 rounded-2xl overflow-hidden backdrop-blur-sm">
                        {showVideo ? (
                          <div className="relative w-full h-40 sm:h-48 md:h-64 lg:h-80">
                            <iframe
                              src={webDevelopmentService.videoUrl}
                              className="w-full h-full rounded-2xl"
                              allow="autoplay; fullscreen; picture-in-picture"
                              allowFullScreen
                              title="Web Development Showcase Video"
                            ></iframe>
                          </div>
                        ) : (
                          <div className="relative w-full h-40 sm:h-48 md:h-64 lg:h-80 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center cursor-pointer group" onClick={toggleVideo}>
                            <div className="text-center px-3 sm:px-4">
                              <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300">
                                <PlayIcon className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-white" />
                              </div>
                              <p className="text-white/90 text-sm sm:text-base md:text-lg font-semibold">Click to see my work</p>
                              <p className="text-white/70 text-xs sm:text-sm">AI-generated showcase</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Details */}
              <div className="p-6 sm:p-8 lg:p-12 xl:p-16">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                  {/* Features */}
                  <div>
                    <h4 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4 sm:mb-6 flex items-center">
                      <CheckCircleIcon className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 mr-2 sm:mr-3" />
                      What's Included
                    </h4>
                    <div className="grid gap-3 sm:gap-4">
                      {webDevelopmentService.features.map((feature, index) => (
                        <div key={index} className="flex items-center p-3 sm:p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl group hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors duration-300">
                          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mr-3 sm:mr-4 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                            <CheckCircleIcon className="w-3 h-3 sm:w-4 sm:h-4 text-green-600 dark:text-green-400" />
                          </div>
                          <span className="text-slate-700 dark:text-slate-300 font-medium text-sm sm:text-base">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies & Pricing */}
                  <div>
                    <h4 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-4 sm:mb-6 flex items-center">
                      <CpuChipIcon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-500 mr-2 sm:mr-3" />
                      Technologies
                    </h4>
                    <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 sm:mb-8">
                      {webDevelopmentService.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-2 sm:px-4 sm:py-2 bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 text-blue-700 dark:text-blue-300 rounded-xl font-semibold text-xs sm:text-sm hover:from-blue-200 hover:to-indigo-200 dark:hover:from-blue-800/40 dark:hover:to-indigo-800/40 transition-all duration-300 shadow-sm hover:shadow-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Pricing Card */}
                    <div className="bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-700 dark:to-slate-600 rounded-2xl p-4 sm:p-6 border border-slate-200/50 dark:border-slate-600/50">
                      <h5 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-3 sm:mb-4">Project Details</h5>
                      <div className="space-y-2 sm:space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">Starting Price</span>
                          <span className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">{webDevelopmentService.price}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">Timeline</span>
                          <span className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">{webDevelopmentService.duration}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">Support</span>
                          <span className="font-bold text-green-600 text-sm sm:text-base">3 Months Free</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16 sm:mt-20 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-3xl p-8 sm:p-12 max-w-4xl mx-auto shadow-soft">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display text-slate-900 dark:text-white mb-4 sm:mb-6">Ready to Build Something Amazing?</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 sm:mb-8 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
                Let's discuss your project and create a website that not only looks stunning but also drives results for your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <button
                  onClick={scrollToContact}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg font-semibold rounded-2xl flex items-center justify-center group transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
                >
                  <GlobeAltIcon className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3 group-hover:scale-110 transition-transform duration-300" />
                  Start Your Project
                </button>
                <button
                  onClick={() => {
                    const projectsSection = document.querySelector('#projects');
                    if (projectsSection) {
                      projectsSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="bg-white dark:bg-slate-700 border-2 border-slate-200 dark:border-slate-600 hover:border-blue-300 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-slate-700 dark:text-slate-300 hover:text-blue-700 dark:hover:text-blue-400 px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg font-semibold rounded-2xl flex items-center justify-center group transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
                >
                  <DevicePhoneMobileIcon className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3 group-hover:scale-110 transition-transform duration-300" />
                  View Portfolio
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;