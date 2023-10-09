import React, { useState, useEffect } from 'react';
import './assets/animatecss/animate.css'; 

const GoldenStars = () => {
  const [stars, setStars] = useState([]);

  // Function to generate random appearance for stars
  const generateStars = () => {
    const newStars = [];

    for (let i = 0; i < 5; i++) {
      const size = `${Math.random() * 20 + 10}px`; // Randomize star sizes
      const top = `${Math.random() * 100}%`;
      const left = `${Math.random() * 100}%`;
      const animationDuration = `${Math.random() * 2 + 1}s`; // Randomize twinkling duration
      const animationDelay = `${Math.random() * 3}s`;

      const starStyle = {
        top,
        left,
        width: size,
        height: size,
        animationDuration,
        animationDelay,
      };

      newStars.push(<div className="star" style={starStyle} key={i}></div>);
    }

    setStars(newStars);
  };

  useEffect(() => {
    // Generate stars initially
    generateStars();

    // Set a timeout to regenerate stars after they disappear
    const intervalId = setInterval(() => {
      generateStars();
    }, 10000); // Regenerate stars every 10 seconds

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  return <div className="golden-stars">{stars}</div>;
};

export default GoldenStars;

