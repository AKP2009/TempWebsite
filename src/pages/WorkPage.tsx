import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'E-Commerce Platform',
    category: 'Online Store',
    description: 'A modern e-commerce solution with seamless checkout and inventory management.',
    image: 'https://www.dropbox.com/scl/fi/d2cvn4wnfkiwigwzdz6pl/674d9c376ee6e51ea2f101e7_A-TASTE-OF-OUR-new-collection_20241202_101612_0000.png?rlkey=vv7s6myeqhmz0ksmlitvv94fx&st=85os743z&raw=1'
  },
  {
    title: 'Modern Website',
    category: 'Creative Agency',
    description: 'Elegant website showcasing creative work with smooth animations.',
    image: 'https://www.dropbox.com/scl/fi/fdv1smqjbz0ca8lw1xsk1/674d9c37f056ab24aabe48e4_A-TASTE-OF-OUR-new-collection_20241202_095007_0000.png?rlkey=x0dlfzn0tx4na2zekhv87fh4n&st=2v1rae14&raw=1'
  },
  {
    title: 'Minimalist Landing',
    category: 'Tech Startup',
    description: 'Clean and focused landing page designed for maximum conversions.',
    image: 'https://www.dropbox.com/scl/fi/akj8r56r8l60xlvmxo95s/674da040a3c9900bf92c04db__._20241202_123600_0000.png?rlkey=p3u6n5qiti4rjcvme84pfhzv1&st=sp9i7n4p&raw=1'
  },
  {
    title: 'Mobile App Site',
    category: 'SaaS Product',
    description: 'Feature-rich SaaS website with interactive product demos.',
    image: 'https://www.dropbox.com/scl/fi/vn6dg8i5gt9t636aw4muc/674da0404ff2fe8b0b9f84be__._20241202_120229_0000-1.png?rlkey=usv5i2r71n1nc1ax7ktw50omj&st=xxcv5g72&raw=1'
  }
];

export function WorkPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="pt-32 pb-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="mb-4">Our Work</h1>
            <p className="text-white/60 max-w-2xl mx-auto">
              Explore our collection of stunning websites that help businesses grow
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div 
                key={project.title} 
                className="group relative overflow-hidden rounded-lg bg-white/5"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                
                <div className="p-6">
                  <div className="text-sm text-white/60 mb-2">{project.category}</div>
                  <h3 className="mb-3">{project.title}</h3>
                  <p className="text-white/60 text-sm mb-4">{project.description}</p>
                  <button className="flex items-center gap-2 text-sm hover:text-white/80 transition-colors">
                    View Project <ExternalLink className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
