import React, { useEffect, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';
import { ThemeProvider } from './components/ThemeProvider';
import ToastContainer from './components/Toast';
import SEO from './components/SEO';
import LoadingSpinner from './components/LoadingSpinner';
import apiService from './services/api';
import { mockProfile, mockProjects } from './data/mockData';
import useStore from './store/useStore';
import './App.css';

// Lazy load components for code splitting
const Services = React.lazy(() => import('./components/Services'));
const Resume = React.lazy(() => import('./components/Resume'));
const PrivacyPolicy = React.lazy(() => import('./components/PrivacyPolicy'));
const TermsOfService = React.lazy(() => import('./components/TermsOfService'));
const CookiePolicy = React.lazy(() => import('./components/CookiePolicy'));

const App: React.FC = () => {
  const { 
    profile, 
    projects, 
    isLoading, 
    setProfile, 
    setProjects, 
    setLoading
  } = useStore();

  useEffect(() => {
    const fetchData = async (): Promise<void> => {
      setLoading(true);
      try {
        // Try to fetch from API first, fallback to mock data
        const [profileRes, projectsRes] = await Promise.allSettled([
          apiService.getProfiles(),
          apiService.getProjects()
        ]);
        
        const profileData = profileRes.status === 'fulfilled' && profileRes.value.data[0] 
          ? profileRes.value.data[0] 
          : mockProfile;
        
        const projectsData = projectsRes.status === 'fulfilled' 
          ? projectsRes.value.data 
          : mockProjects;

        setProfile(profileData);
        setProjects(projectsData);
      } catch (error) {
        console.error('Error fetching data, using mock data:', error);
        // Fallback to mock data
        setProfile(mockProfile);
        setProjects(mockProjects);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [setProfile, setProjects, setLoading]);

  if (isLoading) {
    return <LoadingSpinner size="xl" className="min-h-screen" />;
  }

  return (
    <HelmetProvider>
      <ThemeProvider>
        <ErrorBoundary>
          <Router>
            <div className="App">
              <SEO />
              <Header />
              <Suspense fallback={<LoadingSpinner size="xl" className="min-h-screen" />}>
                <Routes>
                  <Route path="/" element={
                    <>
                      <Hero profile={profile} />
                      <About profile={profile} />
                      <Projects projects={projects} />
                      <Services />
                      <Contact profile={profile} />
                    </>
                  } />
                  <Route path="/services" element={<Services />} />
                  <Route path="/resume" element={<Resume />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                  <Route path="/terms-of-service" element={<TermsOfService />} />
                  <Route path="/cookie-policy" element={<CookiePolicy />} />
                </Routes>
              </Suspense>
              <Footer profile={profile} />
              <ToastContainer />
            </div>
          </Router>
        </ErrorBoundary>
      </ThemeProvider>
    </HelmetProvider>
  );
};

export default App;
