'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import styles from './Viewer360.module.css';

/**
 * Viewer360 - Interactive 360-degree product viewer triggered by scroll
 * 
 * Props:
 * - frames: Array of image URLs (60-120 images for smooth 360° rotation)
 * - title: Product title
 * - height: Container height (default: 600px)
 * - preloadCount: Number of frames to preload (default: 10)
 * - enableSwipe: Enable mobile swipe (default: true)
 */
export default function Viewer360({ 
  frames, 
  title = 'Product Viewer', 
  height = '600px',
  preloadCount = 10,
  enableSwipe = true
}) {
  const containerRef = useRef(null);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const scrollProgress = useRef(0);
  const preloadedFrames = useRef(new Set([0, 1, 2])); // Start with first 3 frames

  // Handle scroll event
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const element = containerRef.current;
      const rect = element.getBoundingClientRect();
      const elementTop = rect.top;
      const elementBottom = rect.bottom;
      const windowHeight = window.innerHeight;

      // Calculate how much of the element is in viewport
      if (elementBottom < 0 || elementTop > windowHeight) {
        // Element is out of view
        return;
      }

      // Calculate scroll progress (0 to 1) based on element position in viewport
      const progress = 1 - (elementTop / windowHeight);
      scrollProgress.current = Math.max(0, Math.min(1, progress));

      // Map progress to frame index
      const frameIndex = Math.floor(scrollProgress.current * (frames.length - 1));
      setCurrentFrame(frameIndex);

      // Preload nearby frames
      preloadNearbyFrames(frameIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [frames.length]);

  // Preload frames for smooth playback
  const preloadNearbyFrames = (currentIndex) => {
    const newFrames = new Set(preloadedFrames.current);
    
    for (let i = Math.max(0, currentIndex - preloadCount); 
         i <= Math.min(frames.length - 1, currentIndex + preloadCount); 
         i++) {
      newFrames.add(i);
    }

    preloadedFrames.current = newFrames;
  };

  // Handle mouse wheel for manual rotation
  const handleWheel = (e) => {
    if (!isHovered) return;
    
    e.preventDefault();
    
    let newIndex = currentFrame + (e.deltaY > 0 ? 1 : -1);
    newIndex = Math.max(0, Math.min(frames.length - 1, newIndex));
    
    setCurrentFrame(newIndex);
    scrollProgress.current = newIndex / (frames.length - 1);
  };

  // Handle touch swipe for mobile
  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e) => {
    if (!enableSwipe) return;
    
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;

    if (Math.abs(diff) > 30) {
      let newIndex = currentFrame + (diff > 0 ? 1 : -1);
      newIndex = Math.max(0, Math.min(frames.length - 1, newIndex));
      setCurrentFrame(newIndex);
      scrollProgress.current = newIndex / (frames.length - 1);
    }
  };

  return (
    <div className={styles.container} ref={containerRef}>
      <div
        className={styles.viewerWrapper}
        style={{ height }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Main Image Display */}
        <div className={styles.imageContainer}>
          <Image
            src={frames[currentFrame]}
            alt={`${title} - Frame ${currentFrame + 1}`}
            fill
            priority={currentFrame === 0}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 80vw"
            className={styles.image}
          />
        </div>

        {/* Hover Overlay - Desktop */}
        {isHovered && (
          <div className={styles.hoverOverlay}>
            <p className={styles.hoverText}>
              🖱️ Scroll wheel to rotate | Drag to rotate
            </p>
          </div>
        )}

        {/* Mobile Touch Indicator */}
        <div className={styles.mobileIndicator}>
          👆 Swipe to rotate
        </div>

        {/* Progress Bar */}
        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${(currentFrame / (frames.length - 1)) * 100}%` }}
          />
        </div>

        {/* Frame Counter */}
        <div className={styles.frameCounter}>
          {currentFrame + 1} / {frames.length}
        </div>

        {/* Title */}
        <div className={styles.title}>{title}</div>

        {/* 360° Badge */}
        <div className={styles.badge}>360°</div>
      </div>
    </div>
  );
}
