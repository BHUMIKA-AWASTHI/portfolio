import { useEffect, useId, useRef } from 'react';
import gsap from 'gsap';
import SparkleIcon from './SparkleIcon';

export default function CircularBadge({
  text = 'DESIGNING DIGITAL EXPERIENCES',
  initial = 'B',
  textColor = 'var(--color-ink-body)',
  accentColor = 'var(--color-gold)',
  size = 'md',
  glow = false,
}) {
  const ringRef = useRef(null);
  const pathId = useId();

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

  const containerSize =
    size === 'sm'
      ? 'w-[84px] h-[84px] min-[400px]:w-[92px] min-[400px]:h-[92px] sm:w-28 sm:h-28'
      : 'w-28 h-28 md:w-32 md:h-32';

  const initialSize =
    size === 'sm'
      ? 'text-[31px] min-[400px]:text-[35px] sm:text-[39px]'
      : 'text-4xl md:text-[42px]';

  return (
    <div className={`relative flex items-center justify-center ${containerSize} select-none`}>
      {/* Rotating circular text */}
      <svg
        ref={ringRef}
        viewBox="0 0 140 140"
        className="w-full h-full overflow-visible"
        aria-label={text}
      >
        <defs>
          <path
            id={pathId}
            d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
          />
        </defs>
        <text
          fill={textColor}
          fontSize="8.1"
          fontWeight="500"
          letterSpacing="4.1px"
          className="uppercase font-editorial-sans"
        >
          <textPath href={`#${pathId}`} startOffset="2%">
            {text}
          </textPath>
        </text>
      </svg>

      {/* Center Serif Initial */}
      <span
        className={`absolute font-editorial-serif ${initialSize} font-medium tracking-tight leading-none`}
        style={{
          color: accentColor,
          textShadow: glow
            ? '0 2px 10px rgba(16, 10, 5, 0.8), 0 0 18px rgba(212, 174, 118, 0.35)'
            : undefined,
        }}
      >
        {initial}
      </span>

      {/* Accent Gold Sparkles */}
      <SparkleIcon
        className="absolute bottom-2 left-2.5 w-2.5 h-2.5"
        color={accentColor}
      />
      <SparkleIcon
        className="absolute top-3 right-3 w-2 h-2"
        color={accentColor}
      />
    </div>
  );
}
