/* eslint-disable no-unused-vars */
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ScrollToTop2 from './ScrollToTop2';
import Home from './components/Home';
import About from './components/About';
import Development from './components/Development';
import Marketing from './components/Marketing';
import Research from './components/Research';
import SustainableSolutions from './components/SustainableSolutions';
import MarketingSolutions from './components/MarketingSolutions';
import ResearchSolutions from './components/ResearchSolutions';
import SDGs from './components/sdgs';
import ContactForm from './components/ContactForm';


function App() {
  return (
    <Router>
      <ScrollToTop2 />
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
        <Route path="/SDGs" element={<sdgs />} />
      </Routes>
    </Router>
  );
}

export default App;
