import React from 'react';
import Hero from './components/Hero';
import Biography from './components/Biography';
import Discography from './components/Discography';
import VideoPortal from './components/VideoPortal';
import Manifesto from './components/Manifesto';

function App() {
  return (
    <>
      <main>
        <Hero />
        <Biography />
        <Discography />
        <VideoPortal />
        <Manifesto />
      </main>
      <footer className="section-container" style={{ textAlign: 'center', padding: 'var(--spacing-md)' }}>
        <p style={{ opacity: 0.6 }}>&copy; {new Date().getFullYear()} David Appleton. Todos los derechos reservados.</p>
      </footer>
    </>
  );
}

export default App;
