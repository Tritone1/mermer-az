# Complete Setup Instructions - Mermer.az Website

## ✅ Project Structure Created

All files have been successfully created! Here's what you now have:

### 📁 Configuration Files
- ✅ `package.json` - Project dependencies and scripts
- ✅ `next.config.js` - Next.js configuration
- ✅ `tailwind.config.js` - Tailwind CSS setup
- ✅ `postcss.config.js` - CSS processing
- ✅ `tsconfig.json` - TypeScript configuration
- ✅ `.env.local` - Environment variables template
- ✅ `.gitignore` - Git ignore rules

### 📚 Documentation
- ✅ `README.md` - Main project documentation
- ✅ `ARCHITECTURE.md` - System design and tech stack
- ✅ `360_VIEWER_GUIDE.md` - Photography and image preparation
- ✅ `QUICKSTART.md` - Quick start guide
- ✅ `DATABASE_SETUP.md` - PostgreSQL setup guide

### 🗄️ Database
- ✅ `lib/db.ts` - PostgreSQL connection pool
- ✅ `scripts/migrate.js` - Database migration script
- ✅ `scripts/seed.js` - Database seeding script

### 🎨 Frontend Components
- ✅ `app/globals.css` - Global styles
- ✅ `app/layout.tsx` - Root layout
- ✅ `app/page.tsx` - Home page
- ✅ `app/projects/page.tsx` - Projects listing
- ✅ `app/project/[id]/page.tsx` - Project detail with 360 viewer
- ✅ `app/services/page.tsx` - Services page
- ✅ `app/contact/page.tsx` - Contact form
- ✅ `app/about/page.tsx` - About page

### 🧩 Components
- ✅ `app/components/Navbar.jsx` - Navigation bar
- ✅ `app/components/Footer.jsx` - Footer
- ✅ `app/components/Viewer360.jsx` - 360° product viewer
- ✅ `app/components/Viewer360.module.css` - Viewer styles

### 🔌 API Routes
- ✅ `app/api/projects/route.ts` - Projects API (GET/POST)
- ✅ `app/api/contact/route.ts` - Contact API (GET/POST)

---

## 🚀 Next Steps - Complete Setup Guide

### Step 1: Install PostgreSQL (Windows)

1. Download from: https://www.postgresql.org/download/windows/
2. Run installer with these settings:
   - Password: `postgres` (or your choice - remember it!)
   - Port: `5432` (default)
3. After installation, verify:
   ```powershell
   psql -U postgres -h localhost
   # Enter password
   # Should show: postgres=#
   \q  # Exit
   ```

4. Create the database:
   ```powershell
   psql -U postgres
   CREATE DATABASE mermer_az;
   \l  # List databases (should see mermer_az)
   \q  # Exit
   ```

**See `DATABASE_SETUP.md` for detailed Windows PostgreSQL setup**

### Step 2: Configure Environment Variables

Edit `.env.local`:

```env
# PostgreSQL (update password if different from 'postgres')
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/mermer_az

# Cloudinary (optional - for image hosting)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email (optional - for contact form notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
ADMIN_EMAIL=admin@mermer.az

# App Settings
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development
```

### Step 3: Install Project Dependencies

```bash
# Navigate to project directory
cd "c:\Users\kanan\Desktop\Mermer.az"

# Install all dependencies
npm install
```

This will install:
- Next.js 14+
- React 18+
- TypeScript
- Tailwind CSS
- PostgreSQL client (pg)
- Other dependencies

### Step 4: Run Database Migrations

```bash
# Create all database tables
npm run db:migrate
```

You should see:
```
Starting database migrations...
✓ Executed: CREATE TABLE IF NOT EXISTS projects...
✓ Executed: CREATE TABLE IF NOT EXISTS contacts...
...
✅ All migrations completed successfully!
```

### Step 5: Seed Sample Data

```bash
# Populate database with sample projects, services, testimonials
npm run db:seed
```

You should see:
```
Starting database seeding...
✓ Inserted 3 projects
✓ Inserted 5 services
✓ Inserted 3 testimonials
✅ Database seeding completed successfully!
```

### Step 6: Create Placeholder Images

Create the directory for 360 frames (for testing):

```bash
# Windows - Create directories
mkdir -p public/images/360-frames
mkdir -p public/images/projects
mkdir -p public/images/hero
```

You can later replace placeholder images with real marble photos.

### Step 7: Start Development Server

```bash
npm run dev
```

You should see:
```
  ▲ Next.js 14.1.4
  - Local:        http://localhost:3000
  - Environments: .env.local
```

### Step 8: Open in Browser

Visit: **http://localhost:3000**

You should see:
- ✅ Beautiful home page with hero section
- ✅ Featured 360° viewer (with placeholder)
- ✅ Services section
- ✅ Testimonials
- ✅ Working navigation and footer
- ✅ All pages functional

