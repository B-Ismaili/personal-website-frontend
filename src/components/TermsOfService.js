import React from 'react';
import { 
  DocumentTextIcon, 
  ScaleIcon, 
  ShieldCheckIcon, 
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const TermsOfService = () => {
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
              <div className="inline-flex items-center px-6 py-3 rounded-full bg-green-50 border border-green-200 text-green-700 text-sm font-semibold mb-6">
                <ScaleIcon className="w-5 h-5 mr-2" />
                Terms of Service
              </div>
              <h1 className="text-4xl lg:text-5xl font-display text-slate-900 mb-6">Terms of Service</h1>
              <p className="text-lg text-slate-600">Last updated: December 2024</p>
            </div>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                  <CheckCircleIcon className="w-6 h-6 mr-3 text-green-600" />
                  1. Acceptance of Terms
                </h2>
                <div className="text-slate-600 space-y-4">
                  <p>By accessing and using this website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.</p>
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-yellow-800"><strong>Important:</strong> These terms constitute a legally binding agreement between you and Bunjamin Ismaili.</p>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                  <DocumentTextIcon className="w-6 h-6 mr-3 text-blue-600" />
                  2. Description of Service
                </h2>
                <div className="text-slate-600 space-y-4">
                  <p>Bunjamin Ismaili provides web development services. The services include but are not limited to:</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-slate-50 rounded-lg p-4">
                      <h3 className="font-semibold text-slate-900 mb-2">Development Services</h3>
                      <ul className="text-sm space-y-1">
                        <li>• Custom web application development</li>
                        <li>• Mobile application development</li>
                        <li>• API development and integration</li>
                        <li>• Database design and optimization</li>
                      </ul>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <h3 className="font-semibold text-slate-900 mb-2">Support Services</h3>
                      <ul className="text-sm space-y-1">
                        <li>• Technical support and maintenance</li>
                        <li>• Performance optimization</li>
                        <li>• Security audits and updates</li>
                        <li>• Ongoing project management</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                  <ShieldCheckIcon className="w-6 h-6 mr-3 text-blue-600" />
                  3. Client Responsibilities
                </h2>
                <div className="text-slate-600 space-y-4">
                  <p>Clients are responsible for:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Providing accurate and complete project requirements</li>
                    <li>Timely feedback and approval of deliverables</li>
                    <li>Payment according to agreed terms</li>
                    <li>Providing necessary access to systems and resources</li>
                    <li>Maintaining confidentiality of proprietary information</li>
                    <li>Compliance with applicable laws and regulations</li>
                    <li>Providing necessary content and materials</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                  <DocumentTextIcon className="w-6 h-6 mr-3 text-green-600" />
                  4. Payment Terms
                </h2>
                <div className="text-slate-600 space-y-4">
                  <p>Payment terms will be specified in individual project agreements. Generally:</p>
                  <div className="bg-slate-50 rounded-lg p-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-3">Payment Schedule</h3>
                        <ul className="space-y-2 text-sm">
                          <li>• Projects may require a deposit before work begins</li>
                          <li>• Milestone-based payments for larger projects</li>
                          <li>• Final payment upon project completion</li>
                          <li>• Recurring services billed monthly</li>
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-3">Payment Methods</h3>
                        <ul className="space-y-2 text-sm">
                          <li>• Bank transfers (preferred)</li>
                          <li>• Credit card payments</li>
                          <li>• PayPal and other digital wallets</li>
                          <li>• Cryptocurrency (by arrangement)</li>
                        </ul>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-200">
                      <p className="text-sm"><strong>Late Payment Policy:</strong> Invoices are typically due within 30 days. Late payments may incur additional fees of 1.5% per month.</p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                  <ShieldCheckIcon className="w-6 h-6 mr-3 text-purple-600" />
                  5. Intellectual Property
                </h2>
                <div className="text-slate-600 space-y-4">
                  <p>Unless otherwise specified in writing:</p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-slate-50 rounded-lg p-4">
                      <h3 className="font-semibold text-slate-900 mb-3">Client Ownership</h3>
                      <ul className="text-sm space-y-1">
                        <li>• Client retains ownership of existing IP</li>
                        <li>• Work product becomes client property upon full payment</li>
                        <li>• Client receives all source code and documentation</li>
                        <li>• Client can modify and distribute the work</li>
                      </ul>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <h3 className="font-semibold text-slate-900 mb-3">Service Provider Rights</h3>
                      <ul className="text-sm space-y-1">
                        <li>• Retains rights to general methodologies</li>
                        <li>• Can use work for portfolio purposes</li>
                        <li>• Open source components remain under their licenses</li>
                        <li>• Can reference project in case studies</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
                  <ExclamationTriangleIcon className="w-6 h-6 mr-3 text-orange-600" />
                  6. Confidentiality
                </h2>
                <div className="text-slate-600 space-y-4">
                  <p>Both parties agree to maintain confidentiality of sensitive information shared during the course of the project. This includes but is not limited to:</p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                      <h3 className="font-semibold text-orange-900 mb-2">Business Information</h3>
                      <ul className="text-sm text-orange-800 space-y-1">
                        <li>• Business strategies and plans</li>
                        <li>• Financial information</li>
                        <li>• Customer and user data</li>
                        <li>• Marketing strategies</li>
                      </ul>
                    </div>
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                      <h3 className="font-semibold text-orange-900 mb-2">Technical Information</h3>
                      <ul className="text-sm text-orange-800 space-y-1">
                        <li>• Technical specifications and code</li>
                        <li>• Proprietary algorithms and processes</li>
                        <li>• System architecture details</li>
                        <li>• Security configurations</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Limitation of Liability</h2>
                <div className="text-slate-600 space-y-4">
                  <p>To the maximum extent permitted by law, Bunjamin Ismaili shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses resulting from your use of the service.</p>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-red-800"><strong>Disclaimer:</strong> Our total liability for any claims arising from these terms or your use of our services shall not exceed the total amount paid by you for the services in the 12 months preceding the claim.</p>
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Termination</h2>
                <div className="text-slate-600 space-y-4">
                  <p>Either party may terminate services with written notice. Upon termination:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Client will pay for all work completed up to the termination date</li>
                    <li>Confidentiality obligations continue indefinitely</li>
                    <li>Intellectual property rights are transferred as specified in the agreement</li>
                    <li>All project materials will be delivered to the client</li>
                    <li>Any ongoing support obligations will be clearly defined</li>
                  </ul>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Governing Law</h2>
                <div className="text-slate-600 space-y-4">
                  <p>These terms shall be governed by and construed in accordance with the laws of the State of New York, without regard to its conflict of law provisions.</p>
                  <p>Any disputes arising from these terms or your use of our services shall be resolved through binding arbitration in New York, NY.</p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Changes to Terms</h2>
                <div className="text-slate-600 space-y-4">
                  <p>We reserve the right to modify these terms at any time. We will notify clients of any material changes via email or through our website.</p>
                  <p>Continued use of our services after such modifications constitutes acceptance of the updated terms.</p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">11. Contact Information</h2>
                <div className="text-slate-600 space-y-4">
                  <p>For questions about these Terms of Service, please contact us:</p>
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

export default TermsOfService;

