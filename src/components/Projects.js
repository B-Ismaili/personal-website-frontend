import React, { useState } from 'react';
import { ArrowTopRightOnSquareIcon, CodeBracketIcon, ChevronLeftIcon, ChevronRightIcon, EyeIcon, StarIcon } from '@heroicons/react/24/outline';

const Projects = ({ projects }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const projectsPerPage = 3;

  // Get featured projects first, then others
  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);
  const allProjects = [...featuredProjects, ...otherProjects];
  
  const totalPages = Math.ceil(allProjects.length / projectsPerPage);
  const currentProjects = allProjects.slice(
    currentIndex * projectsPerPage,
    (currentIndex + 1) * projectsPerPage
  );

  // Mobile: individual project index
  const [mobileIndex, setMobileIndex] = useState(0);

  const nextPage = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  // Mobile navigation functions
  const nextMobileProject = () => {
    setMobileIndex((prev) => (prev + 1) % allProjects.length);
  };

  const prevMobileProject = () => {
    setMobileIndex((prev) => (prev - 1 + allProjects.length) % allProjects.length);
  };

  const getProjectIcon = (technologies) => {
    if (technologies?.includes('React')) return '⚛️';
    if (technologies?.includes('Vue')) return '💚';
    if (technologies?.includes('Laravel')) return '🔴';
    if (technologies?.includes('Node')) return '🟢';
    return '💻';
  };

  return (
    <section id="projects" className="section-padding bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-blue-900 relative overflow-hidden">
      <div className="container-custom">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 sm:mb-16 md:mb-20 lg:mb-24 animate-fade-in-up px-4">
            <div className="inline-flex items-center px-4 py-2 sm:px-6 sm:py-3 md:px-8 md:py-4 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-blue-200/50 dark:border-blue-700/50 text-blue-700 dark:text-blue-300 text-xs sm:text-sm font-semibold mb-6 sm:mb-8 md:mb-10 shadow-soft">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 md:w-2.5 md:h-2.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mr-2 sm:mr-3 md:mr-4 animate-pulse-slow"></div>
              Portfolio
            </div>
            <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display text-slate-900 dark:text-white mb-4 sm:mb-6 md:mb-8 lg:mb-10 leading-tight">
              My <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent animate-gradient">Projects</span>
            </h2>
            <p className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl text-slate-600 dark:text-slate-400 max-w-5xl mx-auto leading-relaxed font-body">
              Clean, modern projects that showcase my skills and passion for creating beautiful digital experiences.
            </p>
          </div>

          {/* Projects Gallery */}
          <div className="relative animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            {/* Mobile Navigation Arrows */}
            {allProjects.length > 1 && (
              <>
                <button
                  onClick={prevMobileProject}
                  className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-slate-200/50 dark:border-slate-600/50 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-500 shadow-soft hover:shadow-xl z-10 group block md:hidden"
                >
                  <ChevronLeftIcon className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform duration-300" />
                </button>
                <button
                  onClick={nextMobileProject}
                  className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-slate-200/50 dark:border-slate-600/50 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-500 shadow-soft hover:shadow-xl z-10 group block md:hidden"
                >
                  <ChevronRightIcon className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform duration-300" />
                </button>
              </>
            )}

            {/* Desktop Navigation Arrows */}
            {totalPages > 1 && (
              <>
                <button
                  onClick={prevPage}
                  className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 sm:-translate-x-8 w-12 h-12 sm:w-16 sm:h-16 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-slate-200/50 dark:border-slate-600/50 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-500 shadow-soft hover:shadow-xl z-10 group hidden md:flex"
                >
                  <ChevronLeftIcon className="w-6 h-6 sm:w-8 sm:h-8 group-hover:scale-110 transition-transform duration-300" />
                </button>
                <button
                  onClick={nextPage}
                  className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 sm:translate-x-8 w-12 h-12 sm:w-16 sm:h-16 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-slate-200/50 dark:border-slate-600/50 rounded-full flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-500 shadow-soft hover:shadow-xl z-10 group hidden md:flex"
                >
                  <ChevronRightIcon className="w-6 h-6 sm:w-8 sm:h-8 group-hover:scale-110 transition-transform duration-300" />
                </button>
              </>
            )}

            {/* Projects Grid - Mobile: Single card with sliding, Desktop: Grid */}
            <div className="block md:hidden">
              {/* Mobile: Single card with sliding */}
              <div className="relative overflow-hidden">
                <div 
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${mobileIndex * 100}%)` }}
                >
                  {allProjects.map((project, index) => (
                    <div
                      key={project.id}
                      className="w-full flex-shrink-0 px-4"
                    >
                      <div className="group relative animate-fade-in-up h-full">
                        {/* Project Card */}
                        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden border border-slate-200/50 dark:border-slate-700/50 h-full flex flex-col">
                          {/* Project Image */}
                          <div className="relative h-48 sm:h-56 md:h-64 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-700 dark:to-slate-600 overflow-hidden">
                            {project.image ? (
                              <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <div className="text-6xl sm:text-7xl md:text-8xl opacity-60 group-hover:opacity-80 transition-opacity duration-500">
                                  {getProjectIcon(project.technologies)}
                                </div>
                              </div>
                            )}
                            
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                              <div className="flex space-x-3 sm:space-x-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                {project.live_url && (
                                  <a
                                    href={project.live_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-12 h-12 sm:w-14 sm:h-14 bg-white/90 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-lg group/btn"
                                  >
                                    <EyeIcon className="w-6 h-6 sm:w-7 sm:h-7 group-hover/btn:scale-110 transition-transform duration-300" />
                                  </a>
                                )}
                                {project.github_url && (
                                  <a
                                    href={project.github_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-12 h-12 sm:w-14 sm:h-14 bg-white/90 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-lg group/btn"
                                  >
                                    <CodeBracketIcon className="w-6 h-6 sm:w-7 sm:h-7 group-hover/btn:scale-110 transition-transform duration-300" />
                                  </a>
                                )}
                              </div>
                            </div>

                            {/* Featured Badge */}
                            {project.featured && (
                              <div className="absolute top-3 right-3 sm:top-4 sm:right-4">
                                <div className="flex items-center space-x-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-2 py-1 sm:px-3 sm:py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-lg">
                                  <StarIcon className="w-3 h-3 sm:w-4 sm:h-4" />
                                  <span>Featured</span>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Project Content */}
                          <div className="p-4 sm:p-6 flex flex-col flex-grow">
                            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2 sm:mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                              {project.title}
                            </h3>
                            
                            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mb-3 sm:mb-4 line-clamp-3 leading-relaxed flex-grow">
                              {project.description}
                            </p>

                            {/* Technologies */}
                            {project.technologies && project.technologies.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                                {project.technologies.slice(0, 3).map((tech, techIndex) => (
                                  <span
                                    key={techIndex}
                                    className="px-2 py-1 sm:px-3 sm:py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs sm:text-sm rounded-full font-medium"
                                  >
                                    {tech}
                                  </span>
                                ))}
                                {project.technologies.length > 3 && (
                                  <span className="px-2 py-1 sm:px-3 sm:py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 text-xs sm:text-sm rounded-full font-medium">
                                    +{project.technologies.length - 3}
                                  </span>
                                )}
                              </div>
                            )}

                            {/* Action Buttons */}
                            <div className="flex gap-2 sm:gap-3 mt-auto">
                              {project.live_url && (
                                <a
                                  href={project.live_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 sm:py-2.5 px-3 sm:px-4 text-center font-semibold rounded-lg flex items-center justify-center space-x-1.5 sm:space-x-2 transition-all duration-300 shadow-md hover:shadow-lg group text-sm sm:text-base"
                                >
                                  <EyeIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform duration-300" />
                                  <span>View</span>
                                </a>
                              )}
                              {project.github_url && (
                                <a
                                  href={project.github_url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex-1 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 py-2 sm:py-2.5 px-3 sm:px-4 text-center font-semibold rounded-lg flex items-center justify-center space-x-1.5 sm:space-x-2 transition-all duration-300 shadow-md hover:shadow-lg group text-sm sm:text-base"
                                >
                                  <CodeBracketIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:scale-110 transition-transform duration-300" />
                                  <span>Code</span>
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Desktop: Grid Layout */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
              {currentProjects.map((project, index) => (
                <div
                  key={project.id}
                  className="group relative animate-fade-in-up h-full"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Project Card */}
                  <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden border border-slate-200/50 dark:border-slate-700/50 h-full flex flex-col">
                    {/* Project Image */}
                    <div className="relative h-64 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-700 dark:to-slate-600 overflow-hidden">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <div className="text-8xl opacity-60 group-hover:opacity-80 transition-opacity duration-500">
                            {getProjectIcon(project.technologies)}
                          </div>
                        </div>
                      )}
                      
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                        <div className="flex space-x-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                          {project.live_url && (
                            <a
                              href={project.live_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-lg group/btn"
                            >
                              <EyeIcon className="w-7 h-7 group-hover/btn:scale-110 transition-transform duration-300" />
                            </a>
                          )}
                          {project.github_url && (
                            <a
                              href={project.github_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-lg group/btn"
                            >
                              <CodeBracketIcon className="w-7 h-7 group-hover/btn:scale-110 transition-transform duration-300" />
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Featured Badge */}
                      {project.featured && (
                        <div className="absolute top-4 right-4">
                          <div className="flex items-center space-x-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg">
                            <StarIcon className="w-4 h-4" />
                            <span>Featured</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Project Content */}
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                        {project.title}
                      </h3>
                      
                      <p className="text-slate-600 dark:text-slate-400 mb-4 line-clamp-3 leading-relaxed flex-grow">
                        {project.description}
                      </p>

                      {/* Technologies */}
                      {project.technologies && project.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.technologies.slice(0, 3).map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm rounded-full font-medium"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 3 && (
                            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 text-sm rounded-full font-medium">
                              +{project.technologies.length - 3}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-3 mt-auto">
                        {project.live_url && (
                          <a
                            href={project.live_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 px-4 text-center font-semibold rounded-lg flex items-center justify-center space-x-2 transition-all duration-300 shadow-md hover:shadow-lg group"
                          >
                            <EyeIcon className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                            <span>View</span>
                          </a>
                        )}
                        {project.github_url && (
                          <a
                            href={project.github_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 py-2.5 px-4 text-center font-semibold rounded-lg flex items-center justify-center space-x-2 transition-all duration-300 shadow-md hover:shadow-lg group"
                          >
                            <CodeBracketIcon className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
                            <span>Code</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Pagination Dots */}
            <div className="block md:hidden mt-8">
              <div className="flex justify-center space-x-3">
                {Array.from({ length: allProjects.length }, (_, index) => (
                  <button
                    key={index}
                    onClick={() => setMobileIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-500 ${
                      index === mobileIndex
                        ? 'bg-blue-600 scale-125 shadow-lg'
                        : 'bg-slate-300 hover:bg-slate-400 hover:scale-110'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Desktop Pagination Dots */}
            <div className="hidden md:flex justify-center mt-12 space-x-3">
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-500 ${
                    index === currentIndex
                      ? 'bg-blue-600 scale-125 shadow-lg'
                      : 'bg-slate-300 hover:bg-slate-400 hover:scale-110'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Empty State */}
          {allProjects.length === 0 && (
            <div className="text-center py-24 animate-fade-in-up">
              <div className="w-32 h-32 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-soft">
                <CodeBracketIcon className="w-16 h-16 text-slate-400" />
              </div>
              <h3 className="text-2xl font-display text-slate-900 dark:text-white mb-4">No projects yet</h3>
              <p className="text-slate-600 dark:text-slate-400">Projects will appear here soon.</p>
            </div>
          )}

          {/* Call to Action */}
          <div className="text-center mt-20 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200/50 dark:border-slate-700/50 rounded-2xl p-12 max-w-4xl mx-auto shadow-soft">
              <h3 className="text-3xl font-display text-slate-900 dark:text-white mb-6">Let's work together</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-8 text-lg leading-relaxed max-w-2xl mx-auto">
                Ready to bring your ideas to life? I'd love to hear about your project and discuss how we can create something amazing together.
              </p>
              <a
                href="#contact"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-xl inline-flex items-center group transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <ArrowTopRightOnSquareIcon className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform duration-300" />
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;