### Step 9: Test Key Features

**Test Navigation:**
- Home → /
- Projects → /projects (shows 3 sample projects from database)
- Services → /services (shows sample services)
- About → /about
- Contact → /contact

**Test Project Detail:**
- Click any project → Shows project details with 360 viewer
- 360 Viewer with placeholder images

**Test Contact Form:**
- Fill form on /contact
- Submit → Data saved to database
- Check console for confirmation

**Check Database:**
```bash
# Connect to database
psql -U postgres -d mermer_az

# Check projects table
SELECT title, category FROM projects;

# Check contacts table
SELECT name, email, status FROM contacts;

# Exit
\q
```

---

## 📸 Adding Real Marble Images

### For 360° Viewer:

1. Capture 60 sequential photos (see `360_VIEWER_GUIDE.md`)
2. Optimize: ~1920×1440, 150KB each
3. Name: `marble-001.jpg` to `marble-060.jpg`
4. Place in: `public/images/360-frames/`
5. Update database with image URLs

### For Project Gallery:

1. Prepare high-quality images of your marble works
2. Optimize for web: ~1200×800, 100-200KB
3. Place in: `public/images/projects/`
4. Add to database via API or direct insert

### Cloudinary Setup (Optional but Recommended):

```bash
# Sign up at https://cloudinary.com/
# Get your cloud name and API keys
# Update .env.local with credentials
# Use Cloudinary URL for all images
```

---

## 🗄️ Database Operations

### View All Projects:
```sql
psql -U postgres -d mermer_az
SELECT * FROM projects;
```

### Add New Project (via SQL):
```sql
INSERT INTO projects (
  title, description, category, location, client_name,
  material, dimensions, finish_type, featured
) VALUES (
  'Beautiful Monument', 
  'Description here',
  'monuments',
  'Istanbul, Turkey',
  'Client Name',
  'White Marble',
  '2.5m x 1.5m',
  'Polished',
  true
);
```

### View Contact Submissions:
```sql
SELECT * FROM contacts WHERE status = 'pending';
UPDATE contacts SET status = 'reviewed' WHERE id = 1;
```

---

## 🔧 Common Commands

```bash
# Development
npm run dev          # Start dev server

# Build & Deploy
npm run build        # Production build
npm run start        # Start production server

# Database
npm run db:migrate   # Create tables
npm run db:seed      # Add sample data

# Linting
npm run lint         # Check for errors

# Utilities
npm install          # Install dependencies
npm update           # Update packages
```

---

## 📝 What to Do Next

### Immediate:
1. ✅ Run through all 9 setup steps above
2. ✅ Test all pages and features
3. ✅ Verify database connection

### Short Term:
1. Add real marble photos
2. Update project information in database
3. Configure email service for contact form
4. Set up Cloudinary for image hosting

### Medium Term:
1. Create admin panel for content management
2. Add image optimization
3. Set up analytics
4. Configure SEO

### Long Term:
1. Deploy to Vercel/Netlify
2. Set up custom domain
3. Implement search functionality
4. Add more features (filters, wishlist, etc.)

---

## 🆘 Troubleshooting

### PostgreSQL Connection Error:
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
- PostgreSQL service not running
- Check: Services → PostgreSQL → Start it
- Or: Wrong DATABASE_URL
- Or: Database doesn't exist (run migration)

### npm install fails:
```bash
# Clear cache and try again
npm cache clean --force
npm install
```

### Port 3000 already in use:
```bash
npm run dev -- -p 3001  # Use different port
# Or kill process using port 3000
```

### Database migration fails:
```bash
# Check database exists
psql -U postgres -l

# Check database is accessible
psql -U postgres -d mermer_az

# Run migration with verbose output
node scripts/migrate.js
```

---

## 📚 Documentation Files

- **README.md** - Project overview and features
- **ARCHITECTURE.md** - System design and tech stack
- **DATABASE_SETUP.md** - PostgreSQL setup guide
- **360_VIEWER_GUIDE.md** - Photography instructions
- **QUICKSTART.md** - Quick start guide

---

## 📞 Support

If you encounter issues:

1. Check the relevant documentation file above
2. Review error messages carefully
3. Check console output for clues
4. Verify all environment variables are set
5. Ensure PostgreSQL is running

---

## 🎉 Success Indicators

✅ Database migrations completed  
✅ Sample data seeded successfully  
✅ Development server running on http://localhost:3000  
✅ Home page displays correctly  
✅ Navigation works  
✅ Projects page loads data from database  
✅ Contact form submits data  
✅ All pages responsive on mobile  

**If all above are true, your setup is complete!**

---

**Next: Follow the 9 steps above to get started! 🚀**
