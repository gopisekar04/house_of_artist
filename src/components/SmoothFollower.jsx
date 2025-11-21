import { useState, useEffect, useRef } from 'react';

export const SmoothFollower = () => {
  const mousePosition = useRef({ x: 0, y: 0 });
  const dotPosition = useRef({ x: 0, y: 0 });
  const borderDotPosition = useRef({ x: 0, y: 0 });
  const [renderPos, setRenderPos] = useState({
    dot: { x: 0, y: 0 },
    border: { x: 0, y: 0 },
  });

  // hoverType: 'none' | 'open' | 'drag' | 'nav'
  const [hoverType, setHoverType] = useState('none');

  const DOT_SMOOTHNESS = 0.2;
  const BORDER_DOT_SMOOTHNESS = 0.1;

  useEffect(() => {
    const handleMouseMove = (e) => {
      mousePosition.current = { x: e.clientX, y: e.clientY };
    };

    const isClosest = (el, selector) => !!(el && el.closest && el.closest(selector));

    const handlePointerOver = (e) => {
      const t = e.target;
      // hamburger -> OPEN
      if (isClosest(t, '.animated-hamburger')) {
        setHoverType('open');
        return;
      }
      // any Swiper slide (use Swiper's class names: "swiper-slide" / "swiper-slide-active")
      if (isClosest(t, '.swiper-slide') || isClosest(t, '.swiper-slide-active')) {
        setHoverType('drag');
        return;
      }
      // nav controls -> NAV
      if (isClosest(t, '.nav-control')) {
        setHoverType('nav');
        return;
      }
    };

    const handlePointerOut = (e) => {
      const t = e.target;
      const related = e.relatedTarget;

      // leaving hamburger
      if (isClosest(t, '.animated-hamburger')) {
        if (!isClosest(related, '.animated-hamburger')) setHoverType('none');
        return;
      }

      // leaving any swiper slide
      if (isClosest(t, '.swiper-slide') || isClosest(t, '.swiper-slide-active')) {
        if (!(isClosest(related, '.swiper-slide') || isClosest(related, '.swiper-slide-active'))) {
          setHoverType('none');
        }
        return;
      }

      // leaving nav-control
      if (isClosest(t, '.nav-control')) {
        if (!isClosest(related, '.nav-control')) setHoverType('none');
        return;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('pointerover', handlePointerOver, true);
    window.addEventListener('pointerout', handlePointerOut, true);

    const animate = () => {
      const lerp = (start, end, factor) => start + (end - start) * factor;

      dotPosition.current.x = lerp(dotPosition.current.x, mousePosition.current.x, DOT_SMOOTHNESS);
      dotPosition.current.y = lerp(dotPosition.current.y, mousePosition.current.y, DOT_SMOOTHNESS);

      borderDotPosition.current.x = lerp(borderDotPosition.current.x, mousePosition.current.x, BORDER_DOT_SMOOTHNESS);
      borderDotPosition.current.y = lerp(borderDotPosition.current.y, mousePosition.current.y, BORDER_DOT_SMOOTHNESS);

      setRenderPos({
        dot: { x: dotPosition.current.x, y: dotPosition.current.y },
        border: { x: borderDotPosition.current.x, y: borderDotPosition.current.y },
      });

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('pointerover', handlePointerOver, true);
      window.removeEventListener('pointerout', handlePointerOut, true);
      cancelAnimationFrame(animationId);
    };
  }, []);

  if (typeof window === 'undefined') return null;

  // base sizes
  const DOT_BASE = 8;
  const BORDER_BASE = 50;

  // defaults
  let dotSize = DOT_BASE;
  let borderSize = BORDER_BASE;
  let bgColor = 'transparent';
  let borderStyle = '2px solid black';
  let label = '';

  if (hoverType === 'open') {
    dotSize = DOT_BASE * 3;
    borderSize = BORDER_BASE * 3;
    bgColor = '#0d0628'; // navy
    borderStyle = 'none';
    label = 'OPEN';
  } else if (hoverType === 'drag') {
    dotSize = DOT_BASE * 3;
    borderSize = BORDER_BASE * 3;
    bgColor = '#0d0628';
    borderStyle = 'none';
    label = 'DRAG';
  } else if (hoverType === 'nav') {
    dotSize = 0;
    borderSize = BORDER_BASE * 1.5;
    borderStyle = '2px solid white';
    label = '';
  }

  const isHovering = hoverType !== 'none';

  return (
    <div className="pointer-events-none fixed inset-0 z-50">
      {/* inner dot (hidden for nav) */}
      <div
        className="absolute rounded-full"
        style={{
          width: `${dotSize}px`,
          height: `${dotSize}px`,
          background: '#000',
          opacity: dotSize === 0 ? 0 : 1,
          transform: 'translate(-50%, -50%)',
          left: `${renderPos.dot.x}px`,
          top: `${renderPos.dot.y}px`,
          transition: 'width 140ms ease, height 140ms ease, opacity 120ms ease, background-color 120ms',
        }}
      />

      {/* outer circle */}
      <div
        className="absolute rounded-full flex items-center justify-center"
        style={{
          width: `${borderSize}px`,
          height: `${borderSize}px`,
          transform: 'translate(-50%, -50%)',
          left: `${renderPos.border.x}px`,
          top: `${renderPos.border.y}px`,
          transition: 'width 160ms ease, height 160ms ease, background-color 160ms, border 160ms ease, transform 160ms',
          backgroundColor: isHovering ? bgColor : 'transparent',
          border: isHovering ? borderStyle : '2px solid black',
          color: isHovering ? (hoverType === 'nav' ? '#000' : '#fff') : '#000',
          fontWeight: 700,
          fontSize: isHovering && label ? Math.max(12, borderSize * 0.22) : 0,
          lineHeight: 1,
          overflow: 'hidden',
        }}
      >
        <span
          style={{
            opacity: isHovering && label ? 1 : 0,
            transition: 'opacity 120ms ease',
            pointerEvents: 'none',
            userSelect: 'none',
            display: 'inline-block',
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
}
