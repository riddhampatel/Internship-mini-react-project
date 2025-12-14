import React from 'react';
import './Bridal.css';
import { IMAGES } from '../assets/images';

const Bridal = () => {
  return (
    <div className="bridal">
      <h1>Bridal Collection</h1>
      <div className="bridal-images">
        <img src={IMAGES.bridalBride} alt="Bride" />
        <img src={IMAGES.bridalGroom} alt="Groom" />
      </div>
      <p>Our beauty counselling ensures every bride and groom looks their best on their special day.</p>
    </div>
  );
};

export default Bridal;
