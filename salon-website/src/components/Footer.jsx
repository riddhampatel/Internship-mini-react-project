import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-columns">
        <div>
          <h4>About</h4>
          <p>Professional salon for all your hair & beauty needs.</p>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            <li>Haircut</li>
            <li>Bridal</li>
            <li>Beauty</li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <p>Email: info@salon.com</p>
          <p>Phone: +91 1234567890</p>
        </div>
        <div>
          <h4>Follow Us</h4>
          <ul>
            <li>Instagram</li>
            <li>Facebook</li>
            <li>Twitter</li>
          </ul>
        </div>
      </div>
      <p className="copyright">© 2025 Luminé. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
