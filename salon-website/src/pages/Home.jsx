import React from 'react';
import './Home.css';
import { IMAGES } from '../assets/images';

const Home = () => {
  return (
    <div className="home">
      <div className="hero">
        <img src={IMAGES.homeHero} alt="Haircut Hero" className="hero-img" />
        <div className="hero-text">
          <h1>Set Yourself – GET A HAIRCUT</h1>
          <button className="cta-btn">Book Now</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
