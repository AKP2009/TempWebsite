import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export function Navbar() {
const location = useLocation();
const navigate = useNavigate();
const isHome = location.pathname === '/';
const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

const handleAboutClick = (e: React.MouseEvent) => {
e.preventDefault();
setMobileMenuOpen(false);

if (isHome) {
// Already on home, just scroll
const servicesSection = document.getElementById('services');
if (servicesSection) {
const yOffset = 80; // Scroll lower down the page
const y = servicesSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
window.scrollTo({ top: y, behavior: 'smooth' });
}
} else {
// Navigate to home then scroll
navigate('/');
setTimeout(() => {
const servicesSection = document.getElementById('services');
if (servicesSection) {
const yOffset = 80; // Scroll lower down the page
const y = servicesSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
window.scrollTo({ top: y, behavior: 'smooth' });
}
}, 100);
}
};

const handleServicesClick = (e: React.MouseEvent) => {
e.preventDefault();
const servicesSection = document.getElementById('services');
if (servicesSection) {
const yOffset = 80; // Scroll lower down the page
const y = servicesSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
window.scrollTo({ top: y, behavior: 'smooth' });
}
};

const handleHomeServicesClick = (e: React.MouseEvent) => {
e.preventDefault();
setMobileMenuOpen(false);
const servicesSection = document.getElementById('services');
if (servicesSection) {
const yOffset = 80; // Scroll lower down the page
const y = servicesSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
window.scrollTo({ top: y, behavior: 'smooth' });
}
};

return (
<nav className="bg-black text-white">
<div className="container mx-auto px-4 py-4">
<div className="flex items-center justify-between">
<Link to="/" onClick={() => setMobileMenuOpen(false)}>
<h1 className="tracking-widest font-thin mt-20 ml-12">lukeluxx LX//</h1>
</Link>

{/* Desktop Menu */}
<div className="hidden md:flex items-center gap-8">
{isHome ? (
<>
<a href="#services" className="text-sm hover:text-white/80 transition-colors" onClick={handleServicesClick}>Services</a>
<a href="#work" className="text-sm hover:text-white/80 transition-colors">Work</a>
<a href="#pricing" className="text-sm hover:text-white/80 transition-colors">Pricing</a>
</>
) : (
<>
<Link to="/" className="text-sm hover:text-white/80 transition-colors">Home</Link>
<Link to="/work" className="text-sm hover:text-white/80 transition-colors">Work</Link>
<Link to="/#services" className="text-sm hover:text-white/80 transition-colors" onClick={handleAboutClick}>About</Link>
<Link to="/contact" className="text-sm hover:text-white/80 transition-colors">Contact</Link>
</>
)}
<Link to="/contact">
<Button variant="outline" size="sm" className="bg-transparent text-white border-white hover:bg-white hover:text-black">
Get Started
</Button>
</Link>
</div>

{/* Mobile Menu Button */}
<Button 
variant="ghost" 
size="sm" 
className="md:hidden text-white hover:bg-white/10"
onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
>
{mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
</Button>
</div>
</div>

{/* Mobile Menu */}
{mobileMenuOpen && (
<div className="md:hidden bg-black border-t border-white/10">
<div className="container mx-auto px-4 py-6 space-y-4">
<Link 
to="/" 
className="block text-sm hover:text-white/80 transition-colors py-2"
onClick={() => setMobileMenuOpen(false)}
>
Home
</Link>
<Link 
to="/work" 
className="block text-sm hover:text-white/80 transition-colors py-2"
onClick={() => setMobileMenuOpen(false)}
>
Work
</Link>
<a 
href="#services" 
className="block text-sm hover:text-white/80 transition-colors py-2"
onClick={isHome ? handleHomeServicesClick : handleAboutClick}
>
About
</a>
<Link 
to="/contact" 
className="block text-sm hover:text-white/80 transition-colors py-2"
onClick={() => setMobileMenuOpen(false)}
>
Contact Us
</Link>
<Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
<Button variant="outline" size="sm" className="w-full bg-transparent text-white border-white hover:bg-white hover:text-black mt-4">
Get Started
</Button>
</Link>
</div>
</div>
)}
</nav>
);
}
