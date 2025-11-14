import { Mail, Twitter, Github, Linkedin } from 'lucide-react';

export function Footer() {
return (
<footer className="bg-white border-t border-black/10">
<div className="container mx-auto px-4 py-12">
<div className="grid md:grid-cols-4 gap-8 mb-8">
<div>
<h3 className="mb-4 tracking-widest font-thin">lukeluxx LX//</h3>
<p className="text-black/60">
Custom websites that help startups and companies attract more clients.
</p>
</div>

<div>
<div className="mb-4">Services</div>
<ul className="space-y-2 text-black/60">
<li><a href="#" className="hover:text-black transition-colors">Web Design</a></li>
<li><a href="#" className="hover:text-black transition-colors">Development</a></li>
<li><a href="#" className="hover:text-black transition-colors">SEO</a></li>
<li><a href="#" className="hover:text-black transition-colors">Maintenance</a></li>
</ul>
</div>

<div>
<div className="mb-4">Company</div>
<ul className="space-y-2 text-black/60">
<li><a href="#" className="hover:text-black transition-colors">About</a></li>
<li><a href="#" className="hover:text-black transition-colors">Work</a></li>
<li><a href="#" className="hover:text-black transition-colors">Pricing</a></li>
<li><a href="#" className="hover:text-black transition-colors">Contact</a></li>
</ul>
</div>

<div>
<div className="mb-4">Connect</div>
<div className="flex gap-4">
<a href="#" className="text-black/60 hover:text-black transition-colors">
<Twitter className="h-5 w-5" />
</a>
<a href="#" className="text-black/60 hover:text-black transition-colors">
<Github className="h-5 w-5" />
</a>
<a href="#" className="text-black/60 hover:text-black transition-colors">
<Linkedin className="h-5 w-5" />
</a>
<a href="mailto:info@lukeluxx.com" className="text-black/60 hover:text-black transition-colors">
<Mail className="h-5 w-5" />
</a>
</div>
</div>
</div>

<div className="pt-8 border-t border-black/10 flex flex-col md:flex-row justify-between items-center gap-4 text-black/60">
<p>© 2025 lukeluxx. All rights reserved.</p>
<div className="flex gap-6">
<a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
<a href="#" className="hover:text-black transition-colors">Terms of Service</a>
</div>
</div>
</div>
</footer>
);
}
