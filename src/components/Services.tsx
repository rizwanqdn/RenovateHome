import { Home, Droplet, Utensils, BedDouble, Briefcase, Paintbrush } from 'lucide-react';

const services = [
  {
    icon: Utensils,
    title: 'Kitchen Renovation',
    description: 'Modern kitchen designs with custom cabinets, countertops, and state-of-the-art appliances.',
  },
  {
    icon: Droplet,
    title: 'Bathroom Remodeling',
    description: 'Luxury bathroom transformations featuring premium fixtures, tiles, and spa-like amenities.',
  },
  {
    icon: Home,
    title: 'Living Room Makeover',
    description: 'Create stunning living spaces with elegant flooring, lighting, and custom built-ins.',
  },
  {
    icon: BedDouble,
    title: 'Bedroom Renovation',
    description: 'Transform bedrooms into peaceful retreats with custom closets and refined finishes.',
  },
  {
    icon: Briefcase,
    title: 'Home Office Design',
    description: 'Functional and inspiring workspaces designed for productivity and comfort.',
  },
  {
    icon: Paintbrush,
    title: 'Complete Interior Redesign',
    description: 'Full-scale interior transformations bringing your vision to life across your entire home.',
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We specialize in all types of interior renovations, bringing expertise and creativity to every project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white p-8 hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 bg-black text-white flex items-center justify-center mb-6">
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="text-2xl mb-4">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
