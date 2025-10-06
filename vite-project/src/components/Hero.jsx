import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section
      id="hero"
      className="hero"
      style={{
        backgroundImage:'https://t3.ftcdn.net/jpg/07/80/95/16/360_F_780951672_cJzVeOxybkHkCkFDIOGUAlcq2ADIHVO7.jpg',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="hero-text">
        <h1>Explore the World With Us</h1>
        <p className="hero-intro">
          Journey to breathtaking destinations, discover hidden gems, and immerse yourself in new cultures. Adventure awaits at every corner!
        </p>
        <a href="#blog" className="cta-btn">Read Our Blog</a>
      </div>
    </section>
  );
};


export default Hero;
