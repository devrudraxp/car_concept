import React, { useState } from 'react';
import './App.css';

import Header from './Components/Header';
import Footer from './Components/Footer';
import CTA from './Components/CTA';
import Testimonials from './Components/Testimonials';

import Home from './Pages/Home/Home';
import About from './Pages/About/About';
import Products from './Pages/Products/Products';
import Services from './Pages/Services/Services';
import Contact from './Pages/Contact/Contact';
import FAQs from './Pages/FQSs/FAQs';

function App() {
  const [page, setPage] = useState('Home');

  const renderPage = () => {
    switch (page) {
      case 'About': return <About />;
      case 'Products': return <Products />;
      case 'Services': return <Services />;
      case 'Contact': return <Contact />;
      case 'FAQs': return <FAQs />;
      default:
        return (
          <>
            <Home />
            <CTA onNavigate={setPage} />
            <Testimonials />
          </>
        );
    }
  };

  return (
    <div className="app">
      <Header onNavigate={setPage} />
      {renderPage()}
      <Footer />
    </div>
  );
}

export default App;