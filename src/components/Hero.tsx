import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative h-screen">
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1759238136859-b6fe007fe126?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbnRlcmlvciUyMHJlbm92YXRpb258ZW58MXx8fHwxNzY1Mzc4NjM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Modern interior renovation"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>
      
      <nav className="relative z-10 container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="text-white">
            <h1>RenovateHome</h1>
          </div>
          <div className="hidden md:flex gap-8 text-white">
            <a href="#services" className="hover:text-gray-300 transition">Services</a>
            <a href="#portfolio" className="hover:text-gray-300 transition">Portfolio</a>
            <a href="#about" className="hover:text-gray-300 transition">About</a>
            <a href="#contact" className="hover:text-gray-300 transition">Contact</a>
          </div>
        </div>
      </nav>

      <div className="relative z-10 container mx-auto px-4 h-[calc(100%-88px)] flex items-center">
        <div className="max-w-3xl text-white">
          <h2 className="text-5xl md:text-7xl mb-6">
            Transform Your Living Space
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Expert interior renovation services for every room in your home. Quality craftsmanship, modern design, and attention to detail.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={scrollToContact}
              className="px-8 py-4 bg-white text-black hover:bg-gray-100 transition flex items-center gap-2"
            >
              Get Free Quote
              <ArrowRight className="w-5 h-5" />
            </button>
            <a 
              href="#portfolio"
              className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-black transition"
            >
              View Our Work
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
