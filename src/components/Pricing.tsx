import { Button } from './ui/button';
import { Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const plans = [
{
name: 'Free Consultation',
price: '$0',
period: '',
description: 'Get expert advice and website audit',
features: [
'Free website audit',
'Strategy consultation',
'Design recommendations',
'SEO analysis',
'Performance review',
'Contact us to get started'
]
},
{
name: 'Professional',
price: '$150',
period: '/month',
description: 'Most popular for growing companies',
popular: true,
features: [
'Up to 10 pages',
'Custom design',
'Advanced SEO',
'Contact & booking forms',
'CMS integration',
'Analytics setup',
'3 revision rounds',
'Priority support'
]
},
{
name: 'Enterprise',
price: '$2K+',
period: '/m',
description: 'For large-scale projects',
features: [
'Unlimited pages',
'Fully custom design',
'Advanced features',
'E-commerce ready',
'API integrations',
'Dedicated support',
'Unlimited revisions',
'Ongoing maintenance'
]
}
];

export function Pricing() {
const navigate = useNavigate();

const handleGetStarted = () => {
navigate('/contact');
};

return (
<section className="py-24 bg-white">
<div className="container mx-auto px-4">
<div className="text-center mb-16">
<h2 className="mb-4">Simple Pricing</h2>
<p className="text-black/60 max-w-2xl mx-auto">
$0 down payment. Start with a low monthly fee and scale as you grow.
</p>
</div>

<div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
{plans.map((plan) => (
<div 
key={plan.name}
className={`relative p-8 rounded-lg border ${
plan.popular 
? 'border-black bg-black text-white' 
: 'border-black/10 bg-white'
}`}
>
{plan.popular && (
<div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-black rounded-full">
Most Popular
</div>
)}

<div className="mb-6">
<div className={`mb-2 ${plan.popular ? 'text-white/80' : 'text-black/60'}`}>
{plan.name}
</div>
<div className="flex items-end gap-1 mb-2">
<span className="text-4xl">{plan.price}</span>
<span className={plan.popular ? 'text-white/60' : 'text-black/60'}>
{plan.period}
</span>
</div>
<p className={`${plan.popular ? 'text-white/60' : 'text-black/60'}`}>
{plan.description}
</p>
</div>

<Button 
className={`w-full mb-6 ${
plan.popular 
? 'bg-white text-black hover:bg-white/90' 
: 'bg-black text-white hover:bg-black/90'
}`}
onClick={handleGetStarted}
>
Get Started
</Button>

<ul className="space-y-3">
{plan.features.map((feature) => (
<li key={feature} className="flex items-start gap-3">
<Check className={`h-5 w-5 flex-shrink-0 ${
plan.popular ? 'text-white' : 'text-black'
}`} />
<span className={plan.popular ? 'text-white/80' : 'text-black/70'}>
{feature}
</span>
</li>
))}
</ul>
</div>
))}
</div>
</div>
</section>
);
}
