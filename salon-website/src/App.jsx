import React from 'react';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import Card from './components/Card';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Bridal from './pages/Bridal';
import Contact from './pages/Contact';
import SignIn from './pages/SignIn';

// Images
import { IMAGES } from './assets/images';

function App() {
  return (
    <>
      <Header />

      {/* Home Section */}
      <section id="home">
        <Home />
      </section>

      {/* About Section */}
      <section id="about">
        <About />
      </section>

      {/* Services Section */}
      <section id="services">
        <Services />
      </section>

      {/* Bridal Section */}
      <section id="bridal">
        <Bridal />
      </section>

      {/* Promise / Aim Section */}
      <section id="promise" className="promise" style={{ padding: '4rem 2rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
            flexWrap: 'wrap',
          }}
        >
          <Card
            icon={IMAGES.cardTeam}
            title="Professional Team"
            description="Experienced stylists to handle all hair & beauty services."
          />
          <Card
            icon={IMAGES.cardScissors}
            title="Quality Service"
            description="We provide top quality haircuts and beauty treatments."
          />
          <Card
            icon={IMAGES.cardHandshake}
            title="Customer Focus"
            description="Your satisfaction is our top priority."
          />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <Contact />
      </section>

      {/* Sign In Section */}
      <section id="signin">
        <SignIn />
      </section>

      <Footer />
    </>
  );
}

export default App;
