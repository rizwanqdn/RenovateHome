import { ImageWithFallback } from './figma/ImageWithFallback';
import { projects, Project } from '../data/projectsData';

interface PortfolioProps {
  onProjectClick: (project: Project) => void;
}

export function Portfolio({ onProjectClick }: PortfolioProps) {
  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Our Portfolio</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our recent projects and see the quality of our craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div 
              key={project.id}
              onClick={() => onProjectClick(project)}
              className="group relative overflow-hidden aspect-[4/3] cursor-pointer"
            >
              <ImageWithFallback
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <p className="text-sm mb-2">{project.category}</p>
                  <h3 className="text-2xl">{project.title}</h3>
                  <p className="text-sm mt-2 text-gray-300">Click to view details</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}