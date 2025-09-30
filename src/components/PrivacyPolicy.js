import React from 'react';
import { ShieldCheckIcon, DocumentTextIcon, EyeIcon, TrashIcon } from '@heroicons/react/24/outline';

const PrivacyPolicy = () => {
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
              <div className="inline-flex items-center px-6 py-3 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-sm font-semibold mb-6">
                <ShieldCheckIcon className="w-5 h-5 mr-2" />
                Privacy Policy
              </div>
              <h1 className="text-4xl lg:text-5xl font-display text-slate-900 mb-6">Privacy Policy</h1>
              <p className="text-lg text-slate-600">Last updated: December 2024</p>
            </div>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                  <DocumentTextIcon className="w-6 h-6 mr-3 text-blue-600" />
                  1. Information We Collect
                </h2>
                <div className="text-slate-600 space-y-4">
                  <p>We collect information you provide directly to us, such as when you:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Fill out our contact form</li>
                    <li>Subscribe to our newsletter</li>
                    <li>Communicate with us via email or phone</li>
                    <li>Use our services</li>
                  </ul>
                  <p>The types of information we may collect include:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Name and contact information (email address, phone number)</li>
                    <li>Company information (if applicable)</li>
                    <li>Project details and requirements</li>
                    <li>Communication preferences</li>
                    <li>Website usage data and analytics</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                  <EyeIcon className="w-6 h-6 mr-3 text-blue-600" />
                  2. How We Use Your Information
                </h2>
                <div className="text-slate-600 space-y-4">
                  <p>We use the information we collect to:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Provide, maintain, and improve our services</li>
                    <li>Respond to your inquiries and provide customer support</li>
                    <li>Send you technical notices, updates, and administrative messages</li>
                    <li>Send you newsletters and marketing communications (with your consent)</li>
                    <li>Process transactions and send related information</li>
                    <li>Monitor and analyze trends and usage</li>
                    <li>Personalize your experience on our website</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Information Sharing and Disclosure</h2>
                <div className="text-slate-600 space-y-4">
                  <p>We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except in the following circumstances:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>With service providers who assist us in operating our website and conducting our business</li>
                    <li>When required by law or to protect our rights</li>
                    <li>In connection with a merger, acquisition, or sale of assets</li>
                    <li>With your explicit consent</li>
                    <li>To prevent fraud or security threats</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Data Security</h2>
                <div className="text-slate-600 space-y-4">
                  <p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>SSL encryption for data transmission</li>
                    <li>Secure servers and databases</li>
                    <li>Regular security audits and updates</li>
                    <li>Access controls and authentication</li>
                    <li>Employee training on data protection</li>
                  </ul>
                  <p className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <strong>Note:</strong> While we strive to protect your personal information, no method of transmission over the internet or electronic storage is 100% secure.
                  </p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Cookies and Tracking Technologies</h2>
                <div className="text-slate-600 space-y-4">
                  <p>We use cookies and similar tracking technologies to enhance your experience on our website. You can control cookie settings through your browser preferences.</p>
                  <p>For detailed information about our cookie usage, please see our <a href="/cookie-policy" className="text-blue-600 hover:text-blue-800 underline">Cookie Policy</a>.</p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                  <TrashIcon className="w-6 h-6 mr-3 text-blue-600" />
                  6. Your Rights
                </h2>
                <div className="text-slate-600 space-y-4">
                  <p>You have the right to:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Access and update your personal information</li>
                    <li>Request deletion of your personal information</li>
                    <li>Opt-out of marketing communications</li>
                    <li>Withdraw consent for data processing</li>
                    <li>Request a copy of your data</li>
                    <li>Object to processing of your personal information</li>
                    <li>Data portability (receive your data in a structured format)</li>
                  </ul>
                  <p>To exercise these rights, please contact us using the information provided below.</p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Third-Party Links</h2>
                <div className="text-slate-600 space-y-4">
                  <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to review the privacy policies of any third-party sites you visit.</p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">8. International Data Transfers</h2>
                <div className="text-slate-600 space-y-4">
                  <p>Your information may be transferred to and processed in countries other than your own. We ensure that such transfers comply with applicable data protection laws and implement appropriate safeguards.</p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Children's Privacy</h2>
                <div className="text-slate-600 space-y-4">
                  <p>Our services are not directed to children under 13 years of age. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13, we will take steps to delete such information.</p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Changes to This Policy</h2>
                <div className="text-slate-600 space-y-4">
                  <p>We may update this Privacy Policy from time to time. We will notify you of any changes by:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Posting the new Privacy Policy on this page</li>
                    <li>Updating the "Last updated" date</li>
                    <li>Sending you an email notification (for material changes)</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">11. Contact Us</h2>
                <div className="text-slate-600 space-y-4">
                  <p>If you have any questions about this Privacy Policy or our data practices, please contact us:</p>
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

export default PrivacyPolicy;
