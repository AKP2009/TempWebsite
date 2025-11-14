import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Mail } from 'lucide-react';
import { useEffect } from 'react';

export function ContactPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="pt-32 pb-24">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="mb-4">Get In Touch</h1>
              <p className="text-white/60 max-w-2xl mx-auto">
                Ready to start your project? Let's discuss how we can help your business grow
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="bg-white/5 p-8 rounded-lg backdrop-blur-sm">
                <h3 className="mb-6">Send us a message</h3>
                
                <form className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm mb-2 text-white/80">Name</label>
                    <Input 
                      id="name"
                      placeholder="Your name" 
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm mb-2 text-white/80">Email</label>
                    <Input 
                      id="email"
                      type="email"
                      placeholder="your.email@example.com" 
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="budget" className="block text-sm mb-2 text-white/80">Budget Range</label>
                    <Input 
                      id="budget"
                      placeholder="e.g., $150/month" 
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm mb-2 text-white/80">Message</label>
                    <Textarea 
                      id="message"
                      placeholder="Tell us about your project..." 
                      rows={5}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/40"
                    />
                  </div>
                  
                  <Button className="w-full bg-white text-black hover:bg-white/90">
                    Send Message
                  </Button>
                </form>
              </div>
              
              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h3 className="mb-6">Contact Information</h3>
                  <p className="text-white/60 mb-8">
                    Get in touch with us and we'll respond within 24 hours. We're here to help your business succeed.
                  </p>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white/10 rounded-lg">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="mb-1">Email</div>
                      <a href="mailto:info@lukeluxx.com" className="text-white/60 hover:text-white transition-colors">
                        info@lukeluxx.com
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="pt-8 border-t border-white/10">
                  <h4 className="mb-4">Why Choose Us?</h4>
                  <ul className="space-y-3 text-white/60">
                    <li>✓ $0 down payment to start</li>
                    <li>✓ Affordable monthly plans from $150</li>
                    <li>✓ Fast 7-day average delivery</li>
                    <li>✓ Websites that convert visitors to clients</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
