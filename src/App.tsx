import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Stats from './sections/Stats';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import ValueProposition from './sections/ValueProposition';
import AchievementsCertifications from './sections/AchievementsCertifications';
import Contact from './sections/Contact';
import CTA from './sections/CTA';
import Footer from './components/Footer';
import { AppProvider } from './context/AppContext';

function App() {
  return (
    <AppProvider>
      <div className="bg-white dark:bg-gray-950 min-h-screen text-gray-900 dark:text-gray-100 selection:bg-primary-500 selection:text-white">
        <Navbar />
        <main>
          <Hero />
          <Stats />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <ValueProposition />
          <AchievementsCertifications />
          <CTA />
          <Contact />
        </main>
        <Footer />
      </div>
    </AppProvider>
  );
}

export default App;

