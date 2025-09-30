import React, { useState } from 'react';
import { 
  CogIcon, 
  ShieldCheckIcon, 
  InformationCircleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const CookiePolicy = () => {
  const [cookiePreferences, setCookiePreferences] = useState({
    essential: true, // Always true, can't be disabled
    analytics: false,
    functional: false,
    marketing: false
  });

  const [showPreferences, setShowPreferences] = useState(false);

  const handlePreferenceChange = (type) => {
    if (type === 'essential') return; // Can't disable essential cookies
    setCookiePreferences(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  const savePreferences = () => {
    // In a real app, this would save to localStorage and update cookie settings
    localStorage.setItem('cookiePreferences', JSON.stringify(cookiePreferences));
    setShowPreferences(false);
    // Show confirmation
    alert('Cookie preferences saved!');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md shadow-strong sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0">
              <a href="/" className="text-3xl font-display text-slate-900 hover:text-blue-600 transition-colors duration-300">
                Bunjamin Ismaili
              </a>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-center space-x-2">
                <a href="/" className="px-6 py-3 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors duration-300">
                  Home
                </a>
                <a href="/services" className="px-6 py-3 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors duration-300">
                  Services
                </a>
                <a href="/resume" target="_blank" rel="noopener noreferrer" className="px-6 py-3 text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors duration-300">
                  Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-soft p-8 lg:p-12 animate-fade-in-up">
            <div className="text-center mb-12">
              <div className="inline-flex items-center px-6 py-3 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-sm font-semibold mb-6">
                <CogIcon className="w-5 h-5 mr-2" />
                Cookie Policy
              </div>
              <h1 className="text-4xl lg:text-5xl font-display text-slate-900 mb-6">Cookie Policy</h1>
              <p className="text-lg text-slate-600">Last updated: December 2024</p>
            </div>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                  <InformationCircleIcon className="w-6 h-6 mr-3 text-blue-600" />
                  1. What Are Cookies
                </h2>
                <div className="text-slate-600 space-y-4">
                  <p>Cookies are small text files that are placed on your computer or mobile device when you visit a website. They are widely used to make websites work more efficiently and to provide information to website owners.</p>
                  <p>Cookies allow a website to recognize a user's device and remember information about their visit, such as their preferred language and other settings.</p>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-blue-800"><strong>Did you know?</strong> Cookies cannot access your personal files or harm your computer. They only contain information that you have provided to the website.</p>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                  <CogIcon className="w-6 h-6 mr-3 text-blue-600" />
                  2. How We Use Cookies
                </h2>
                <div className="text-slate-600 space-y-4">
                  <p>We use cookies for the following purposes:</p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-slate-50 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                        <ShieldCheckIcon className="w-5 h-5 mr-2 text-green-600" />
                        Essential Cookies
                      </h3>
                      <p className="text-sm">These are necessary for the website to function properly and cannot be disabled.</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                        <CogIcon className="w-5 h-5 mr-2 text-blue-600" />
                        Analytics Cookies
                      </h3>
                      <p className="text-sm">These help us understand how visitors interact with our website.</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                        <CogIcon className="w-5 h-5 mr-2 text-purple-600" />
                        Functional Cookies
                      </h3>
                      <p className="text-sm">These enable enhanced functionality and personalization.</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                        <CogIcon className="w-5 h-5 mr-2 text-orange-600" />
                        Marketing Cookies
                      </h3>
                      <p className="text-sm">These are used to track visitors across websites for advertising purposes.</p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Types of Cookies We Use</h2>
                <div className="text-slate-600 space-y-6">
                  <div className="border border-slate-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                      <ShieldCheckIcon className="w-5 h-5 mr-2 text-green-600" />
                      Essential Cookies
                    </h3>
                    <p className="mb-3">These cookies are necessary for the website to function and cannot be switched off in our systems. They are usually only set in response to actions made by you which amount to a request for services.</p>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <p className="text-sm text-green-800"><strong>Examples:</strong> User authentication, security, load balancing, form submissions</p>
                    </div>
                  </div>
                  
                  <div className="border border-slate-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                      <CogIcon className="w-5 h-5 mr-2 text-blue-600" />
                      Analytics Cookies
                    </h3>
                    <p className="mb-3">These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us to know which pages are the most and least popular.</p>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-sm text-blue-800"><strong>Examples:</strong> Google Analytics, page view tracking, user behavior analysis, performance monitoring</p>
                    </div>
                  </div>
                  
                  <div className="border border-slate-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                      <CogIcon className="w-5 h-5 mr-2 text-purple-600" />
                      Functional Cookies
                    </h3>
                    <p className="mb-3">These cookies enable the website to provide enhanced functionality and personalization. They may be set by us or by third party providers whose services we have added to our pages.</p>
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                      <p className="text-sm text-purple-800"><strong>Examples:</strong> Language preferences, theme settings, form data, user preferences</p>
                    </div>
                  </div>
                  
                  <div className="border border-slate-200 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-slate-900 mb-3 flex items-center">
                      <CogIcon className="w-5 h-5 mr-2 text-orange-600" />
                      Marketing Cookies
                    </h3>
                    <p className="mb-3">These cookies may be set through our site by our advertising partners to build a profile of your interests and show you relevant adverts on other sites.</p>
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                      <p className="text-sm text-orange-800"><strong>Examples:</strong> Social media integration, advertising networks, remarketing, conversion tracking</p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Third-Party Cookies</h2>
                <div className="text-slate-600 space-y-4">
                  <p>Some cookies on our site are set by third-party services. These may include:</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-slate-50 rounded-lg p-4">
                      <h4 className="font-semibold text-slate-900 mb-2">Google Analytics</h4>
                      <p className="text-sm">For website analytics and performance monitoring</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <h4 className="font-semibold text-slate-900 mb-2">Social Media Platforms</h4>
                      <p className="text-sm">For social sharing and integration features</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <h4 className="font-semibold text-slate-900 mb-2">Content Delivery Networks</h4>
                      <p className="text-sm">For faster content loading</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <h4 className="font-semibold text-slate-900 mb-2">Email Marketing Services</h4>
                      <p className="text-sm">For newsletter and communication tracking</p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Managing Your Cookie Preferences</h2>
                <div className="text-slate-600 space-y-4">
                  <p>You can control and manage cookies in several ways:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Browser Settings:</strong> Most browsers allow you to refuse or accept cookies</li>
                    <li><strong>Cookie Consent Tool:</strong> Use our cookie consent tool below to choose your preferences</li>
                    <li><strong>Opt-Out Links:</strong> Use provided opt-out links for specific third-party services</li>
                    <li><strong>Browser Extensions:</strong> Install privacy-focused browser extensions</li>
                  </ul>
                  
                  {/* Cookie Preferences Tool */}
                  <div className="bg-slate-50 rounded-lg p-6 mt-6">
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Cookie Preferences</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-slate-900">Essential Cookies</h4>
                          <p className="text-sm text-slate-600">Required for basic website functionality</p>
                        </div>
                        <div className="flex items-center">
                          <CheckCircleIcon className="w-5 h-5 text-green-500 mr-2" />
                          <span className="text-sm text-slate-600">Always Active</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-slate-900">Analytics Cookies</h4>
                          <p className="text-sm text-slate-600">Help us understand website usage</p>
                        </div>
                        <button
                          onClick={() => handlePreferenceChange('analytics')}
                          className={`w-12 h-6 rounded-full transition-colors duration-200 ${
                            cookiePreferences.analytics ? 'bg-blue-600' : 'bg-slate-300'
                          }`}
                        >
                          <div className={`w-5 h-5 bg-white rounded-full transition-transform duration-200 ${
                            cookiePreferences.analytics ? 'translate-x-6' : 'translate-x-0.5'
                          }`}></div>
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-slate-900">Functional Cookies</h4>
                          <p className="text-sm text-slate-600">Enable enhanced functionality</p>
                        </div>
                        <button
                          onClick={() => handlePreferenceChange('functional')}
                          className={`w-12 h-6 rounded-full transition-colors duration-200 ${
                            cookiePreferences.functional ? 'bg-blue-600' : 'bg-slate-300'
                          }`}
                        >
                          <div className={`w-5 h-5 bg-white rounded-full transition-transform duration-200 ${
                            cookiePreferences.functional ? 'translate-x-6' : 'translate-x-0.5'
                          }`}></div>
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-slate-900">Marketing Cookies</h4>
                          <p className="text-sm text-slate-600">Used for advertising and marketing</p>
                        </div>
                        <button
                          onClick={() => handlePreferenceChange('marketing')}
                          className={`w-12 h-6 rounded-full transition-colors duration-200 ${
                            cookiePreferences.marketing ? 'bg-blue-600' : 'bg-slate-300'
                          }`}
                        >
                          <div className={`w-5 h-5 bg-white rounded-full transition-transform duration-200 ${
                            cookiePreferences.marketing ? 'translate-x-6' : 'translate-x-0.5'
                          }`}></div>
                        </button>
                      </div>
                    </div>
                    
                    <div className="flex gap-4 mt-6">
                      <button
                        onClick={savePreferences}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
                      >
                        Save Preferences
                      </button>
                      <button
                        onClick={() => setShowPreferences(!showPreferences)}
                        className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-2 rounded-lg font-medium transition-colors duration-200"
                      >
                        {showPreferences ? 'Hide Details' : 'Show Details'}
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Browser-Specific Instructions</h2>
                <div className="text-slate-600 space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-slate-50 rounded-lg p-4">
                      <h3 className="font-semibold text-slate-900 mb-2">Chrome</h3>
                      <p className="text-sm">Settings → Privacy and security → Cookies and other site data</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <h3 className="font-semibold text-slate-900 mb-2">Firefox</h3>
                      <p className="text-sm">Options → Privacy & Security → Cookies and Site Data</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <h3 className="font-semibold text-slate-900 mb-2">Safari</h3>
                      <p className="text-sm">Preferences → Privacy → Manage Website Data</p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <h3 className="font-semibold text-slate-900 mb-2">Edge</h3>
                      <p className="text-sm">Settings → Cookies and site permissions → Cookies and site data</p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Impact of Disabling Cookies</h2>
                <div className="text-slate-600 space-y-4">
                  <p>If you choose to disable cookies, some features of our website may not function properly:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>You may need to re-enter information more frequently</li>
                    <li>Some personalized features may not work</li>
                    <li>We may not be able to remember your preferences</li>
                    <li>Analytics data may be less accurate</li>
                    <li>Some forms may not function correctly</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Updates to This Policy</h2>
                <div className="text-slate-600 space-y-4">
                  <p>We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. We will notify you of any material changes by posting the updated policy on our website.</p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Contact Us</h2>
                <div className="text-slate-600 space-y-4">
                  <p>If you have any questions about our use of cookies, please contact us:</p>
                  <div className="bg-slate-50 rounded-lg p-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p><strong>Email:</strong> ismailibunjamin.96@gmail.com</p>
                        <p><strong>Phone:</strong> +389 75 259 892</p>
                      </div>
                      <div>
                        <p><strong>Address:</strong> Skopje, North Macedonia</p>
                        <p><strong>Response Time:</strong> Within 48 hours</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Back to Top Button */}
            <div className="text-center mt-12">
              <button
                onClick={scrollToTop}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-soft hover:shadow-lg"
              >
                Back to Top
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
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

export default CookiePolicy;
