import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Development from './components/Development';
import Marketing from './components/Marketing';
import Research from './components/Research';
import SustainableSolutions from './components/SustainableSolutions';
import MarketingSolutions from './components/MarketingSolutions';
import ResearchSolutions from './components/ResearchSolutions';
import Goals from './components/Goals';
import ContactForm from './components/ContactForm';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function NotFound() {
  return <div>Page Not Found. <a href="/">Go back to the home page.</a></div>;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/development" element={<Development />} />
        <Route path="/marketing" element={<Marketing />} />
        <Route path="/research" element={<Research />} />
        <Route path="/contact" element={<ContactForm />} />
        <Route path="/researchsolutions" element={<ResearchSolutions />} />
        <Route path="/marketingsolutions" element={<MarketingSolutions />} />
        <Route path="/sustainablesolutions" element={<SustainableSolutions />} />
        <Route path="/goals" element={<Goals />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
