'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Service {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
}

const serviceIcons: { [key: string]: string } = {
  carving: '🔨',
  installation: '🏠',
  flooring: '🏛️',
  restoration: '✨',
  consultation: '🎨',
  planning: '📐',
};

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        // For now, use sample data since we don't have a services API yet
        const sampleServices: Service[] = [
          {
            id: 1,
            title: 'Custom Marble Carving',
            description: 'Bespoke marble carving and sculpting for monuments and artistic elements.',
            price: 5000,
            category: 'carving',
          },
          {
            id: 2,
            title: 'Countertop Installation',
            description: 'Premium marble countertops for kitchens and bathrooms with professional installation.',
            price: 2000,
            category: 'installation',
          },
          {
            id: 3,
            title: 'Marble Flooring',
            description: 'High-quality marble flooring solutions for residential and commercial spaces.',
            price: 3000,
            category: 'flooring',
          },
          {
            id: 4,
            title: 'Restoration & Polishing',
            description: 'Expert restoration and polishing services for existing marble surfaces.',
            price: 1500,
            category: 'restoration',
          },
          {
            id: 5,
            title: 'Design Consultation',
            description: 'Professional consultation for marble projects and material selection.',
            price: 500,
            category: 'consultation',
          },
          {
            id: 6,
            title: '3D Design & Planning',
            description: '3D design and detailed planning for complex marble installations.',
            price: 1000,
            category: 'planning',
          },
        ];
        setServices(sampleServices);
      } catch (error) {
        console.error('Error fetching services:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <main className="bg-white">
      {/* Header */}
      <section className="px-4 py-16 md:py-24 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl opacity-90">
            Comprehensive marble solutions for every project
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
              <p className="mt-4 text-gray-600">Loading services...</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
                >
                  <div className="text-5xl mb-4">
                    {serviceIcons[service.category] || '💼'}
                  </div>

                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="border-t pt-4">
                    <p className="text-lg font-bold text-purple-600 mb-4">
                      ${service.price.toLocaleString()}
                    </p>
                    <Link
                      href="/contact"
                      className="inline-block w-full text-center bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 transition"
                    >
                      Request Quote
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Process Section */}
      <section className="px-4 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Our Process</h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Consultation',
                description: 'Meet with our team to discuss your vision and requirements.',
              },
              {
                step: '02',
                title: 'Design',
                description: 'Create 3D design and detailed plans for your project.',
              },
              {
                step: '03',
                title: 'Crafting',
                description: 'Expert artisans carefully craft your marble work.',
              },
              {
                step: '04',
                title: 'Installation',
                description: 'Professional installation and finishing touches.',
              },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
                
                {idx < 3 && (
                  <div className="hidden md:block absolute left-1/2 transform translate-x-1/2 mt-8 text-2xl text-purple-300">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Mermer.az</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Expert Craftsmanship',
                description: 'Decades of experience creating stunning marble works.',
                icon: '👨‍🎨',
              },
              {
                title: 'Premium Materials',
                description: 'Only the finest marble from trusted suppliers worldwide.',
                icon: '💎',
              },
              {
                title: 'Custom Solutions',
                description: 'Every project is unique and tailored to your needs.',
                icon: '🎯',
              },
              {
                title: 'On-Time Delivery',
                description: 'We meet deadlines and maintain quality standards.',
                icon: '⏱️',
              },
              {
                title: 'Competitive Pricing',
                description: 'Best value for money without compromising quality.',
                icon: '💰',
              },
              {
                title: '100% Satisfaction',
                description: 'Guaranteed customer satisfaction or your money back.',
                icon: '✅',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg mb-8 opacity-90">
            Contact us today for a free consultation and project quote.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-purple-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            Request Consultation
          </Link>
        </div>
      </section>
    </main>
  );
}
