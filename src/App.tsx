import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { WorkPage } from './pages/WorkPage';
import { ContactPage } from './pages/ContactPage';
import { AboutPage } from './pages/AboutPage';
import { useEffect } from 'react';

function ScrollToTop() {
const { pathname } = useLocation();

useEffect(() => {
window.scrollTo(0, 0);
}, [pathname]);

return null;
}

export default function App() {
return (
<Router>
<div className="min-h-screen bg-white">
<ScrollToTop />
<Navbar />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/work" element={<WorkPage />} />
<Route path="/about" element={<AboutPage />} />
<Route path="/contact" element={<ContactPage />} />
<Route path="*" element={<Navigate to="/" replace />} />
</Routes>
<Footer />
</div>
</Router>
);
}
