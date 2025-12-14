import React from 'react';
import './Services.css';
import { IMAGES } from '../assets/images';

const Services = () => {
  return (
    <div className="services">
      <h1>HAIR CUT BELONGS…</h1>
      <div className="services-content">
        <p>Our haircut services are tailored to your style and personality. Get the perfect look today!</p>
        <img src={IMAGES.services} alt="Haircut Service" />
      </div>
    </div>
  );
};

export default Services;
