import React from 'react';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div>
      <Header />
      <div className="main-sections">
        <About />
        <Skills />
        <Projects />
        <Contact />
      </div>
      <footer style={{ textAlign: 'center', padding: '20px', background: '#222', color: '#fff' }}>
        © 2025 Muhammad Haseeb Sheikh
      </footer>
    </div>
  );
}

export default App;
