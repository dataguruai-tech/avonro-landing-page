import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import WebsiteShowcase from './components/WebsiteShowcase';
import HowItWorks from './components/HowItWorks';
import ComparisonTable from './components/ComparisonTable';
import InteractiveDemo from './components/InteractiveDemo';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import DemoPage from './components/DemoPage';
import ConnectPage from './components/ConnectPage';
import Blog from './components/Blog';

const LandingPage: React.FC = () => {
  return (
    <main>
      <Hero />
      <PainPoints />
      <HowItWorks />
      <ComparisonTable />
      <InteractiveDemo />
      <WebsiteShowcase />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Blog />
    </main>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen overflow-x-hidden flex flex-col justify-between">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/demo" element={<DemoPage />} />
          <Route path="/connect" element={<ConnectPage />} />
        </Routes>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;