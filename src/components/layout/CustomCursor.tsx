'use client';

import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show custom cursor on desktop devices with fine pointers
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
      
      const target = e.target as HTMLElement;
      // Check if hovering over clickable elements
      setIsHovering(
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') !== null ||
        target.closest('button') !== null
      );
    };

    const onMouseDown = () => setIsClicking(true);
    const onMouseUp = () => setIsClicking(false);
    const onMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      <div 
        className={`custom-cursor-dot ${isHovering ? 'hover' : ''} ${isClicking ? 'click' : ''}`}
        style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
      />
      <div 
        className={`custom-cursor-follower ${isHovering ? 'hover' : ''} ${isClicking ? 'click' : ''}`}
        style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
      />
      
      <style jsx>{`
        .custom-cursor-dot {
          position: fixed;
          top: 0; left: 0;
          width: 6px; height: 6px;
          margin: -3px 0 0 -3px;
          background-color: var(--text-primary);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9999;
          transition: width 0.3s, height 0.3s, margin 0.3s, background-color 0.3s;
          mix-blend-mode: difference;
        }
        .custom-cursor-follower {
          position: fixed;
          top: 0; left: 0;
          width: 32px; height: 32px;
          margin: -16px 0 0 -16px;
          border: 1px solid var(--text-primary);
          border-radius: 50%;
          pointer-events: none;
          z-index: 9998;
          transition: width 0.3s, height 0.3s, margin 0.3s, opacity 0.3s, transform 0.15s ease-out;
          opacity: 0.5;
          mix-blend-mode: difference;
        }
        
        .custom-cursor-dot.hover { width: 4px; height: 4px; margin: -2px 0 0 -2px; }
        .custom-cursor-follower.hover {
          width: 48px; height: 48px; margin: -24px 0 0 -24px;
          background-color: rgba(255, 255, 255, 0.1);
          border-color: transparent;
        }
        .custom-cursor-follower.click { width: 24px; height: 24px; margin: -12px 0 0 -12px; }
      `}</style>
    </>
  );
}
