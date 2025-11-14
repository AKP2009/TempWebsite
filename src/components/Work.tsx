import { ImageWithFallback } from './figma/ImageWithFallback';
import { ExternalLink } from 'lucide-react';

const projects = [
{
title: 'E-Commerce Platform',
category: 'Online Store',
image: 'https://www.dropbox.com/scl/fi/d2cvn4wnfkiwigwzdz6pl/674d9c376ee6e51ea2f101e7_A-TASTE-OF-OUR-new-collection_20241202_101612_0000.png?rlkey=vv7s6myeqhmz0ksmlitvv94fx&st=85os743z&raw=1'
},
{
title: 'Modern Website',
category: 'Creative Agency',
image: 'https://www.dropbox.com/scl/fi/fdv1smqjbz0ca8lw1xsk1/674d9c37f056ab24aabe48e4_A-TASTE-OF-OUR-new-collection_20241202_095007_0000.png?rlkey=x0dlfzn0tx4na2zekhv87fh4n&st=2v1rae14&raw=1'
},
{
title: 'Minimalist Landing',
category: 'Tech Startup',
image: 'https://www.dropbox.com/scl/fi/akj8r56r8l60xlvmxo95s/674da040a3c9900bf92c04db__._20241202_123600_0000.png?rlkey=p3u6n5qiti4rjcvme84pfhzv1&st=sp9i7n4p&raw=1'
},
{
title: 'Mobile App Site',
category: 'SaaS Product',
image: 'https://www.dropbox.com/scl/fi/vn6dg8i5gt9t636aw4muc/674da0404ff2fe8b0b9f84be__._20241202_120229_0000-1.png?rlkey=usv5i2r71n1nc1ax7ktw50omj&st=xxcv5g72&raw=1'
}
];

export function Work() {
return (
<section className="py-24 bg-black text-white">
<div className="container mx-auto px-4">
<div className="text-center mb-16">
<h2 className="mb-4">Recent Work</h2>
<p className="text-white/60 max-w-2xl mx-auto">
check out some of our latest websites
</p>
</div>

<div className="grid md:grid-cols-2 gap-6">
{projects.map((project) => (
<div 
key={project.title} 
className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-white/5"
>
<ImageWithFallback 
src={project.image}
alt={project.title}
className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
/>

<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
<div className="absolute bottom-0 left-0 right-0 p-6">
<div className="text-sm text-white/80 mb-2">{project.category}</div>
<div className="flex items-center justify-between">
<h3>{project.title}</h3>
<ExternalLink className="h-5 w-5" />
</div>
</div>
</div>
</div>
))}
</div>
</div>
</section>
);
}
