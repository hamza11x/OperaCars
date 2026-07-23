import { useRef, useEffect } from 'react';
import { useScroll, MotionConfig, useTransform } from 'framer-motion';

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollYProgress } = useScroll();

  // Map scroll progress to video currentTime (0-100% of video)
  const videoProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Start playing video when component mounts
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(err => {
        console.warn('Video play prevented:', err);
        // This happens when autoplay is blocked - we'll rely on scroll to play
      });
    }

    // Update video currentTime based on scroll
    const handleScroll = () => {
      if (video) {
        // Update currentTime based on scroll progress
        video.currentTime = video.duration * videoProgress.get();
      }
    };

    // Update on scroll
    const scrollHandler = () => requestAnimationFrame(handleScroll);
    window.addEventListener('scroll', scrollHandler);

    return () => {
      window.removeEventListener('scroll', scrollHandler);
    };
  }, [videoProgress]);

  return (
    <MotionConfig
      // Reduced motion support
      isStatic={typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches}
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-[100vh] object-cover"
        poster="/assets/videos/poster.jpg"
        // Disable video controls for cleaner look
        controls={false}
      >
        <source src="/assets/videos/hero.mp4" type="video/mp4" />
        {/* Fallback for browsers that don't support video */}
        Your browser does not support the video tag.
      </video>
    </MotionConfig>
  );
}