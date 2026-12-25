import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SparkleIcon from './SparkleIcon';

export default function CircularBadge({
  text = 'DESIGNING DIGITAL EXPERIENCES',
  initial = 'B',
}) {
  const ringRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(ringRef.current, {
        rotation: 360,
        duration: 28,
        ease: 'none',
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="relative flex items-center justify-center w-28 h-28 md:w-32 md:h-32 select-none">
      {/* Rotating circular text */}
      <svg
        ref={ringRef}
        viewBox="0 0 140 140"
        className="w-full h-full overflow-visible"
        aria-label={text}
      >
        <defs>
          <path
            id="heroStampCircle"
            d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
          />
        </defs>
        <text
          fill="var(--color-ink-body)"
          fontSize="8.2"
          fontWeight="500"
          letterSpacing="3.4px"
          className="uppercase font-editorial-sans"
        >
          <textPath href="#heroStampCircle" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>

      {/* Center Serif Initial */}
      <span
        className="absolute font-editorial-serif text-4xl md:text-[42px] font-light tracking-tight"
        style={{ color: 'var(--color-gold)' }}
      >
        {initial}
      </span>

      {/* Accent Gold Sparkles */}
      <SparkleIcon
        className="absolute -bottom-1 left-4 w-3 h-3"
        color="var(--color-gold)"
      />
      <SparkleIcon
        className="absolute top-3 right-3 w-2.5 h-2.5"
        color="var(--color-gold)"
      />
    </div>
  );
}
