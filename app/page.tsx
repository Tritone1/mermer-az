import Link from 'next/link';
import Viewer360 from './components/Viewer360';

export default function Home() {
  // Sample 360 frames - replace with real images
  const marbleFrames = Array.from({ length: 60 }, (_, i) => 
    `/images/360-frames/marble-${String(i + 1).padStart(3, '0')}.jpg`
  );

  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-90"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-0 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Premium Marble Works
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 animate-fade-in">
            Crafting timeless beauty with exquisite marble for monuments, interiors, and architectural masterpieces
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/projects"
              className="bg-white text-purple-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition transform hover:scale-105"
            >
              View Projects
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-purple-600 transition"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Featured 360 Viewer */}
      <section className="px-4 py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Marble Monument</h2>
            <p className="text-xl text-gray-600 mb-4">
              Scroll down to see our marble work rotate in stunning 360°
            </p>
            <p className="text-gray-500">💡 Desktop: Use scroll • Mobile: Swipe to rotate</p>
          </div>

          <Viewer360
            frames={marbleFrames}
            title="Classic White Marble Monument"
            height="700px"
            preloadCount={15}
            enableSwipe={true}
          />

          {/* Project Details */}
          <div className="mt-16 grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold mb-6">Specifications</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex justify-between border-b pb-2">
                  <span className="font-semibold">Material:</span>
                  <span>White Carrara Marble</span>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span className="font-semibold">Height:</span>
                  <span>2.5 meters</span>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span className="font-semibold">Weight:</span>
                  <span>8 tons</span>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span className="font-semibold">Finish:</span>
                  <span>Polished & Hand-carved</span>
                </li>
                <li className="flex justify-between">
                  <span className="font-semibold">Location:</span>
                  <span>Istanbul, Turkey</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold mb-6">Client Testimonial</h3>
              <p className="text-gray-700 mb-6 italic">
                "The team at Mermer.az created an absolute masterpiece. Their attention to detail, 
                craftsmanship, and dedication to quality is unmatched. This monument will be cherished 
                for generations. Highly recommended!"
              </p>
              <div className="border-l-4 border-purple-600 pl-4">
                <p className="font-bold text-gray-800">Ahmed Hassan</p>
                <p className="text-gray-600">CEO, Luxury Monuments Inc.</p>
                <p className="text-sm text-gray-500 mt-1">Istanbul, 2024</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="px-4 py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">
              Comprehensive marble solutions for every project
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🔨',
                title: 'Custom Marble Carving',
                description: 'Bespoke marble carving and sculpting for monuments and artistic elements.',
                price: 'From $5,000',
              },
              {
                icon: '🏠',
                title: 'Countertops',
                description: 'Premium marble countertops for kitchens and bathrooms with professional installation.',
                price: 'From $2,000',
              },
              {
                icon: '🏛️',
                title: 'Flooring',
                description: 'High-quality marble flooring solutions for residential and commercial spaces.',
                price: 'From $3,000',
              },
              {
                icon: '✨',
                title: 'Restoration',
                description: 'Expert restoration and polishing services for existing marble surfaces.',
                price: 'From $1,500',
              },
              {
                icon: '🎨',
                title: 'Design Consultation',
                description: 'Professional consultation for marble projects and material selection.',
                price: '$500',
              },
              {
                icon: '📐',
                title: 'Project Planning',
                description: '3D design and detailed planning for complex marble installations.',
                price: 'Consultation',
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <p className="text-purple-600 font-bold">{service.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="px-4 py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Client Testimonials</h2>
            <p className="text-xl text-gray-600">
              Hear from our satisfied clients around the world
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Fatima Aliyeva',
                title: 'Interior Designer',
                text: 'Working with Mermer.az has been exceptional. Their quality, professionalism, and attention to detail exceed expectations.',
                stars: 5,
              },
              {
                name: 'Ibrahim Karim',
                title: 'Architect',
                text: 'The marble work for our project was absolutely stunning. The team delivered on time and budget. Highly recommended!',
                stars: 5,
              },
              {
                name: 'Sarah Johnson',
                title: 'Homeowner',
                text: 'Our new marble countertops transformed our kitchen. The installation was seamless and the quality is incredible.',
                stars: 5,
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-md">
                <div className="flex mb-4">
                  {[...Array(testimonial.stars)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">⭐</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-gray-800">{testimonial.name}</p>
                  <p className="text-gray-600 text-sm">{testimonial.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Let's discuss your marble project and create something extraordinary together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="bg-white text-purple-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition"
            >
              Get Free Quote
            </Link>
            <Link
              href="/projects"
              className="border-2 border-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-purple-600 transition"
            >
              See More Projects
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
