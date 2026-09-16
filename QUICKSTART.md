# Quick Start Guide - Mermer.az Website Setup

## Project Stack
- **Framework**: Next.js 14+ with React
- **Styling**: Tailwind CSS
- **Database**: MongoDB
- **Hosting**: Vercel or Netlify
- **Image Storage**: Cloudinary or AWS S3

---

## Installation Steps

### 1. Create Next.js Project
```bash
npx create-next-app@latest mermer-az --typescript --tailwind
cd mermer-az
```

Choose these options:
- ✅ TypeScript: Yes
- ✅ Tailwind CSS: Yes
- ✅ App Router: Yes
- ❌ Src/ directory: No
- ✅ ESLint: Yes

### 2. Install Required Dependencies
```bash
npm install axios
npm install -D @types/node @types/react
```

### 3. Project Structure
```bash
mkdir -p public/images/{360-frames,projects,hero}
mkdir -p app/components
mkdir -p app/lib
```

### 4. Copy Component Files
Place the following files in your project:
- `Viewer360.jsx` → `app/components/`
- `Viewer360.module.css` → `app/components/`
- `ProductShowcaseExample.jsx` → `app/` (or specific page)

### 5. Configuration

**next.config.js:**
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 's3.amazonaws.com',
      },
    ],
  },
};

module.exports = nextConfig;
```

**tailwind.config.js:**
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

---

## Running the Project

### Development
```bash
npm run dev
# Visit http://localhost:3000
```

### Production Build
```bash
npm run build
npm run start
```

---

## Preparing Your 360 Images

### Quick Test with Placeholder Images
```bash
# Generate 60 test images (1920x1440 white background)
for i in {1..60}; do
  convert -size 1920x1440 xc:white \
    -pointsize 60 -draw "text 900,720 'Frame $i'" \
    public/images/360-frames/test-$i.jpg
done
```

### Using Real Marble Photos
1. Capture 60 photos of your marble work (see 360_VIEWER_GUIDE.md)
2. Optimize images: ~1920×1440, 120-180 KB each
3. Name: `marble-001.jpg` through `marble-060.jpg`
4. Place in: `public/images/360-frames/`

---

## Project Routes Structure

```
/                      → Home page
/projects              → Projects listing
/project/:id           → Project detail with 360 viewer
/about                 → About company
/contact               → Contact form
/gallery               → Full gallery
/admin                 → Admin dashboard (protected)
```

---

## Basic Page Example

**app/page.jsx:**
```jsx
import Viewer360 from './components/Viewer360';

export default function Home() {
  // Generate array of frame URLs
  const frames = Array.from({ length: 60 }, (_, i) => 
    `/images/360-frames/marble-${String(i + 1).padStart(3, '0')}.jpg`
  );

  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="h-screen flex items-center justify-center bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-4">Mermer.az</h1>
          <p className="text-xl mb-8">Premium Marble Works</p>
          <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-bold">
            Explore Gallery
          </button>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Featured Monument</h2>
          <p className="text-gray-600 mb-8">Scroll to rotate the 360° view</p>
          
          <Viewer360
            frames={frames}
            title="Classic Marble Monument"
            height="600px"
          />
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Order?</h2>
          <button className="bg-purple-600 text-white px-8 py-3 rounded-lg font-bold">
            Request Quote
          </button>
        </div>
      </section>
    </main>
  );
}
```

---

## Environment Variables

Create `.env.local`:
```
# Cloudinary (for image storage)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# MongoDB
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/mermer-az

# Email
SENDGRID_API_KEY=your_sendgrid_key
ADMIN_EMAIL=admin@mermer.az
```

---

## Deploying to Vercel

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/mermer-az.git
git push -u origin main
```

### 2. Deploy
1. Visit vercel.com
2. Click "New Project"
3. Select your GitHub repository
4. Add environment variables
5. Click Deploy

**Vercel Dashboard:**
- https://vercel.com/dashboard
- Auto-deploys on git push
- Free SSL certificate
- Automatic image optimization

---

## Next Steps

1. ✅ Create Next.js project
2. ✅ Copy components and CSS files
3. ✅ Set up 360 images (or use test images)
4. ✅ Create basic home page
5. ✅ Set up MongoDB connection
6. ✅ Build projects listing page
7. ✅ Build project detail page with Viewer360
8. ✅ Create contact form
9. ✅ Deploy to Vercel

---

## Common Tasks

### Add a New Project with 360 Viewer
```jsx
// app/project/[id]/page.jsx
export default function ProjectPage({ params }) {
  const project = {
    id: '1',
    title: 'White Marble Monument',
    description: 'Beautiful carved monument...',
    images: Array.from({ length: 60 }, (_, i) => 
      `/images/360-frames/project-1/frame-${i + 1}.jpg`
    ),
  };

  return (
    <main>
      <Viewer360 
        frames={project.images}
        title={project.title}
        height="700px"
      />
    </main>
  );
}
```

### Optimize Images for Production
```bash
# Using ImageMagick
mogrify -resize 1920x1440 -quality 85 -format jpg *.png

# Using WebP conversion
mogrify -resize 1920x1440 -quality 80 -format webp *.jpg
```

---

## Troubleshooting

**Images not showing:**
```
Check: public/images/360-frames/ folder exists with correct images
```

**Slow performance:**
```
- Optimize image sizes (<150KB each)
- Increase preloadCount if images are large
- Use Cloudinary for CDN
```

**Build errors:**
```
npm run lint
npm run build
# Check for errors and fix TypeScript issues
```

---

## Resources

- Next.js Docs: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Vercel Deployment: https://vercel.com/docs
- MongoDB Atlas: https://www.mongodb.com/cloud/atlas
- Cloudinary Images: https://cloudinary.com/

---

## Support

For issues:
1. Check the ARCHITECTURE.md for system design
2. See 360_VIEWER_GUIDE.md for image preparation
3. Review ProductShowcaseExample.jsx for usage patterns
4. Check Next.js documentation

Happy building! 🚀
