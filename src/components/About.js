import React, { useState, useEffect } from 'react';
import { skillService, experienceService } from '../services/api';
import { mockSkills, mockExperiences } from '../data/mockData';

const About = ({ profile }) => {
  const [skills, setSkills] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Try to fetch from API first, fallback to mock data
        const [skillsRes, experiencesRes] = await Promise.allSettled([
          skillService.getAll(),
          experienceService.getAll()
        ]);
        
        setSkills(
          skillsRes.status === 'fulfilled' && skillsRes.value.data
            ? skillsRes.value.data
            : mockSkills
        );
        setExperiences(
          experiencesRes.status === 'fulfilled' && experiencesRes.value.data
            ? experiencesRes.value.data
            : mockExperiences
        );
      } catch (error) {
        console.error('Error fetching data, using mock data:', error);
        // Fallback to mock data
        setSkills(mockSkills);
        setExperiences(mockExperiences);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const skillCategories = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {});

  // const currentExperience = experiences.find(exp => exp.current);

  if (loading) {
    return (
      <section id="about" className="section-padding bg-slate-50 relative overflow-hidden">
        <div className="container-custom">
          <div className="animate-pulse">
            <div className="h-8 bg-slate-200 rounded w-1/4 mx-auto mb-8"></div>
            <div className="h-4 bg-slate-200 rounded w-3/4 mx-auto mb-4"></div>
            <div className="h-4 bg-slate-200 rounded w-1/2 mx-auto"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="section-padding bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-blue-900 relative overflow-hidden">
      <div className="container-custom">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-8 sm:mb-12 md:mb-16 lg:mb-20 animate-fade-in-up px-4">
            <div className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 md:px-6 md:py-3 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 text-blue-700 dark:text-blue-300 text-xs sm:text-sm font-semibold mb-4 sm:mb-6 md:mb-8 shadow-soft">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-500 rounded-full mr-1.5 sm:mr-2 md:mr-3 animate-pulse-slow"></div>
              About Me
            </div>
            <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display text-slate-900 dark:text-white mb-4 sm:mb-6 md:mb-8">
              About <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Me</span>
            </h2>
            <p className="text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl text-slate-600 dark:text-slate-400 max-w-4xl mx-auto leading-relaxed font-body">
              {profile?.bio || 'I am a passionate developer who loves creating amazing digital experiences.'}
            </p>
          </div>

          {/* Personal Information Cards */}
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16 animate-fade-in-up px-4">
            <div className="card card-hover p-4 sm:p-6 text-center group">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-semibold text-slate-900 dark:text-white mb-1 sm:mb-2">Name</h3>
              <p className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-400">{profile?.name || 'Bunjamin Ismaili'}</p>
            </div>

            <div className="card card-hover p-4 sm:p-6 text-center group">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                </svg>
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-semibold text-slate-900 dark:text-white mb-1 sm:mb-2">Title</h3>
              <p className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-400">{profile?.title || 'Full Stack Developer'}</p>
            </div>

            <div className="card card-hover p-4 sm:p-6 text-center group">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-semibold text-slate-900 dark:text-white mb-1 sm:mb-2">Location</h3>
              <p className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-400">{profile?.location || 'San Francisco, CA'}</p>
            </div>

            <div className="card card-hover p-4 sm:p-6 text-center group">
              <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-sm sm:text-base md:text-lg font-semibold text-slate-900 dark:text-white mb-1 sm:mb-2">Email</h3>
              <p className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-400">{profile?.email || 'bunjamin@example.com'}</p>
            </div>
          </div>

          {/* Skills and Experience Section */}
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 px-4">
            {/* Skills Section */}
            <div className="animate-fade-in-left">
              <div className="card card-hover p-4 sm:p-6 md:p-8 h-full">
                <div className="flex items-center mb-6 sm:mb-8">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mr-3 sm:mr-4">
                    <svg className="w-6 h-6 sm:w-7 sm:h-7 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display text-slate-900 dark:text-white">Technical Skills</h3>
                </div>
                
                <div className="space-y-6 sm:space-y-8">
                  {Object.entries(skillCategories).map(([category, categorySkills]) => (
                    <div key={category}>
                      <h4 className="text-base sm:text-lg font-semibold text-slate-800 dark:text-slate-200 mb-3 sm:mb-4 flex items-center">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mr-2 sm:mr-3"></div>
                        {category}
                      </h4>
                      <div className="grid grid-cols-1 xs:grid-cols-2 gap-2 sm:gap-3">
                        {categorySkills.map((skill) => (
                          <div key={skill.id} className="group">
                            <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                              <div className="flex items-center space-x-1.5 sm:space-x-2">
                                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                  <span className="text-blue-600 dark:text-blue-400 text-xs sm:text-sm font-semibold">
                                    {skill.icon ? (
                                      <i className={skill.icon}></i>
                                    ) : (
                                      skill.name.charAt(0)
                                    )}
                                  </span>
                                </div>
                                <span className="text-xs sm:text-sm font-medium text-slate-900 dark:text-white">{skill.name}</span>
                              </div>
                            </div>
                            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 sm:h-2 overflow-hidden">
                              <div
                                className="gradient-primary h-1.5 sm:h-2 rounded-full transition-all duration-1000 ease-out"
                                style={{ width: `${skill.proficiency}%` }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Experience Section */}
            <div className="animate-fade-in-right">
              <div className="card card-hover p-4 sm:p-6 md:p-8 h-full">
                <div className="flex items-center mb-6 sm:mb-8">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mr-3 sm:mr-4">
                    <svg className="w-6 h-6 sm:w-7 sm:h-7 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                    </svg>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-display text-slate-900 dark:text-white">Work Experience</h3>
                </div>
                
                <div className="space-y-4 sm:space-y-6">
                  {experiences.map((experience, index) => (
                    <div key={experience.id} className="relative group">
                      {index < experiences.length - 1 && (
                        <div className="absolute left-4 sm:left-6 top-10 sm:top-12 w-0.5 h-full bg-slate-200 dark:bg-slate-700"></div>
                      )}
                      <div className="flex items-start">
                        <div className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center z-10 shadow-medium group-hover:scale-110 transition-transform duration-300 ${
                          experience.current 
                            ? 'bg-green-500' 
                            : 'bg-slate-300 dark:bg-slate-600'
                        }`}>
                          <div className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full ${
                            experience.current 
                              ? 'bg-white' 
                              : 'bg-slate-100 dark:bg-slate-400'
                          }`}></div>
                        </div>
                        <div className="ml-3 sm:ml-4 md:ml-6 flex-1">
                          <h4 className="text-sm sm:text-base md:text-lg font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 mb-1">{experience.title}</h4>
                          <p className="text-blue-600 dark:text-blue-400 font-medium text-sm sm:text-base mb-1">{experience.company}</p>
                          <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mb-2 sm:mb-3">
                            {new Date(experience.start_date).toLocaleDateString('en-US', { 
                              month: 'short', 
                              year: 'numeric' 
                            })} - {experience.current ? 'Present' : new Date(experience.end_date).toLocaleDateString('en-US', { 
                              month: 'short', 
                              year: 'numeric' 
                            })}
                          </p>
                          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-xs sm:text-sm mb-2 sm:mb-3">{experience.description}</p>
                          {experience.technologies && experience.technologies.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {experience.technologies.map((tech, techIndex) => (
                                <span
                                  key={techIndex}
                                  className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs rounded-full font-medium hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors duration-300"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;