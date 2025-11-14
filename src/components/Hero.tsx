import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';

export function Hero() {
return (
<div className="relative bg-black text-white">
<div className="container mx-auto px-4 pt-10 pb-16">
<div className="max-w-4xl">
<div className="inline-block mb-6 px-4 py-2 bg-white/10 rounded-full backdrop-blur-sm">
<span className="text-sm">Web Design Agency</span>
</div>

<h2 className="mb-8 max-w-3xl">
Custom websites for startups and companies. $0 down to $150 /m.
</h2>

<p className="mb-12 text-white/80 max-w-2xl">
We're unique with low price and websites that standout - more clients.
</p>

<div className="flex flex-col sm:flex-row gap-4">
<Button size="lg" className="bg-white text-black hover:bg-white/90">
Start Your Project <ArrowRight className="ml-2 h-4 w-4" />
</Button>
<Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-black">
View Work
</Button>
</div>

<div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
<div>
<div className="mb-2">50+</div>
<div className="text-sm text-white/60">Projects</div>
</div>
<div>
<div className="mb-2">100%</div>
<div className="text-sm text-white/60">Clients, more</div>
</div>
<div>
<div className="mb-2">$0</div>
<div className="text-sm text-white/60">Down Payment</div>
</div>
<div>
<div className="mb-2">7 Days</div>
<div className="text-sm text-white/60">Average Delivery</div>
</div>
</div>
</div>
</div>

<div className="absolute inset-0 pointer-events-none">
<div className="absolute top-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
<div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
</div>
</div>
);
}
