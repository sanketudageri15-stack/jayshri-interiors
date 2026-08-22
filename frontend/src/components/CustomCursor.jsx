import React, { useEffect, useState, useRef } from 'react';
import './CustomCursor.css';

export default function CustomCursor() {
  const followerRef = useRef(null);
  const stateTimeoutRef = useRef(null); 
  
  const coordRef = useRef({
    mouseX: 0,
    mouseY: 0,
    trailingX: 0,
    trailingY: 0,
    currentScale: 0.1,
    targetScale: 0.1,
    animationKey: null,
  });

  const [cursorState, setCursorState] = useState('default');

  useEffect(() => {
    if (cursorState === 'text-mode') {
      coordRef.current.targetScale = 0.8;    
    } else if (cursorState === 'project-mode') {
      coordRef.current.targetScale = 1.0;    
    } else {
      coordRef.current.targetScale = 0.1;    // Back to target dot size (8px)
    }

    if (cursorState !== 'default') {
      document.body.classList.add('hide-system-pointer');
    } else {
      document.body.classList.remove('hide-system-pointer');
    }
  }, [cursorState]);

  useEffect(() => {
    const handleMouseMove = (event) => {
      const { clientX, clientY } = event;
      coordRef.current.mouseX = clientX;
      coordRef.current.mouseY = clientY;

      const target = document.elementFromPoint(clientX, clientY);
      if (!target) return;

      if (target.closest('[data-cursor="view-project"]') || target.closest('.portfolio-card')) {
        if (stateTimeoutRef.current) clearTimeout(stateTimeoutRef.current);
        setCursorState('project-mode');
        return;
      }

      const isTextContainer = 
        target.closest('h1') || 
        target.closest('h2') || 
        target.closest('.display-lg') || 
        target.classList.contains('section-label');

      if (isTextContainer) {
        let isDirectlyOverLetters = false;

        if (document.caretRangeFromPoint) {
          const range = document.caretRangeFromPoint(clientX, clientY);
          if (range) {
            const rects = range.getClientRects();
            if (rects && rects.length > 0) {
              const characterBox = rects[0];
              const paddingX = 70; // Wide horizontal threshold to capture sentence transitions smoothly
              const paddingY = 30; 

              if (
                clientX >= characterBox.left - paddingX &&
                clientX <= characterBox.right + paddingX &&
                clientY >= characterBox.top - paddingY &&
                clientY <= characterBox.bottom + paddingY
              ) {
                isDirectlyOverLetters = true;
              }
            }
          }
        } else {
          isDirectlyOverLetters = true; 
        }

        if (isDirectlyOverLetters) {
          if (stateTimeoutRef.current) clearTimeout(stateTimeoutRef.current);
          setCursorState('text-mode');
        } else {
          // Debounce window cushions structural void spaces
          if (!stateTimeoutRef.current) {
            stateTimeoutRef.current = setTimeout(() => {
              setCursorState('default');
              stateTimeoutRef.current = null;
            }, 80); 
          }
        }
        return;
      }

      if (stateTimeoutRef.current) clearTimeout(stateTimeoutRef.current);
      setCursorState('default');
    };

    const handleMouseLeave = () => {
      if (followerRef.current) followerRef.current.style.opacity = '0';
    };
    const handleMouseEnter = () => {
      if (followerRef.current) followerRef.current.style.opacity = '1';
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Dynamic Interpolation Render Loop
    const fluidPhysicsLoop = () => {
      const { mouseX, mouseY, trailingX, trailingY, currentScale, targetScale } = coordRef.current;

      // Glide position tracking
      const nextX = trailingX + (mouseX - trailingX) * 0.10;
      const nextY = trailingY + (mouseY - trailingY) * 0.10;
      
      // Dynamic easing: Use a much gentler/slower multiplier (0.04) when shrinking down
      const isShrinking = targetScale < currentScale;
      const easeRate = isShrinking ? 0.04 : 0.08; 
      
      const nextScale = currentScale + (targetScale - currentScale) * easeRate;

      coordRef.current.trailingX = nextX;
      coordRef.current.trailingY = nextY;
      coordRef.current.currentScale = nextScale;

      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${nextX}px, ${nextY}px, 0) translate(-50%, -50%) scale(${nextScale})`;
      }

      coordRef.current.animationKey = requestAnimationFrame(fluidPhysicsLoop);
    };

    coordRef.current.animationKey = requestAnimationFrame(fluidPhysicsLoop);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (stateTimeoutRef.current) clearTimeout(stateTimeoutRef.current);
      cancelAnimationFrame(coordRef.current.animationKey);
      document.body.classList.remove('hide-system-pointer');
    };
  }, []);

  return (
    <div className={`luxury-trailing-dot ${cursorState}`} ref={followerRef}>
      {cursorState === 'project-mode' && <span className="project-badge-text">VIEW</span>}
    </div>
  );
}