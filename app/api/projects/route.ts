import { query } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const featured = searchParams.get('featured');

    let queryText = 'SELECT * FROM projects';
    const params = [];

    if (id) {
      queryText += ' WHERE id = $1';
      params.push(id);
    } else if (featured === 'true') {
      queryText += ' WHERE featured = true';
    }

    queryText += ' ORDER BY created_at DESC';

    const result = await query(queryText, params);
    
    return NextResponse.json({
      success: true,
      data: result.rows,
      count: result.rowCount,
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      title,
      description,
      category,
      location,
      clientName,
      testimonial,
      material,
      dimensions,
      finishType,
      imageUrl,
      galleryImages,
      viewer360Images,
      featured,
    } = body;

    const result = await query(
      `INSERT INTO projects (
        title, description, category, location, client_name, testimonial,
        material, dimensions, finish_type, image_url, gallery_images,
        viewer_360_images, featured
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
      RETURNING *`,
      [
        title,
        description,
        category,
        location,
        clientName,
        testimonial,
        material,
        dimensions,
        finishType,
        imageUrl,
        JSON.stringify(galleryImages || []),
        JSON.stringify(viewer360Images || []),
        featured || false,
      ]
    );

    return NextResponse.json(
      { success: true, data: result.rows[0] },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating project:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create project' },
      { status: 500 }
    );
  }
}
