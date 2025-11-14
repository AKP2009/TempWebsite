import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, Zap, Heart } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="pt-32 pb-24">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="max-w-3xl mx-auto text-center mb-24">
            <h1 className="mb-6">About lukeluxx</h1>
            <p className="text-white/60 mb-8">
              We're a web design agency that believes great websites shouldn't cost a fortune. 
              Our mission is to help startups and companies get online with stunning, 
              high-converting websites at prices that make sense.
            </p>
          </div>

          {/* Our Story */}
          <div className="max-w-4xl mx-auto mb-24">
            <div className="bg-white/5 p-12 rounded-lg backdrop-blur-sm">
              <h2 className="mb-6">Our Story</h2>
              <p className="text-white/70 mb-4">
                We started lukeluxx because we saw too many great businesses struggling with 
                outdated websites or being priced out by expensive agencies. We knew there had 
                to be a better way.
              </p>
              <p className="text-white/70">
                Today, we've helped 50+ businesses launch websites that actually convert visitors 
                into customers. Our secret? Affordable monthly payments starting at just $150/month 
                with $0 down, fast delivery, and designs that stand out from the crowd.
              </p>
            </div>
          </div>

          {/* Our Values */}
          <div className="max-w-5xl mx-auto mb-24">
            <h2 className="text-center mb-12">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white/5 p-8 rounded-lg backdrop-blur-sm">
                <div className="mb-4 p-3 bg-white/10 rounded-lg w-fit">
                  <Target className="h-6 w-6" />
                </div>
                <h3 className="mb-3">Client-Focused</h3>
                <p className="text-white/60">
                  Your success is our success. We build websites designed to get you more clients 
                  and grow your business.
                </p>
              </div>

              <div className="bg-white/5 p-8 rounded-lg backdrop-blur-sm">
                <div className="mb-4 p-3 bg-white/10 rounded-lg w-fit">
                  <Zap className="h-6 w-6" />
                </div>
                <h3 className="mb-3">Fast Delivery</h3>
                <p className="text-white/60">
                  We know you're eager to launch. Our average delivery time is just 7 days, 
                  so you can start growing faster.
                </p>
              </div>

              <div className="bg-white/5 p-8 rounded-lg backdrop-blur-sm">
                <div className="mb-4 p-3 bg-white/10 rounded-lg w-fit">
                  <Heart className="h-6 w-6" />
                </div>
                <h3 className="mb-3">Affordable Excellence</h3>
                <p className="text-white/60">
                  Premium quality doesn't require premium prices. We make professional 
                  websites accessible to everyone.
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="max-w-4xl mx-auto mb-24">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="bg-white/5 p-6 rounded-lg backdrop-blur-sm">
                <div className="mb-2">50+</div>
                <div className="text-sm text-white/60">Projects</div>
              </div>
              <div className="bg-white/5 p-6 rounded-lg backdrop-blur-sm">
                <div className="mb-2">100%</div>
                <div className="text-sm text-white/60">Clients, more</div>
              </div>
              <div className="bg-white/5 p-6 rounded-lg backdrop-blur-sm">
                <div className="mb-2">$0</div>
                <div className="text-sm text-white/60">Down Payment</div>
              </div>
              <div className="bg-white/5 p-6 rounded-lg backdrop-blur-sm">
                <div className="mb-2">7 Days</div>
                <div className="text-sm text-white/60">Average Delivery</div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="mb-6">Ready to work together?</h2>
            <p className="text-white/60 mb-8">
              Let's create a website that helps your business grow
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-white text-black hover:bg-white/90">
                Get Started <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}