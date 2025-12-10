import { Award, Users, Clock, CheckCircle } from 'lucide-react';

const stats = [
  { icon: Award, value: '15+', label: 'Years Experience' },
  { icon: Users, value: '500+', label: 'Happy Clients' },
  { icon: Clock, value: '1000+', label: 'Projects Completed' },
  { icon: CheckCircle, value: '100%', label: 'Satisfaction Rate' },
];

export function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl mb-6">Why Choose Us</h2>
            <p className="text-xl text-gray-600 mb-6">
              We are a team of experienced professionals dedicated to transforming your house into the home of your dreams.
            </p>
            <p className="text-gray-600 mb-8">
              With over 15 years of experience in interior renovation, we bring expertise, creativity, and meticulous attention to detail to every project. Our commitment to quality craftsmanship and customer satisfaction sets us apart in the industry.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-black flex-shrink-0 mt-1" />
                <div>
                  <p>Licensed and insured professionals with proven track records</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-black flex-shrink-0 mt-1" />
                <div>
                  <p>Transparent pricing with detailed quotes and no hidden fees</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-black flex-shrink-0 mt-1" />
                <div>
                  <p>Premium materials and partnerships with trusted suppliers</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-black flex-shrink-0 mt-1" />
                <div>
                  <p>On-time project delivery with clear communication throughout</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="bg-white p-8 text-center"
              >
                <div className="w-12 h-12 bg-black text-white flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="text-4xl mb-2">{stat.value}</div>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
