import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function CTA() {
const navigate = useNavigate();

const handleContactClick = () => {
navigate('/contact');
};

return (
<section className="py-24 bg-black text-white">
<div className="container mx-auto px-4">
<div className="max-w-3xl mx-auto text-center">
<h2 className="mb-6">
Ready to grow your business?
</h2>
<p className="mb-8 text-white/70">
Start with $0 down and get a stunning website that attracts more clients. 
No hidden fees, no long-term contracts.
</p>
<div className="flex flex-col sm:flex-row gap-4 justify-center">
<Button size="lg" className="bg-white text-black hover:bg-white/90" onClick={handleContactClick}>
Start Your Project <ArrowRight className="ml-2 h-4 w-4" />
</Button>
<Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-black" onClick={handleContactClick}>
Schedule a Call
</Button>
</div>
</div>
</div>
</section>
);
}
