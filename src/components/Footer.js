import React, { useState, useEffect } from 'react';
import { HeartIcon } from '@heroicons/react/24/solid';
import { CheckCircleIcon, ExclamationCircleIcon } from '@heroicons/react/24/outline';
import API_CONFIG from '../config/api';

const Footer = ({ profile }) => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribeStatus, setSubscribeStatus] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');

  // Auto-dismiss status messages after 5 seconds
  useEffect(() => {
    if (subscribeStatus) {
      const timer = setTimeout(() => {
        setSubscribeStatus(null);
        setStatusMessage('');
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [subscribeStatus]);

  const footerLinks = {
    'Quick Links': [
      { name: 'Home', href: '#home' },
      { name: 'About', href: '#about' },
      { name: 'Projects', href: '#projects' },
      { name: 'Services', href: '#services' },
      { name: 'Contact', href: '#contact' },
    ],
    'Services': [
      { name: 'Web Development', href: '#services' },
    ],
    'Resources': [
      { name: 'Portfolio', href: '#projects' },
      { name: 'Resume', href: '/resume' },
      { name: 'Contact', href: '#contact' },
    ]
  };

  const handleFooterLinkClick = (link) => {
    if (link.href && link.href.startsWith('#')) {
      const element = document.querySelector(link.href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (link.href === '/resume') {
      window.open('/resume', '_blank', 'noopener,noreferrer');
    }
  };

  const subscribeToNewsletter = async (email, name) => {
    try {
      console.log('Sending newsletter subscription request...');
      const response = await fetch(`${API_CONFIG.BASE_URL}/newsletter/subscribe`, {
        method: 'POST',
        headers: API_CONFIG.DEFAULT_HEADERS,
        body: JSON.stringify({
          email: email,
          name: name || null
        })
      });
      
      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);
      
      if (!response.ok) {
        console.log('Response not ok:', response.status, response.statusText);
        
        // Handle specific HTTP status codes with user-friendly messages
        switch (response.status) {
          case 409:
            return { success: false, message: 'You\'re already subscribed to our newsletter!' };
          case 422:
            return { success: false, message: 'Please enter a valid email address.' };
          case 429:
            return { success: false, message: 'Too many requests. Please try again later.' };
          case 500:
            return { success: false, message: 'Something went wrong on our end. Please try again.' };
          default:
            return { success: false, message: 'Unable to subscribe at the moment. Please try again later.' };
        }
      }
      
      const data = await response.json();
      console.log('Response data:', data);
      
      if (data.success) {
        console.log('Success:', data.message);
        return { success: true, message: data.message || 'Successfully subscribed to our newsletter!' };
      } else {
        console.log('Error:', data.message);
        
        // Handle common error messages with user-friendly alternatives
        const errorMessage = data.message || 'Unable to subscribe. Please try again.';
        
        if (errorMessage.includes('already') || errorMessage.includes('duplicate') || errorMessage.includes('exists')) {
          return { success: false, message: 'You\'re already subscribed to our newsletter!' };
        }
        
        if (errorMessage.includes('validation') || errorMessage.includes('invalid')) {
          return { success: false, message: 'Please enter a valid email address.' };
        }
        
        if (errorMessage.includes('required')) {
          return { success: false, message: 'Email address is required.' };
        }
        
        return { success: false, message: 'Unable to subscribe at the moment. Please try again later.' };
      }
    } catch (error) {
      console.error('Network error details:', error);
      console.error('Error type:', error.name);
      console.error('Error message:', error.message);
      
      // Check if it's a CORS error
      if (error.name === 'TypeError' && error.message.includes('fetch')) {
        return { success: false, message: 'Unable to connect to our servers. Please check your internet connection and try again.' };
      }
      
      // Check if it's a network error
      if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
        return { success: false, message: 'Unable to connect to our servers. Please check your internet connection and try again.' };
      }
      
      return { success: false, message: 'Something went wrong. Please try again later.' };
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setIsSubscribing(true);
    setSubscribeStatus(null);

    // Basic validation
    if (!email.trim() || !email.includes('@')) {
      setSubscribeStatus('error');
      setStatusMessage('Please enter a valid email address');
      setIsSubscribing(false);
      return;
    }

    const result = await subscribeToNewsletter(email, 'Newsletter Subscriber');
    
    if (result.success) {
      setSubscribeStatus('success');
      setStatusMessage(result.message || 'Successfully subscribed to newsletter!');
      setEmail('');
    } else {
      setSubscribeStatus('error');
      setStatusMessage(result.message || 'Failed to subscribe. Please try again.');
    }
    
    setIsSubscribing(false);
  };

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-indigo-400/10 to-pink-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-cyan-400/5 to-blue-400/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 md:gap-12 mb-12 sm:mb-16 pt-12 sm:pt-16 md:pt-20">
            {/* Brand Section */}
            <div className="lg:col-span-1 animate-fade-in-up">
              <div className="mb-6 sm:mb-8">
                <h3 className="text-2xl sm:text-3xl font-display mb-4 sm:mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                  Bunjamin
                </h3>
                <p className="text-slate-300 leading-relaxed text-base sm:text-lg font-body">
                  Creating beautiful, functional, and user-friendly digital experiences that make a difference.
                </p>
              </div>
              
              {/* Social Links */}
              <div className="flex space-x-3 sm:space-x-4">
                {profile?.github && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 transition-all duration-300 transform hover:scale-110 shadow-soft hover:shadow-medium group"
                  >
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </a>
                )}
                {profile?.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 transition-all duration-300 transform hover:scale-110 shadow-soft hover:shadow-medium group"
                  >
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                )}
                {profile?.twitter && (
                  <a
                    href={profile.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 transition-all duration-300 transform hover:scale-110 shadow-soft hover:shadow-medium group"
                  >
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                  </a>
                )}
              </div>
            </div>

            {/* Footer Links */}
            {Object.entries(footerLinks).map(([title, links], index) => (
              <div key={title} className="animate-fade-in-up" style={{ animationDelay: `${(index + 1) * 0.1}s` }}>
                <h4 className="text-xl font-display mb-8 text-white">{title}</h4>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      <button
                        onClick={() => handleFooterLinkClick(link)}
                        className="text-slate-300 hover:text-white transition-colors duration-300 text-left text-lg font-body group"
                      >
                        <span className="group-hover:translate-x-2 transition-transform duration-300 inline-block">
                          {link.name}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Signup */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 mb-16 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-2xl sm:text-3xl font-display mb-4 sm:mb-6 text-white">Stay Updated</h3>
              <p className="text-slate-300 mb-6 sm:mb-8 text-base sm:text-lg leading-relaxed font-body">
                Subscribe to get notified about my latest projects, case studies, and development insights.
              </p>
              
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-3 sm:px-4 py-3 sm:py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all duration-300 text-sm sm:text-base"
                  required
                />
                <button 
                  type="submit"
                  disabled={isSubscribing}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 sm:px-8 py-3 font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl hover:-translate-y-1 disabled:hover:translate-y-0 text-sm sm:text-base"
                >
                  {isSubscribing ? 'Subscribing...' : 'Subscribe'}
                </button>
              </form>

              {/* Status Messages */}
              {subscribeStatus === 'success' && (
                <div className="flex items-center justify-center mt-6 p-4 bg-green-900/20 border border-green-500/30 rounded-xl">
                  <CheckCircleIcon className="w-6 h-6 text-green-400 mr-3" />
                  <p className="text-green-300 font-medium">{statusMessage}</p>
                </div>
              )}

              {subscribeStatus === 'error' && (
                <div className="flex items-center justify-center mt-6 p-4 bg-red-900/20 border border-red-500/30 rounded-xl">
                  <ExclamationCircleIcon className="w-6 h-6 text-red-400 mr-3" />
                  <p className="text-red-300 font-medium">{statusMessage}</p>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/20 pt-6 sm:pt-8 pb-8 sm:pb-12 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center text-slate-300 mb-4 sm:mb-6 md:mb-0 text-base sm:text-lg font-body text-center md:text-left">
                <span>� {currentYear} {profile?.name || 'Bunjamin Ismaili'}. Made with</span>
                <HeartIcon className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 mx-1 sm:mx-2 animate-pulse-slow" />
                <span>and lots of coffee.</span>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6 lg:space-x-8 text-xs sm:text-sm text-slate-300">
                <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300 font-medium">
                  Privacy Policy
                </a>
                <a href="/terms-of-service" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300 font-medium">
                  Terms of Service
                </a>
                <a href="/cookie-policy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-300 font-medium">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;