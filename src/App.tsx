import React, { useState, useEffect, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Mail,
  ExternalLink,
  Menu,
  X,
  Code,
  Database,
  Server,
  BarChart3,
  Shield,
  Rocket
} from 'lucide-react';

// Components - eager load (above the fold)
import Hero from './components/Hero';
import About from './components/About';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import ErrorBoundary from './components/ErrorBoundary';

// Components - lazy load (below the fold)
const Projects = lazy(() => import('./components/Projects'));
const Resume = lazy(() => import('./components/Resume'));
const Contact = lazy(() => import('./components/Contact'));

// Data
import { projects } from '../data/projects';
import { skills } from '../data/skills';
import { experience } from '../data/resume';

function LoadingFallback({ message = 'Loading...' }: { message?: string }) {
  return (
    <motion.div className="flex items-center justify-center min-h-[300px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div
        className="w-8 h-8 border-2 border-cyan-500/30 border-t-cyan-500 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
    </motion.div>
  );
}

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-primary text-primary overflow-x-hidden">
        {/* Animated Background */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 gradient-bg opacity-50" />
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl animate-pulse" />
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl animate-pulse delay-1000" />
            <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse delay-2000" />
          </div>
        </div>

        <Navigation 
          scrolled={scrolled} 
          mobileMenuOpen={mobileMenuOpen} 
          setMobileMenuOpen={setMobileMenuOpen} 
        />

        <main className="flex-grow">
          <Hero />
          <About skills={skills} />
          
          <Suspense fallback={<LoadingFallback message="Loading projects..." />}>
            <Projects projects={projects} />
          </Suspense>
          
          <Suspense fallback={<LoadingFallback message="Loading resume..." />}>
            <Resume experience={experience} />
          </Suspense>
          
          <Suspense fallback={<LoadingFallback message="Loading contact..." />}>
            <Contact />
          </Suspense>
        </main>
        
        <Footer />

        {/* Floating Elements */}
        <div className="fixed top-10 right-10 w-20 h-20 bg-cyan-500/20 rounded-full animate-pulse pointer-events-none" />
        <div className="fixed bottom-10 left-10 w-16 h-16 bg-purple-500/20 rounded-full animate-pulse delay-1000 pointer-events-none" />
      </div>
    </ErrorBoundary>
  );
}

export default App;