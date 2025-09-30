import React, { useState, useEffect, useMemo } from 'react';

const Hero = ({ profile }) => {
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [textIndex, setTextIndex] = useState(0);




  const texts = useMemo(() => [
    'Full Stack Developer',
    'UI/UX Designer',
    'Problem Solver',
    'Tech Enthusiast',
    'Creative Thinker'
  ], []);

  useEffect(() => {
    const typeSpeed = isDeleting ? 50 : 100;
    const pauseTime = 2000;

    const timeout = setTimeout(() => {
      if (!isDeleting && currentText === texts[textIndex]) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % texts.length);
      } else {
        setCurrentText(
          isDeleting
            ? texts[textIndex].substring(0, currentText.length - 1)
            : texts[textIndex].substring(0, currentText.length + 1)
        );
      }
    }, typeSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, textIndex, texts]);

  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-blue-900">
      {/* Professional Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23000000%22%20fill-opacity%3D%220.03%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-60 dark:opacity-20"></div>
      </div>

      {/* Elegant Floating Elements */}
      <div className="absolute top-20 left-4 sm:left-10 w-12 h-12 sm:w-16 sm:h-16 bg-blue-100/40 dark:bg-blue-900/20 rounded-full animate-float"></div>
      <div className="absolute top-40 right-4 sm:right-20 w-8 h-8 sm:w-12 sm:h-12 bg-indigo-100/40 dark:bg-indigo-900/20 rounded-full animate-float-delay-1"></div>
      <div className="absolute bottom-40 left-4 sm:left-20 w-6 h-6 sm:w-8 sm:h-8 bg-purple-100/40 dark:bg-purple-900/20 rounded-full animate-float-delay-2"></div>
      <div className="absolute bottom-20 right-4 sm:right-10 w-16 h-16 sm:w-20 sm:h-20 bg-cyan-100/40 dark:bg-cyan-900/20 rounded-full animate-float-delay-3"></div>

      <div className="relative z-10 container-custom text-center">
        <div className="max-w-5xl mx-auto">
          {/* Profile Image Section */}
          <div className="mb-8 sm:mb-12 md:mb-16 lg:mb-20 animate-fade-in-up pt-6 sm:pt-8 md:pt-12">
            <div className="relative inline-block group">
              {/* Main Profile Container */}
              <div className="relative w-24 h-24 xs:w-28 xs:h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 lg:w-48 lg:h-48 xl:w-52 xl:h-52 mx-auto rounded-full bg-white dark:bg-slate-800 shadow-strong border-2 sm:border-4 border-blue-100 dark:border-blue-800 group-hover:shadow-2xl transition-all duration-500">
                <div className="w-full h-full rounded-full overflow-hidden">
                  <img
                    src={profile?.avatar || profile?.profile_image || "/bunjamin.jpg"}
                    alt={profile?.name || 'Bunjamin'}
                    className="w-full h-full rounded-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      // Fallback to gradient if image fails to load
                      e.target.style.display = 'none';
                      e.target.nextElementSibling.style.display = 'flex';
                    }}
                  />
                  <div 
                    className="w-full h-full rounded-full gradient-primary flex items-center justify-center text-white text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold group-hover:scale-110 transition-transform duration-500"
                    style={{ display: 'none' }}
                  >
                    {profile?.name?.charAt(0) || 'B'}
                  </div>
                </div>
                
                {/* Professional Status Indicator */}
                <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 bg-green-500 rounded-full border-2 sm:border-3 md:border-4 border-white dark:border-slate-800 flex items-center justify-center shadow-lg">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-3 md:h-3 lg:w-4 lg:h-4 bg-white rounded-full animate-pulse-slow"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="space-y-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            {/* Professional Status Badge */}
            <div className="inline-flex items-center px-4 py-2 sm:px-6 sm:py-3 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 text-blue-700 dark:text-blue-300 text-xs sm:text-sm font-semibold mb-4 sm:mb-6 shadow-soft">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 sm:mr-3 animate-pulse-slow"></div>
              <span className="hidden xs:inline">Open to collaboration</span>
              <span className="xs:hidden">Collaborating</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display text-slate-900 dark:text-white mb-4 sm:mb-6 md:mb-8 leading-tight px-4">
              <span className="block text-slate-600 dark:text-slate-400 mb-1 sm:mb-2 text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl">Hi, I'm</span>
              <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent animate-gradient">
                {profile?.name || 'Bunjamin Ismaili'}
              </span>
            </h1>

            {/* Animated Typing Text */}
            <div className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-semibold text-slate-600 dark:text-slate-400 mb-4 sm:mb-6 md:mb-8 lg:mb-10 h-8 xs:h-10 sm:h-12 md:h-16 lg:h-20 flex items-center justify-center px-4">
              <span className="border-r-2 border-blue-500 dark:border-blue-400 pr-1 sm:pr-2 md:pr-3 animate-pulse-slow">
                {currentText}
              </span>
            </div>

            {/* Professional Bio */}
            <p className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl text-slate-600 dark:text-slate-400 mb-6 sm:mb-8 md:mb-12 lg:mb-16 max-w-4xl mx-auto leading-relaxed font-body px-4">
              {profile?.bio || 'Passionate about creating beautiful, functional, and user-friendly digital experiences that make a difference.'}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col xs:flex-row gap-3 xs:gap-4 sm:gap-6 justify-center items-center mb-8 sm:mb-12 md:mb-16 lg:mb-20 animate-fade-in-up px-4" style={{ animationDelay: '0.4s' }}>
            <button
              onClick={scrollToAbout}
              className="btn-primary px-4 py-2.5 xs:px-6 xs:py-3 sm:px-8 sm:py-4 text-xs xs:text-sm sm:text-base md:text-lg font-semibold flex items-center group w-full xs:w-auto justify-center"
            >
              <svg className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 mr-1.5 xs:mr-2 sm:mr-3 group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
              <span className="hidden xs:inline">View My Work</span>
              <span className="xs:hidden">View Work</span>
            </button>
            
            <a
              href="#contact"
              className="btn-secondary px-4 py-2.5 xs:px-6 xs:py-3 sm:px-8 sm:py-4 text-xs xs:text-sm sm:text-base md:text-lg font-semibold flex items-center group w-full xs:w-auto justify-center"
            >
              <svg className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 mr-1.5 xs:mr-2 sm:mr-3 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="hidden xs:inline">Get In Touch</span>
              <span className="xs:hidden">Contact</span>
            </a>
          </div>

          {/* Social Links */}
          {profile && profile.social_links && (
            <div className="flex justify-center space-x-3 xs:space-x-4 sm:space-x-6 mb-8 sm:mb-12 md:mb-16 lg:mb-20 animate-fade-in-up px-4" style={{ animationDelay: '0.6s' }}>
              {profile.social_links.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 xs:w-10 xs:h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-600 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:scale-110 transition-all duration-300 shadow-soft hover:shadow-medium group"
                  aria-label={`Visit ${link.platform} profile`}
                >
                  {link.platform === 'GitHub' && (
                    <svg className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  )}
                  {link.platform === 'LinkedIn' && (
                    <svg className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  )}
                  {link.platform === 'Twitter' && (
                    <svg className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                  )}
                  {link.platform === 'Website' && (
                    <svg className="w-4 h-4 xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                    </svg>
                  )}
                </a>
              ))}
            </div>
          )}

        </div>
      </div>
    </section>
  );
};

export default Hero;