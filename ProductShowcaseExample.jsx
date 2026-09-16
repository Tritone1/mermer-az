'use client';

import Viewer360 from '@/components/Viewer360';
import Link from 'next/link';

/**
 * Example Usage Page for 360° Product Viewer
 * 
 * This demonstrates how to integrate the Viewer360 component
 * and provides guidance on preparing images
 */

export default function ProductShowcase() {
  // Example: Array of 60 frame URLs (one for each 6° rotation)
  // In production, these would come from your database/CMS
  const marbleFrames = [
    '/images/360-frames/marble-01.jpg',
    '/images/360-frames/marble-02.jpg',
    '/images/360-frames/marble-03.jpg',
    '/images/360-frames/marble-04.jpg',
    '/images/360-frames/marble-05.jpg',
    // ... 55 more frames for complete 360° rotation
    '/images/360-frames/marble-60.jpg',
  ];

  const counterTopFrames = [
    '/images/360-frames/countertop-01.jpg',
    '/images/360-frames/countertop-02.jpg',
    // ... more frames
  ];

  return (
    <main className="bg-white">
      {/* Hero Section */}
      <section className="px-4 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Explore Our Marble Works
          </h1>
          <p className="text-xl text-gray-600 text-center mb-12">
            Scroll to rotate • Wheel to spin • Swipe on mobile
          </p>
        </div>
      </section>

      {/* 360 Viewer 1 - Marble Monument */}
      <section className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Classic Marble Monument</h2>
            <p className="text-gray-600">
              A stunning white marble monument carved with intricate details. 
              Scroll down to see it rotate in 360 degrees.
            </p>
          </div>
          
          <Viewer360
            frames={marbleFrames}
            title="Classic Marble Monument"
            height="700px"
            preloadCount={15}
            enableSwipe={true}
          />

          {/* Project Details */}
          <div className="mt-12 grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Specifications</h3>
              <ul className="space-y-2 text-gray-700">
                <li><strong>Material:</strong> White Carrara Marble</li>
                <li><strong>Height:</strong> 2.5 meters</li>
                <li><strong>Weight:</strong> 8 tons</li>
                <li><strong>Finish:</strong> Polished & Hand-carved</li>
                <li><strong>Location:</strong> Central Cemetery, Istanbul</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">About This Project</h3>
              <p className="text-gray-700">
                This magnificent monument represents our craftsmanship at its finest. 
                Created over 6 months by our master artisans, every detail was carefully 
                sculpted to create a timeless piece of art.
              </p>
              <blockquote className="mt-4 pl-4 border-l-4 border-purple-500 text-gray-600 italic">
                "A masterpiece that will be remembered for generations." - Client Review
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <section className="px-4 py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <hr className="border-gray-200" />
        </div>
      </section>

      {/* 360 Viewer 2 - Marble Countertop */}
      <section className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Luxury Kitchen Countertop</h2>
            <p className="text-gray-600">
              Premium marble countertop with elegant veining. Experience the luxury 
              of our residential work.
            </p>
          </div>
          
          <Viewer360
            frames={counterTopFrames}
            title="Luxury Kitchen Countertop"
            height="600px"
            preloadCount={12}
            enableSwipe={true}
          />

          <div className="mt-12 bg-blue-50 p-8 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Client Testimonial</h3>
            <p className="text-gray-700 mb-4">
              "The team at Mermer.az transformed our kitchen into a masterpiece. 
              The attention to detail and quality of the marble is exceptional. 
              We couldn't be happier with the final result!"
            </p>
            <p className="font-semibold text-gray-800">- Sarah & Michael Johnson</p>
            <p className="text-sm text-gray-600">Istanbul, 2024</p>
          </div>
        </div>
      </section>

      {/* How to Capture 360 Images */}
      <section className="px-4 py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">How to Capture 360° Images</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-3xl mb-4">📸</div>
              <h3 className="font-bold mb-2">1. Setup</h3>
              <p className="text-gray-600">
                Place your marble work on a turntable. Set up camera on tripod 
                at same height as subject center.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-3xl mb-4">🔄</div>
              <h3 className="font-bold mb-2">2. Rotate & Capture</h3>
              <p className="text-gray-600">
                Rotate the turntable 6° between each photo. Take 60 photos for 
                smooth 360° rotation (360÷60=6°).
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <div className="text-3xl mb-4">⚙️</div>
              <h3 className="font-bold mb-2">3. Process</h3>
              <p className="text-gray-600">
                Crop to same dimensions, optimize file size, upload in sequence. 
                Component handles the rest!
              </p>
            </div>
          </div>

          <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-6">
            <p className="font-semibold text-yellow-900 mb-2">💡 Pro Tips:</p>
            <ul className="text-gray-700 space-y-2 ml-4">
              <li>• Use consistent lighting (studio setup recommended)</li>
              <li>• Use high-quality JPEG or WebP format (~100-200KB per frame)</li>
              <li>• Frame names: marble-01.jpg through marble-60.jpg for easy sequencing</li>
              <li>• For ultra-smooth: 120 frames (3° per rotation)</li>
              <li>• Test responsiveness on mobile devices</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Showcase Your Marble Works?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Let's create an impressive 360° gallery for your portfolio
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-purple-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            Get Started Today
          </Link>
        </div>
      </section>
    </main>
  );
}
