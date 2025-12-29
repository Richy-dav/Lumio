import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';

import Home from '../pages/Home.jsx';
import Services from '../pages/Services.jsx';
import Work from '../pages/Work.jsx';
import Project from '../pages/Project.jsx';
import About from '../pages/About.jsx';
import Pricing from '../pages/Pricing.jsx';
import Contact from '../pages/Contact.jsx';
import Legal from '../pages/Legal.jsx';

function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<Project />} />
        <Route path="/about" element={<About />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/legal/:type" element={<Legal />} />
      </Route>
    </Routes>
  );
}

export default AppRouter;
