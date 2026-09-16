# 360° Product Viewer - Implementation Guide

## Overview

The `Viewer360` component creates an interactive 360-degree product viewer that responds to:
- **Page scroll** - Changes frame based on scroll position within the viewport
- **Mouse wheel** (on hover) - Manual rotation with wheel input
- **Touch swipe** (mobile) - Horizontal swipe gestures
- **Frame counter & progress bar** - Visual feedback of current position

---

## How It Works

### Mechanism
1. **Frame Array**: Requires 60-120 sequential images of your product rotated 360°
2. **Scroll Detection**: Tracks element position in viewport
3. **Progress Mapping**: Maps scroll progress (0-1) to frame index
4. **Image Display**: Renders current frame with smooth transitions
5. **Preloading**: Intelligently preloads nearby frames for smooth playback

### Example Flow
```
Viewport position → Scroll progress (0-1) → Frame index (0-59) → Display image
```

---

## Component Props

```jsx
<Viewer360
  frames={arrayOfImageUrls}           // Required: Array of 60-120 image URLs
  title="Product Name"                // Optional: Display title (default: 'Product Viewer')
  height="600px"                      // Optional: Container height (default: '600px')
  preloadCount={10}                   // Optional: Frames to preload (default: 10)
  enableSwipe={true}                  // Optional: Enable mobile swipe (default: true)
/>
```

---

## Image Preparation Guide

### Step 1: Capture Photos

**Equipment Needed:**
- High-resolution camera (DSLR or mirrorless recommended)
- Sturdy turntable or lazy Susan
- Tripod for camera
- Professional lighting setup

**Setup Instructions:**
1. Place marble work on turntable
2. Mount camera on tripod at center height of subject
3. Ensure consistent distance (same focal length)
4. Set up lighting (key light, fill light, back light)
5. Use manual exposure settings (fixed ISO, aperture, shutter speed)

### Step 2: Capture Sequence

**For 60-frame sequence (6° intervals):**
```
Rotation: 0°, 6°, 12°, 18°, ..., 354°
Total: 360° ÷ 6° = 60 images
```

**For 120-frame sequence (3° intervals - smoother):**
```
Rotation: 0°, 3°, 6°, 9°, ..., 357°
Total: 360° ÷ 3° = 120 images
Recommended for high-end products
```

**Capture Settings:**
- Resolution: Minimum 2560×1920, recommended 4000×3000+
- Format: RAW or high-quality JPEG
- White balance: Fixed (use Kelvin value, not auto)
- Focus: Manual focus (lock before sequence)
- Shutter speed: 1/125 or faster (avoid motion blur)

### Step 3: Post-Processing

**In Lightroom/Capture One:**
1. Apply consistent color correction to all 60 images
2. Adjust exposure uniformly across sequence
3. Straighten horizon if needed

**In Photoshop/GIMP:**
1. Crop all images to identical dimensions (e.g., 1920×1440)
2. Remove turntable/background (use background removal service or manual)
3. Ensure subject is centered in all frames
4. Export as PNG (transparent background) or white background

### Step 4: Optimize Files

**Using ImageMagick (command line):**
```bash
# Resize and optimize JPEGs
mogrify -resize 1920x1440 -quality 85 *.jpg

# Or optimize PNGs
mogrify -resize 1920x1440 *.png
optipng -o2 *.png
```

**Using Squoosh (online):**
1. Upload batch of images
2. Set quality to 80-85 for JPEG
3. Target size: 100-200KB per image
4. Download optimized versions

### Step 5: Naming Convention

**Recommended naming for 60 frames:**
```
marble-work-001.jpg
marble-work-002.jpg
marble-work-003.jpg
...
marble-work-060.jpg
```

**Why sequential numbering?**
- Easy to verify sequence is complete
- Simple to sort and upload
- Compatible with automation tools

---

## Usage Examples

### Basic Usage
```jsx
import Viewer360 from '@/components/Viewer360';

export default function MarbleShowcase() {
  const frames = Array.from({ length: 60 }, (_, i) => 
    `/images/360-frames/marble-${String(i + 1).padStart(3, '0')}.jpg`
  );

  return (
    <Viewer360
      frames={frames}
      title="Marble Monument"
      height="600px"
    />
  );
}
```

### Dynamic Data from Database
```jsx
import Viewer360 from '@/components/Viewer360';
import { getProjectById } from '@/lib/db';

export default async function ProjectDetail({ params }) {
  const project = await getProjectById(params.id);
  
  return (
    <Viewer360
      frames={project.viewer360Images}
      title={project.title}
      height="700px"
      preloadCount={15}
    />
  );
}
```

### With Additional Information
```jsx
<section className="py-12">
  <div className="max-w-6xl mx-auto">
    <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
    <p className="text-gray-600 mb-8">{project.description}</p>
    
    <Viewer360
      frames={project.viewer360Images}
      title={project.title}
      height="600px"
    />

    <div className="mt-12 grid md:grid-cols-2 gap-8">
      <div>
        <h3 className="text-xl font-bold mb-4">Specifications</h3>
        {/* Specs */}
      </div>
      <div>
        <h3 className="text-xl font-bold mb-4">Details</h3>
        {/* Details */}
      </div>
    </div>
  </div>
</section>
```

---

## Advanced Features

