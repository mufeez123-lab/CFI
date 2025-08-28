import React from 'react';
import Header from './components/Header';
import About from './components/About';
import Gallery from './components/Gallery';
import News from './components/News';
import Members from './components/Members';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-gray-50 font-sans leading-relaxed">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <About />
        <Gallery />
        <News />
        <Members />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;