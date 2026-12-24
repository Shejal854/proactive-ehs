import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import SiteLayout from './components/SiteLayout.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ApproachPage from './pages/ApproachPage.jsx';
import ChemicalsPage from './pages/ChemicalsPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import HomePage from './pages/HomePage.jsx';
import IndustriesPage from './pages/IndustriesPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import ServiceDetailPage from './pages/ServiceDetailPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import { services } from './data/services.js';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <SiteLayout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        {services.map(service => (
          <Route
            key={service.slug}
            path={`/${service.slug}`}
            element={<ServiceDetailPage service={service} />}
          />
        ))}
        <Route path="/chemicals" element={<ChemicalsPage />} />
        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/approach" element={<ApproachPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SiteLayout>
  );
}
