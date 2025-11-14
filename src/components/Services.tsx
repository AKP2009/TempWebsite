import { Palette, Code, Zap, Smartphone, Search, BarChart } from 'lucide-react';

const services = [
{
icon: Palette,
title: 'Custom Design',
description: 'Unique, brand-focused designs that make your business stand out from competitors.'
},
{
icon: Code,
title: 'Development',
description: 'Clean, modern code built with the latest technologies for optimal performance.'
},
{
icon: Smartphone,
title: 'Responsive',
description: 'Perfect display on all devices - desktop, tablet, and mobile guaranteed.'
},
{
icon: Zap,
title: 'Fast Loading',
description: 'Optimized for speed to keep visitors engaged and improve conversions.'
},
{
icon: Search,
title: 'SEO Ready',
description: 'Built with search engine optimization in mind to help you rank higher.'
},
{
icon: BarChart,
title: 'Analytics',
description: 'Track your website performance and visitor behavior with integrated analytics.'
}
];

export function Services() {
return (
<section id="services" className="py-24 bg-white">
<div className="container mx-auto px-4">
<div className="text-center mb-16">
<h2 className="mb-4">We do it</h2>
<p className="text-black/60 max-w-2xl mx-auto">
We love to make sites that appeal. We are a team based in US, UK, and France. We do all for you. It's only none to $150 a month includes unlimited edits, 24/7 support, hosting, and updates. All custom coded / seo with.
</p>
</div>

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
{services.map((service) => (
<div key={service.title} className="p-8 border border-black/10 rounded-lg hover:border-black transition-colors">
<div className="w-12 h-12 bg-black text-white rounded-lg flex items-center justify-center mb-4">
<service.icon className="h-6 w-6" />
</div>
<h3 className="mb-3">{service.title}</h3>
<p className="text-black/60">{service.description}</p>
</div>
))}
</div>
</div>
</section>
);
}
