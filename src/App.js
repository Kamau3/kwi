import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import Home from './components/Home';
import About from './components/About';
import Development from './components/Development';
import Marketing from './components/Marketing';
import Research from './components/Research';
import ScrollToTop from './ScrollToTop';

import ContactForm from './components/ContactForm';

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
      </Routes>
    </Router>
  );
}

export default App;
