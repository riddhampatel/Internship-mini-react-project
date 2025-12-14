import React from 'react';
import './About.css';
import { IMAGES } from '../assets/images';

const About = () => {
  return (
    <div className="about">
      <h2>About Us</h2>
      <div className="about-content">
        <p>We provide professional hair and beauty services to make you look your best.We provide professional hair and beauty services to make you look your best.We provide professional hair and beauty services to make you look your best.</p>
        <img src={IMAGES.about1} alt="About 1" />
      </div>
      <div className="about-content">
        <img src={IMAGES.about2} alt="About 2" />
        <p>Our team of experienced stylists ensures personalized attention for every client.Our team of experienced stylists ensures personalized attention for every client.Our team of experienced stylists ensures personalized attention for every client.</p>
      </div>
    </div>
  );
};

export default About;
