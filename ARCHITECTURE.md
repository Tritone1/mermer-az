# Marble Portfolio Website - Architecture

## Project Overview
A modern, responsive marble works portfolio website featuring high-quality galleries, project showcases, and an interactive 360-degree product viewer.

## Technology Stack

### Frontend
- **Framework**: Next.js 14+ (React with server-side rendering)
- **Styling**: Tailwind CSS + CSS Modules for custom animations
- **3D/360 Viewer**: Canvas-based scroll-triggered animation
- **Image Optimization**: Next.js Image component for WebP & responsive images
- **State Management**: React Hooks (Context API for global state)

### Backend
- **API**: Next.js API Routes
- **Database**: MongoDB (for projects, testimonials, contact submissions)
- **File Storage**: Cloudinary or AWS S3 (image hosting)
- **Authentication**: NextAuth.js (admin panel)

### DevOps & Deployment
- **Hosting**: Vercel (Next.js optimized) or Netlify
- **CDN**: Cloudflare
- **Email**: SendGrid or Nodemailer
- **Analytics**: Google Analytics + Mixpanel

---

## Project Structure

```
mermer.az/
├── public/
│   ├── images/
│   │   ├── projects/          # Project gallery images
│   │   ├── 360-frames/        # 360 viewer frame sequences
│   │   └── hero/              # Hero section images
│   └── videos/                # Background videos
├── src/
│   ├── app/
│   │   ├── layout.jsx         # Root layout
│   │   ├── page.jsx           # Homepage
│   │   ├── projects/          # Projects listing
│   │   ├── project/[id]/      # Project detail page
│   │   ├── contact/           # Contact page
│   │   ├── about/             # About page
│   │   └── admin/             # Admin dashboard
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Gallery.jsx        # Project gallery grid
│   │   ├── ProjectCard.jsx
│   │   ├── Viewer360.jsx      # 360-degree scroll viewer
│   │   ├── ContactForm.jsx
│   │   ├── Testimonials.jsx
│   │   └── Hero.jsx
│   ├── pages/api/
│   │   ├── projects.js        # GET/POST projects
│   │   ├── contact.js         # Contact form submission
│   │   └── upload.js          # Image upload handler
│   ├── lib/
│   │   ├── db.js              # MongoDB connection
│   │   ├── imagekit.js        # Image optimization
│   │   └── email.js           # Email service
│   ├── styles/
│   │   ├── globals.css
│   │   └── animations.css     # Scroll animations
│   └── hooks/
│       └── useScrollProgress.js
├── .env.local                  # Environment variables
├── next.config.js
├── tailwind.config.js
└── package.json
```

---

## Core Features

### 1. **Interactive 360° Product Viewer**
- **How it works**: 
  - User provides 60-120 sequential images of marble work shot 360°
  - As user scrolls, component calculates scroll progress (0-1)
  - Maps scroll progress to current frame index
  - Displays corresponding image smoothly
  
- **Implementation**: Canvas-based or HTML5 Image with preloading
- **Performance**: Image lazy-loading, frame preloading on hover
- **Mobile**: Touch swipe support + scroll fallback

### 2. **Project Gallery**
- Responsive grid with hover animations
- Filter by category (monuments, countertops, flooring, etc.)
- High-resolution images with lazy loading
- Click to view project details

### 3. **Project Detail Page**
- Before/after slider
- Multiple image gallery (lightbox)
- Project specifications
- Client testimonial
- Related projects carousel

### 4. **Contact & Inquiry System**
- Multi-step contact form
- File upload for custom quotes
- Email notifications
- Admin dashboard to manage inquiries

### 5. **Admin Panel**
- CRUD operations for projects
- Image management/upload
- Contact submission tracking
- Analytics dashboard

---

## Data Models

### Project
```json
{
  "_id": "ObjectId",
  "title": "String",
  "description": "String",
  "category": "String",
  "location": "String",
  "images": ["Array of image URLs"],
  "viewer360Images": ["Array of 60+ frame URLs"],
  "specifications": {
    "material": "String",
    "dimensions": "String",
    "finishType": "String",
    "installationDate": "Date"
  },
  "testimonial": "String",
  "clientName": "String",
  "createdAt": "Date"
}
```

### Contact Submission
```json
{
  "_id": "ObjectId",
  "name": "String",
  "email": "String",
  "phone": "String",
  "projectType": "String",
  "budget": "String",
  "description": "String",
  "attachments": ["Array of URLs"],
  "status": "pending|reviewed|completed",
  "createdAt": "Date"
}
```

---

## Performance Optimization

| Strategy | Implementation |
|----------|-----------------|
| **Image Optimization** | Next.js Image component with WebP format |
| **Code Splitting** | Dynamic imports for heavy components |
| **Caching** | ISR (Incremental Static Regeneration) for projects page |
| **CDN** | Cloudflare for global image delivery |
| **Compression** | Gzip, Brotli for assets |
| **Frame Preloading** | Preload 360 frames on viewport intersection |

---

## SEO Strategy

- Meta tags per page (title, description, OG tags)
- Sitemap.xml generation
- Structured data (JSON-LD for projects)
- Mobile-first indexing
- Fast Core Web Vitals (LCP, FID, CLS)

---

## Security

- CORS configuration for API endpoints
- Rate limiting on contact form API
- Input validation & sanitization
- Environment variables for sensitive data
- HTTPS enforcement
- Admin authentication with JWT tokens

---

## Deployment Checklist

- [ ] Environment variables configured
- [ ] Database seeded with initial projects
- [ ] Image CDN set up (Cloudinary/AWS S3)
- [ ] Email service configured
- [ ] DNS pointed to hosting
- [ ] SSL certificate installed
- [ ] Analytics integrated
- [ ] Sitemap submitted to search engines
- [ ] Mobile responsiveness tested
- [ ] Performance audited (Lighthouse)

---

## Future Enhancements

- **AR Viewer**: WebGL-based 3D model viewer
- **Virtual Tours**: 360° room tours with hotspots
- **E-commerce**: Direct online ordering system
- **Multi-language**: i18n support (English, Turkish, Azerbaijan)
- **Mobile App**: React Native for iOS/Android
- **AI Integration**: Chatbot for inquiries, image recognition for materials
