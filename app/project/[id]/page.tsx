'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Viewer360 from '@/app/components/Viewer360';
import Link from 'next/link';

interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  location: string;
  client_name: string;
  testimonial: string;
  material: string;
  dimensions: string;
  finish_type: string;
  image_url: string;
  gallery_images: string[];
  viewer_360_images: string[];
}

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/projects?id=${params.id}`);
        const data = await response.json();
        if (data.data && data.data.length > 0) {
          const projectData = data.data[0];
          setProject({
            ...projectData,
            gallery_images: typeof projectData.gallery_images === 'string' 
              ? JSON.parse(projectData.gallery_images) 
              : projectData.gallery_images,
            viewer_360_images: typeof projectData.viewer_360_images === 'string' 
              ? JSON.parse(projectData.viewer_360_images) 
              : projectData.viewer_360_images,
          });
        }
      } catch (error) {
        console.error('Error fetching project:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [params.id]);

  if (loading) {
    return (
      <main className="bg-white min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          <p className="mt-4 text-gray-600">Loading project...</p>
        </div>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="bg-white min-h-screen">
        <section className="px-4 py-16 text-center">
          <h1 className="text-3xl font-bold mb-4">Project not found</h1>
          <p className="text-gray-600 mb-8">The project you're looking for doesn't exist.</p>
          <Link
            href="/projects"
            className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-purple-700 transition"
          >
            Back to Projects
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="bg-white">
      {/* Header */}
      <section className="px-4 py-8 bg-gray-50 border-b">
        <div className="max-w-6xl mx-auto">
          <Link href="/projects" className="text-purple-600 hover:underline mb-4 inline-block">
            ← Back to Projects
          </Link>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">{project.title}</h1>
              <div className="flex flex-wrap gap-4 text-gray-600">
                <span className="inline-block bg-purple-100 text-purple-800 text-sm font-semibold px-3 py-1 rounded-full">
                  {project.category}
                </span>
                <span>📍 {project.location}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 360 Viewer */}
      {project.viewer_360_images && project.viewer_360_images.length > 0 && (
        <section className="px-4 py-12 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">360° View</h2>
            <p className="text-gray-600 mb-6">
              Scroll down to rotate the view • Use mouse wheel on hover • Swipe on mobile
            </p>
            <Viewer360
              frames={project.viewer_360_images}
              title={project.title}
              height="700px"
              preloadCount={15}
              enableSwipe={true}
            />
          </div>
        </section>
      )}

      {/* Project Details */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Left Side - Description & Specs */}
          <div>
            <h2 className="text-3xl font-bold mb-4">About This Project</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              {project.description}
            </p>

            <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-xl mb-8">
              <h3 className="text-2xl font-bold mb-6">Specifications</h3>
              <div className="space-y-4">
                {project.material && (
                  <div className="flex justify-between border-b pb-2">
                    <span className="font-semibold text-gray-800">Material:</span>
                    <span className="text-gray-700">{project.material}</span>
                  </div>
                )}
                {project.dimensions && (
                  <div className="flex justify-between border-b pb-2">
                    <span className="font-semibold text-gray-800">Dimensions:</span>
                    <span className="text-gray-700">{project.dimensions}</span>
                  </div>
                )}
                {project.finish_type && (
                  <div className="flex justify-between border-b pb-2">
                    <span className="font-semibold text-gray-800">Finish:</span>
                    <span className="text-gray-700">{project.finish_type}</span>
                  </div>
                )}
                {project.location && (
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-800">Location:</span>
                    <span className="text-gray-700">{project.location}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Side - Gallery & Testimonial */}
          <div>
            {/* Main Image */}
            {project.image_url && (
              <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
                <Image
                  src={project.image_url}
                  alt={project.title}
                  width={500}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>
            )}

            {/* Gallery */}
            {project.gallery_images && project.gallery_images.length > 0 && (
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-4">Gallery</h3>
                <div className="grid grid-cols-2 gap-4">
                  {project.gallery_images.map((image, idx) => (
                    <div key={idx} className="rounded-lg overflow-hidden shadow">
                      <Image
                        src={image}
                        alt={`${project.title} - Image ${idx + 1}`}
                        width={250}
                        height={200}
                        className="w-full h-auto object-cover hover:scale-110 transition duration-300"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Testimonial */}
            {project.testimonial && (
              <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-600">
                <p className="text-gray-700 italic mb-4">"{project.testimonial}"</p>
                <div>
                  <p className="font-bold text-gray-800">{project.client_name}</p>
                  <p className="text-sm text-gray-600">Client Review</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Interested in a Similar Project?</h2>
          <p className="text-lg mb-8 opacity-90">
            Let's create something beautiful for you too!
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-purple-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
          >
            Request a Quote
          </Link>
        </div>
      </section>

      {/* Related Projects */}
      <section className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">More Projects</h2>
          <div className="text-center text-gray-600">
            <Link
              href="/projects"
              className="text-purple-600 hover:underline font-bold"
            >
              View All Projects →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
