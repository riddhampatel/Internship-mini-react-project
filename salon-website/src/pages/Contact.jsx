import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact">
      <div className="contact-left">
        <h1>Contact Us</h1>
        <p>
          Have questions or want to book an appointment? Fill out the form and we will get back to you as soon as possible.
        </p>
      </div>
      <div className="contact-right">
        <form>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Email" required />
          <textarea placeholder="Message" required></textarea>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
