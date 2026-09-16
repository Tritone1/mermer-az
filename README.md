# Mermer.az - Marble Portfolio Website

A modern, responsive marble portfolio website with interactive 360° product viewer, built with Next.js, React, TypeScript, Tailwind CSS, and PostgreSQL.

## 🚀 Features

- **Interactive 360° Viewer**: Scroll-triggered product rotation with smooth frame transitions
- **Project Gallery**: Beautiful project showcase with filtering by category
- **Responsive Design**: Mobile-first approach, works perfectly on all devices
- **Database Integration**: PostgreSQL for projects, testimonials, services, and contact submissions
- **Contact Form**: Professional inquiry system with validation
- **Modern UI**: Gradient effects, smooth animations, and beautiful typography
- **Performance Optimized**: Image optimization, code splitting, and lazy loading

## 📋 Project Structure

```
mermer-az/
├── app/
│   ├── api/
│   │   ├── projects/route.ts      # Projects API
│   │   └── contact/route.ts       # Contact API
│   ├── components/
│   │   ├── Navbar.jsx             # Navigation
│   │   ├── Footer.jsx             # Footer
│   │   ├── Viewer360.jsx          # 360° Viewer
│   │   └── Viewer360.module.css   # Viewer styles
│   ├── project/
│   │   └── [id]/page.tsx          # Project detail
│   ├── projects/
│   │   └── page.tsx               # Projects listing
│   ├── contact/
│   │   └── page.tsx               # Contact form
│   ├── globals.css                # Global styles
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Home page
├── lib/
│   └── db.ts                      # Database connection
├── scripts/
│   ├── migrate.js                 # Database migration
│   └── seed.js                    # Database seeding
├── public/
│   └── images/
│       ├── 360-frames/            # 360° viewer images
│       ├── projects/              # Project images
│       └── hero/                  # Hero images
├── .env.local                     # Environment variables
├── package.json                   # Dependencies
├── next.config.js                 # Next.js config
├── tailwind.config.js             # Tailwind config
└── postcss.config.js              # PostCSS config
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14+
- **Language**: TypeScript, JavaScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL
- **Frontend**: React 18+
- **Deployment**: Vercel, Netlify, or self-hosted

## 📦 Installation

### Prerequisites

- Node.js 18+
- npm or yarn
- PostgreSQL 12+

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Configure Environment Variables

Create `.env.local` file:

```env
# PostgreSQL Database
DATABASE_URL=postgresql://postgres:password@localhost:5432/mermer_az

# Cloudinary (optional)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
ADMIN_EMAIL=admin@mermer.az

# App Settings
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

### Step 3: Setup PostgreSQL Database

**On Windows (using PostgreSQL installer):**

1. Create database:
```sql
CREATE DATABASE mermer_az;
```

2. Update `DATABASE_URL` in `.env.local` with your credentials

### Step 4: Run Migrations

```bash
npm run db:migrate
```

This creates all necessary tables: projects, contacts, services, testimonials, team_members, gallery_albums

### Step 5: Seed Sample Data

```bash
npm run db:seed
```

This populates the database with sample projects, services, and testimonials for testing.

### Step 6: Start Development Server

```bash
npm run dev
```

Visit http://localhost:3000 in your browser.

## 🗄️ Database Schema

### Projects Table
```sql
CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL UNIQUE,
  description TEXT,
  category VARCHAR(100),
  location VARCHAR(255),
  client_name VARCHAR(255),
  testimonial TEXT,
  material VARCHAR(100),
  dimensions VARCHAR(100),
  finish_type VARCHAR(100),
  image_url VARCHAR(500),
  gallery_images TEXT[],
  viewer_360_images TEXT[],
  featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Contacts Table
```sql
CREATE TABLE contacts (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  project_type VARCHAR(100),
  budget VARCHAR(100),
  description TEXT,
  attachments TEXT[],
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 🎨 Using the 360° Viewer

### Component Props

```jsx
<Viewer360
  frames={arrayOfImageUrls}    // Array of 60-120 image URLs
  title="Product Name"         // Display title
  height="600px"              // Container height
  preloadCount={10}           // Frames to preload
  enableSwipe={true}          // Mobile swipe support
/>
```

### Preparing Images

1. **Capture 60 sequential photos** of your marble work at 6° intervals
2. **Optimize images**: 1920×1440, ~150KB each
3. **Name sequentially**: `marble-001.jpg` through `marble-060.jpg`
4. **Place in**: `public/images/360-frames/`

See [360_VIEWER_GUIDE.md](./360_VIEWER_GUIDE.md) for detailed photography instructions.

## 📱 API Endpoints

### GET Projects
```
GET /api/projects
GET /api/projects?id=1
GET /api/projects?featured=true
```

### POST Project
```
POST /api/projects
Body: {
  title, description, category, location, clientName,
  testimonial, material, dimensions, finishType,
  imageUrl, galleryImages, viewer360Images, featured
}
```

### POST Contact
```
POST /api/contact
Body: {
  name, email, phone, projectType, budget, description, attachments
}
```

### GET Contacts
```
GET /api/contact
GET /api/contact?status=pending
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push

```bash
# Or deploy via CLI
npm i -g vercel
vercel
```

### Deploy to Netlify

1. Connect GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `.next`
4. Add environment variables
5. Deploy

### Self-Host

```bash
# Build
npm run build

# Start
npm start
```

## 📝 Pages

- **Home** (`/`): Hero, featured work, services, testimonials
- **Projects** (`/projects`): Filterable project gallery
- **Project Detail** (`/project/:id`): Individual project with 360° viewer
- **Contact** (`/contact`): Inquiry form and contact info
- **Services** (`/services`): Service listing (coming soon)
- **About** (`/about`): Company information (coming soon)

## 🎯 Next Steps

1. ✅ Replace sample images with real marble photos
2. ✅ Upload to image CDN (Cloudinary/AWS S3)
3. ✅ Update project data in database
4. ✅ Configure email service
5. ✅ Set up Google Analytics
6. ✅ Deploy to production
7. ✅ Set up SSL certificate
8. ✅ Configure custom domain

## 📚 Documentation

- [ARCHITECTURE.md](./ARCHITECTURE.md) - System design and tech stack
- [360_VIEWER_GUIDE.md](./360_VIEWER_GUIDE.md) - Photography and image prep
- [QUICKSTART.md](./QUICKSTART.md) - Quick start guide
- [Next.js Docs](https://nextjs.org/docs)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)

## 🔧 Troubleshooting

### Database Connection Error
- Ensure PostgreSQL is running
- Verify `DATABASE_URL` in `.env.local`
- Check database exists: `psql -l`

### Images Not Loading
- Check `public/images/360-frames/` folder exists
- Verify image paths in database
- Check browser console for 404 errors

### Performance Issues
- Optimize image file sizes
- Increase `preloadCount` for better preloading
- Use CDN for image hosting
- Enable caching headers

## 📄 License

This project is proprietary and not for redistribution.

## 📞 Support

For questions or issues, please contact: info@mermer.az

---

**Happy building! 🏛️✨**
