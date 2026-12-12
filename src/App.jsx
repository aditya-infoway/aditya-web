import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from './components/ScrollToTop';

import Nav from './components/Nav';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Industry from './components/Industry.jsx';
import Review from './components/Review';
import Partners from './components/Partners.jsx';

import Aboutus from "./pages/Aboutus.jsx";
import Contactus from './pages/Contactus';
import Products from "./pages/products";
import Services from './pages/Services';
import Career from './pages/Career';

import Portfolio from './pages/Portfolio.jsx';
import Industries from './pages/Industries.jsx';
import Faq from './components/Faq.jsx';
import Process from './components/Process.jsx';
import Experties from './components/Experties.jsx';
import AdminRedirect from "./pages/AdminRedirect";


function App() {
  return (
    <Router>

      <Nav />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={
          <>
            <Home />
            <About />
            <Process />
            <Industry />
            <Experties />
            <Review />
            <Partners />
            <Faq />
            <Footer />
          </>
        } />

        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<Aboutus />} />
        <Route path="/contact" element={<Contactus />} />
        <Route path="/admin" element={<AdminRedirect />} />
        <Route path="/services" element={<Services />} />
        <Route path="/products" element={<Products />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/career" element={<Career />} />

      </Routes>
    </Router>
  );
}

export default App;
