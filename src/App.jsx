import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import ProjectDetail from './components/ProjectDetail';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import OurProducts from './components/OurProducts';
import FAQ from './components/FAQ';

function App() {
  const [selectedPlan, setSelectedPlan] = useState(null);

  return (
    <Router>
      <ScrollToTop />
      <div className="bg-[#020202] text-white relative min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/portfolio/:slug" element={<ProjectDetail />} />
            <Route path="/ourproducts" element={<OurProducts />} />
            <Route path="/products" element={<OurProducts />} />
            <Route path="/pricing" element={<Pricing setSelectedPlan={setSelectedPlan} />} />
            <Route path="/contact" element={<Contact selectedPlan={selectedPlan} />} />
            <Route path="/faq" element={<FAQ />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;