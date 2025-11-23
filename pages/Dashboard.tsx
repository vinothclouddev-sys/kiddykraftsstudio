import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '../components/UIComponents';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
    <div className="w-12 h-12 bg-brand-50 rounded-lg flex items-center justify-center mb-4 text-brand-600">
      {icon}
    </div>
    <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-brand-600 to-brand-500 rounded-3xl p-8 sm:p-16 text-white overflow-hidden relative">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl sm:text-6xl font-bold mb-6 leading-tight">
            Visualize Fashion <br /> with AI Magic
          </h1>
          <p className="text-brand-50 text-lg sm:text-xl mb-8 max-w-lg">
            Instantly see how clothing fits on any baby model. Realistic, fast, and easy to use for your e-commerce store.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/studio">
              <Button variant="secondary" className="w-full sm:w-auto shadow-lg">
                Start Try-On
              </Button>
            </Link>
            <Link to="/models">
              <Button variant="outline" className="w-full sm:w-auto bg-white/10 text-white border-white/30 hover:bg-white/20">
                Browse Models
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Abstract Decoration */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-20 w-96 h-96 bg-brand-400/20 rounded-full blur-3xl"></div>
        
        {/* Hero Image Illustration */}
        <img 
           src="https://cdn.dribbble.com/users/1355613/screenshots/15677783/media/87742eb1430442b08130442e35f4e626.jpg?resize=800x600&vertical=center" 
           alt="AI Concept" 
           className="hidden lg:block absolute -right-10 bottom-0 h-full w-auto object-cover opacity-90 mix-blend-luminosity mask-image-gradient"
           style={{ maskImage: 'linear-gradient(to left, black 50%, transparent 100%)' }}
        />
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div className="p-6 bg-white rounded-2xl shadow-sm">
          <div className="text-3xl font-bold text-brand-600 mb-1">250+</div>
          <div className="text-sm text-gray-500">Baby Models</div>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-sm">
          <div className="text-3xl font-bold text-brand-600 mb-1">10k+</div>
          <div className="text-sm text-gray-500">Try-Ons Generated</div>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-sm">
          <div className="text-3xl font-bold text-brand-600 mb-1">2 Sec</div>
          <div className="text-sm text-gray-500">Processing Time</div>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-sm">
          <div className="text-3xl font-bold text-brand-600 mb-1">99%</div>
          <div className="text-sm text-gray-500">Satisfaction</div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto">
         <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Why choose KiddyKrafts Studio?</h2>
            <p className="text-gray-600 mt-2">Streamline your fashion photography workflow.</p>
         </div>
         <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Sparkles />}
              title="Photo-Realistic" 
              desc="Our Gemini 2.5 powered AI ensures lighting, shadows, and fabric physics are perfectly rendered." 
            />
            <FeatureCard 
              icon={<Zap />}
              title="Instant Results" 
              desc="No more waiting for photoshoots. Get studio-quality results in seconds." 
            />
            <FeatureCard 
              icon={<ShieldCheck />}
              title="Privacy First" 
              desc="Your uploaded designs are secure and processed safely." 
            />
         </div>
      </div>

      {/* CTA */}
      <div className="bg-brand-50 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between border border-brand-100">
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Ready to transform your catalog?</h3>
          <p className="text-gray-600">Join thousands of satisfied retailers today.</p>
        </div>
        <Link to="/studio" className="mt-4 md:mt-0">
           <Button>Get Started Now <ArrowRight className="ml-2 w-4 h-4" /></Button>
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;