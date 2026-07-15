import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import EngineeringPlaygrounds from './components/EngineeringPlaygrounds';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    // Update the document title
    document.title = 'Kadimi Vijaya Nagendra  | Portfolio';

    // Add dark mode class if user prefers dark mode
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors">
      <Header />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <EngineeringPlaygrounds />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;