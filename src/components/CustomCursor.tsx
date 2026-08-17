import React, { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [cursorVariant, setCursorVariant] = useState<'default' | 'hover' | 'project'>('default');
  const [isVisible, setIsVisible] = useState(false);

  // High performance MotionValues - bypasses React render cycle entirely
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Snappy, zero-latency spring physics (120 FPS)
  const springX = useSpring(rawX, { damping: 26, stiffness: 450, mass: 0.1 });
  const springY = useSpring(rawY, { damping: 26, stiffness: 450, mass: 0.1 });

  const dotSpringX = useSpring(rawX, { damping: 35, stiffness: 800, mass: 0.02 });
  const dotSpringY = useSpring(rawY, { damping: 35, stiffness: 800, mass: 0.02 });

  const prevTargetRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth < 768 || 'ontouchstart' in window) {
      return;
    }
    setIsVisible(true);

    const onMouseMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target || target === prevTargetRef.current) return;
      prevTargetRef.current = target;

      const projectCard = target.closest('[data-cursor="project"]');
      const clickable = target.closest('button, a, input, select, textarea, [role="button"], .clickable');

      if (projectCard) {
        setCursorVariant('project');
      } else if (clickable) {
        setCursorVariant('hover');
      } else {
        setCursorVariant('default');
      }
    };

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [rawX, rawY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Precision Center Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-indigo-600 rounded-full pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 shadow-sm"
        style={{
          x: dotSpringX,
          y: dotSpringY,
          transform: 'translate3d(0,0,0)',
        }}
      />

      {/* Smooth Fluid Outer Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-50 rounded-full flex items-center justify-center font-mono font-bold tracking-wider"
        style={{
          x: springX,
          y: springY,
          translateX: '-50%',
          translateY: '-50%',
          transform: 'translate3d(0,0,0)',
        }}
        animate={{
          width: cursorVariant === 'project' ? 70 : cursorVariant === 'hover' ? 44 : 24,
          height: cursorVariant === 'project' ? 70 : cursorVariant === 'hover' ? 44 : 24,
          backgroundColor:
            cursorVariant === 'project'
              ? 'rgba(79, 70, 229, 0.95)'
              : cursorVariant === 'hover'
              ? 'rgba(2, 132, 199, 0.12)'
              : 'rgba(99, 102, 241, 0.08)',
          borderColor:
            cursorVariant === 'project'
              ? '#ffffff'
              : cursorVariant === 'hover'
              ? 'rgba(2, 132, 199, 0.7)'
              : 'rgba(99, 102, 241, 0.45)',
          borderWidth: cursorVariant === 'project' ? 2 : cursorVariant === 'hover' ? 2 : 1.5,
          color: '#ffffff',
          boxShadow:
            cursorVariant === 'project'
              ? '0 10px 25px -5px rgba(79, 70, 229, 0.4)'
              : '0 4px 12px -2px rgba(99, 102, 241, 0.1)',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 350, mass: 0.1 }}
      >
        {cursorVariant === 'project' && (
          <span className="text-[10px] uppercase text-white font-bold tracking-wider">
            VIEW
          </span>
        )}
      </motion.div>
    </>
  );
};
