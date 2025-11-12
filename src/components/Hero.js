import React from 'react';

const Hero = () => {
  const scrollToMenu = () => {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>Welcome to Eat Ventures</h1>
        <p>Experience culinary excellence with our unique fusion of flavors</p>
        <button className="cta-button" onClick={scrollToMenu}>
          View Our Menu
        </button>
      </div>
    </section>
  );
};

export default Hero;