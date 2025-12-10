import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft, MapPin, Clock, DollarSign, User, CheckCircle } from 'lucide-react';
import { Project } from '../data/projectsData';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
}

export function ProjectDetail({ project, onBack }: ProjectDetailProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-black text-white py-6 sticky top-0 z-10">
        <div className="container mx-auto px-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 hover:text-gray-300 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Portfolio
          </button>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-[60vh]">
        <ImageWithFallback
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 container mx-auto px-4 pb-12">
          <div className="text-white max-w-4xl">
            <p className="text-lg mb-2">{project.category}</p>
            <h1 className="text-4xl md:text-6xl mb-4">{project.title}</h1>
            <p className="text-xl text-gray-200">{project.description}</p>
          </div>
        </div>
      </div>

      {/* Project Info */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          <div className="bg-gray-50 p-6">
            <div className="flex items-center gap-3 mb-3">
              <MapPin className="w-5 h-5" />
              <h3>Location</h3>
            </div>
            <p className="text-gray-600">{project.location}</p>
          </div>

          <div className="bg-gray-50 p-6">
            <div className="flex items-center gap-3 mb-3">
              <Clock className="w-5 h-5" />
              <h3>Duration</h3>
            </div>
            <p className="text-gray-600">{project.duration}</p>
          </div>

          <div className="bg-gray-50 p-6">
            <div className="flex items-center gap-3 mb-3">
              <DollarSign className="w-5 h-5" />
              <h3>Budget Range</h3>
            </div>
            <p className="text-gray-600">{project.budget}</p>
          </div>

          <div className="bg-gray-50 p-6">
            <div className="flex items-center gap-3 mb-3">
              <User className="w-5 h-5" />
              <h3>Client</h3>
            </div>
            <p className="text-gray-600">{project.client}</p>
          </div>
        </div>

        {/* Challenge & Solution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl mb-6">The Challenge</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              {project.challenge}
            </p>
          </div>

          <div>
            <h2 className="text-3xl mb-6">Our Solution</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="mb-16">
          <h2 className="text-3xl mb-8">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 flex-shrink-0 mt-1" />
                <p className="text-gray-600">{feature}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery */}
        <div>
          <h2 className="text-3xl mb-8">Project Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.gallery.map((image, index) => (
              <div key={index} className="aspect-[4/3] overflow-hidden">
                <ImageWithFallback
                  src={image}
                  alt={`${project.title} - Image ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 bg-black text-white p-12 text-center">
          <h2 className="text-3xl md:text-4xl mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let us transform your space with the same level of quality and attention to detail.
          </p>
          <button
            onClick={() => {
              onBack();
              setTimeout(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="px-8 py-4 bg-white text-black hover:bg-gray-100 transition"
          >
            Get Free Quote
          </button>
        </div>
      </div>
    </div>
  );
}
