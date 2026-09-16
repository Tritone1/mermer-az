import pool from '../lib/db.js';

const seedData = async () => {
  try {
    console.log('Starting database seeding...');
    
    const client = await pool.connect();

    // Clear existing data
    await client.query('DELETE FROM testimonials');
    await client.query('DELETE FROM services');
    await client.query('DELETE FROM projects');
    console.log('✓ Cleared existing data');

    // Insert Projects
    const projectsData = [
      {
        title: 'Classic White Marble Monument',
        description: 'A stunning white marble monument with intricate hand-carved details and polished finish.',
        category: 'monuments',
        location: 'Istanbul, Turkey',
        client_name: 'Private Client',
        testimonial: 'Absolutely breathtaking! The attention to detail is extraordinary.',
        material: 'White Carrara Marble',
        dimensions: '2.5m x 1.5m x 1m',
        finish_type: 'Polished & Hand-carved',
        image_url: '/images/projects/monument-1.jpg',
        gallery_images: ['/images/projects/monument-1.jpg', '/images/projects/monument-2.jpg'],
        viewer_360_images: Array.from({ length: 60 }, (_, i) => 
          `/images/360-frames/monument-${String(i + 1).padStart(3, '0')}.jpg`
        ),
        featured: true,
      },
      {
        title: 'Luxury Kitchen Countertop',
        description: 'Premium marble countertop with elegant veining and seamless installation.',
        category: 'countertops',
        location: 'Baku, Azerbaijan',
        client_name: 'Sarah & Michael Johnson',
        testimonial: 'The quality is exceptional and transformed our kitchen completely.',
        material: 'Black & Gold Marble',
        dimensions: '3m x 1.2m',
        finish_type: 'Polished',
        image_url: '/images/projects/countertop-1.jpg',
        gallery_images: ['/images/projects/countertop-1.jpg', '/images/projects/countertop-2.jpg'],
        viewer_360_images: Array.from({ length: 60 }, (_, i) => 
          `/images/360-frames/countertop-${String(i + 1).padStart(3, '0')}.jpg`
        ),
        featured: true,
      },
      {
        title: 'Marble Flooring - Residential',
        description: 'Beautiful marble flooring installation for luxury residential project.',
        category: 'flooring',
        location: 'Dubai, UAE',
        client_name: 'Elite Properties',
        testimonial: 'Outstanding craftsmanship and professional installation.',
        material: 'Italian Calacatta Marble',
        dimensions: '150 sq meters',
        finish_type: 'Honed',
        image_url: '/images/projects/flooring-1.jpg',
        gallery_images: ['/images/projects/flooring-1.jpg'],
        viewer_360_images: [],
        featured: false,
      },
    ];

    for (const project of projectsData) {
      await client.query(
        `INSERT INTO projects (
          title, description, category, location, client_name, testimonial,
          material, dimensions, finish_type, image_url, gallery_images,
          viewer_360_images, featured
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`,
        [
          project.title, project.description, project.category, project.location,
          project.client_name, project.testimonial, project.material, project.dimensions,
          project.finish_type, project.image_url, JSON.stringify(project.gallery_images),
          JSON.stringify(project.viewer_360_images), project.featured,
        ]
      );
    }
    console.log('✓ Inserted 3 projects');

    // Insert Services
    const servicesData = [
      {
        title: 'Custom Marble Carving',
        description: 'Bespoke marble carving and sculpting services for monuments and architectural elements.',
        price: 5000,
        category: 'carving',
      },
      {
        title: 'Marble Countertop Installation',
        description: 'Professional installation of marble countertops for kitchens and bathrooms.',
        price: 2000,
        category: 'installation',
      },
      {
        title: 'Marble Flooring',
        description: 'High-quality marble flooring with professional installation and finishing.',
        price: 3000,
        category: 'flooring',
      },
      {
        title: 'Restoration & Polishing',
        description: 'Expert restoration and polishing services for existing marble surfaces.',
        price: 1500,
        category: 'restoration',
      },
      {
        title: 'Design Consultation',
        description: 'Professional consultation for marble projects and material selection.',
        price: 500,
        category: 'consultation',
      },
    ];

    for (const service of servicesData) {
      await client.query(
        'INSERT INTO services (title, description, price, category) VALUES ($1, $2, $3, $4)',
        [service.title, service.description, service.price, service.category]
      );
    }
    console.log('✓ Inserted 5 services');

    // Insert Testimonials
    const testimonialsData = [
      {
        client_name: 'Ahmed Hassan',
        client_title: 'CEO, Luxury Homes Co.',
        project_title: 'Classic White Marble Monument',
        text: 'Mermer.az delivered exceptional quality. The marble work exceeds our expectations and our clients are extremely satisfied.',
        rating: 5,
        featured: true,
      },
      {
        client_name: 'Fatima Aliyeva',
        client_title: 'Interior Designer',
        project_title: 'Luxury Kitchen Countertop',
        text: 'Working with Mermer.az has been a pleasure. Their craftsmanship is impeccable and they deliver on time.',
        rating: 5,
        featured: true,
      },
      {
        client_name: 'Ibrahim Karim',
        client_title: 'Architect',
        project_title: 'Marble Flooring Project',
        text: 'Professional team, high-quality materials, and perfect attention to detail. Highly recommended!',
        rating: 5,
        featured: true,
      },
    ];

    for (const testimonial of testimonialsData) {
      await client.query(
        `INSERT INTO testimonials (client_name, client_title, project_title, text, rating, featured)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          testimonial.client_name, testimonial.client_title, testimonial.project_title,
          testimonial.text, testimonial.rating, testimonial.featured,
        ]
      );
    }
    console.log('✓ Inserted 3 testimonials');

    client.release();
    console.log('✅ Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedData();