### Custom Frame Navigation
```jsx
const [currentFrame, setCurrentFrame] = useState(0);

// Manual frame selection
<select 
  value={currentFrame}
  onChange={(e) => setCurrentFrame(Number(e.target.value))}
>
  {frames.map((_, i) => (
    <option key={i} value={i}>Frame {i + 1}</option>
  ))}
</select>
```

### Keyboard Controls
```jsx
useEffect(() => {
  const handleKeyPress = (e) => {
    if (e.key === 'ArrowRight') setCurrentFrame(prev => prev + 1);
    if (e.key === 'ArrowLeft') setCurrentFrame(prev => prev - 1);
  };
  window.addEventListener('keydown', handleKeyPress);
  return () => window.removeEventListener('keydown', handleKeyPress);
}, []);
```

### Autoplay Mode
```jsx
const [isAutoPlay, setIsAutoPlay] = useState(false);

useEffect(() => {
  if (!isAutoPlay) return;
  
  const interval = setInterval(() => {
    setCurrentFrame(prev => (prev + 1) % frames.length);
  }, 100); // Adjust speed
  
  return () => clearInterval(interval);
}, [isAutoPlay, frames.length]);
```

---

## Performance Optimization

### Image Compression Targets
| Format | Target Size | Quality |
|--------|------------|---------|
| JPEG   | 120-180 KB | 85%     |
| WebP   | 80-120 KB  | 80%     |
| AVIF   | 60-100 KB  | 75%     |

### CDN Strategy
1. **Upload to Cloudinary/AWS S3**
2. **Set cache headers**: `Cache-Control: public, max-age=31536000`
3. **Use Next.js Image component** for automatic optimization
4. **Enable format negotiation** (WebP for modern browsers)

### Lazy Loading
```jsx
{/* First 3-5 frames load immediately */}
{/* Remaining frames load on scroll/hover */}
{/* Mobile: Load on-demand based on swipe position */}
```

### Mobile Optimization
- Serve 50% resolution on mobile devices
- Reduce preload count to 5 frames on slow connections
- Implement touch feedback (haptic if available)

---

## File Structure

```
public/
└── images/
    ├── 360-frames/
    │   ├── project-1/
    │   │   ├── marble-001.jpg
    │   │   ├── marble-002.jpg
    │   │   └── ... (60 total)
    │   ├── project-2/
    │   │   └── ... (60 images)
    │   └── project-3/
    │       └── ... (120 images - ultra smooth)
    └── projects/
        └── [regular project gallery images]

src/
└── components/
    ├── Viewer360.jsx
    └── Viewer360.module.css
```

---

## Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome  | ✅ Full | Latest versions |
| Firefox | ✅ Full | Latest versions |
| Safari  | ✅ Full | iOS 13+ |
| Edge    | ✅ Full | Chromium-based |
| IE 11   | ❌ Not supported | Use polyfills if needed |

---

## Troubleshooting

### Images Not Loading
- Check image paths are correct
- Verify images exist in public folder
- Check CORS headers if using external CDN

### Scroll Not Triggering
- Ensure viewport has enough scroll space
- Add padding/content above and below viewer
- Check if scroll handler is properly attached

### Jittery Animation
- Pre-load more frames: `preloadCount={20}`
- Optimize image file sizes
- Disable other heavy animations on page

### Mobile Performance
- Reduce preload count for slow connections
- Use lower resolution on mobile
- Implement connection detection

---

## Best Practices

1. **Image Quality**: Use professional photography, not smartphone photos
2. **Consistency**: Maintain same lighting, distance, and focus throughout sequence
3. **File Size**: Keep images under 200KB each for fast loading
4. **Testing**: Test on multiple devices (desktop, tablet, mobile)
5. **Accessibility**: Provide alt text and frame information
6. **Metadata**: Store 360-frame info in database for SEO

---

## Example File Sizes

**60 JPEG images at 1920×1440:**
- Unoptimized: ~30-40 MB
- Optimized (quality 85): ~8-10 MB
- WebP format (quality 80): ~6-8 MB
- **Recommended**: Use WebP + JPEG fallback

---

## Integration with Your Website

### Home Page Section
```jsx
// app/page.jsx
<section className="py-16">
  <h2>Featured Work</h2>
  <Viewer360 frames={featuredFrames} title="Premium Monument" />
  <p>Scroll down to rotate the view</p>
</section>
```

### Project Detail Page
```jsx
// app/project/[id]/page.jsx
const project = await getProject(id);
<Viewer360 frames={project.viewer360Images} title={project.title} />
```

### Gallery Page
```jsx
// app/gallery/page.jsx
{projects.map(project => (
  <Viewer360 
    key={project.id}
    frames={project.viewer360Images} 
    title={project.title}
  />
))}
```

---

## Next Steps

1. ✅ Set up photography session
2. ✅ Capture 60 images per product
3. ✅ Optimize and name images sequentially
4. ✅ Upload to CDN (Cloudinary/S3)
5. ✅ Create image arrays in database
6. ✅ Integrate Viewer360 component
7. ✅ Test on multiple devices
8. ✅ Deploy to production

---

## Support & Resources

- Next.js Image Optimization: https://nextjs.org/docs/basic-features/image-optimization
- Cloudinary Setup: https://cloudinary.com/documentation/react_integration
- Image Optimization Tools: Squoosh, ImageOptim, TinyPNG
- Photography Tips: Look for "360 product photography" tutorials
