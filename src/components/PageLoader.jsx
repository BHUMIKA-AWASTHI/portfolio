import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SparkleIcon from './SparkleIcon';

export default function PageLoader({
  name = 'Bhumika Awasthi',
  subtitle = 'CREATIVE WEB & UI DEVELOPER',
  onRevealStart,
  onComplete,
}) {
  const loaderRef = useRef(null);
  const contentRef = useRef(null);
  const signatureRef = useRef(null);
  const eyebrowRef = useRef(null);
  const barFillRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let cancelled = false;
    let swipeStarted = false;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const triggerSwipeUp = () => {
      if (cancelled || swipeStarted || !loaderRef.current) return;
      swipeStarted = true;

      if (prefersReducedMotion) {
        onRevealStart?.();
        gsap.to(loaderRef.current, {
          opacity: 0,
          duration: 0.35,
          ease: 'power2.out',
          onComplete: () => {
            document.body.style.overflow = prevOverflow;
            onComplete?.();
          },
        });
        return;
      }

      const exitTl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = prevOverflow;
          onComplete?.();
        },
      });

      exitTl
        .to(barFillRef.current, {
          scaleX: 1,
          duration: 0.28,
          ease: 'power2.out',
        })
        .to(
          contentRef.current,
          {
            y: -26,
            opacity: 0,
            duration: 0.34,
            ease: 'power2.in',
          },
          '-=0.05'
        )
        .add(() => {
          onRevealStart?.();
        }, '-=0.08')
        .to(loaderRef.current, {
          yPercent: -100,
          duration: 0.85,
          ease: 'power4.inOut',
        });
    };

    const ctx = gsap.context(() => {
      const introTl = gsap.timeline();

      if (prefersReducedMotion) {
        gsap.set(
          [eyebrowRef.current, signatureRef.current, footerRef.current],
          { opacity: 1 }
        );
        gsap.set(signatureRef.current, { clipPath: 'inset(0 0% 0 0)' });
        gsap.set(barFillRef.current, { scaleX: 1 });
      } else {
        introTl
          .fromTo(
            eyebrowRef.current,
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }
          )
          .fromTo(
            signatureRef.current,
            { clipPath: 'inset(0 100% 0 0)', opacity: 0.25 },
            {
              clipPath: 'inset(0 0% 0 0)',
              opacity: 1,
              duration: 1.05,
              ease: 'power2.out',
            },
            '-=0.25'
          )
          .fromTo(
            barFillRef.current,
            { scaleX: 0 },
            { scaleX: 0.72, duration: 1.05, ease: 'power2.out' },
            '<'
          )
          .fromTo(
            footerRef.current,
            { y: 8, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' },
            '-=0.55'
          );
      }
    }, loaderRef);

    // Wait for both minimum signature animation (+ brief hold) and complete page/font load
    const minDelay = new Promise((res) =>
      setTimeout(res, prefersReducedMotion ? 350 : 1650)
    );
    const fontsReady = document.fonts?.ready
      ? document.fonts.ready.catch(() => {})
      : Promise.resolve();
    const windowLoaded =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((res) => {
            window.addEventListener('load', res, { once: true });
          });

    const safetyTimeout = setTimeout(triggerSwipeUp, 4500);

    Promise.all([minDelay, fontsReady, windowLoaded]).then(() => {
      clearTimeout(safetyTimeout);
      triggerSwipeUp();
    });

    return () => {
      cancelled = true;
      clearTimeout(safetyTimeout);
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, [onRevealStart, onComplete]);

  return (
    <div
      ref={loaderRef}
      aria-label="Loading portfolio"
      role="status"
      className="section-obsidian-surface fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-6 select-none border-b"
      style={{
        borderColor: 'rgba(181, 153, 114, 0.42)',
        backgroundImage:
          'radial-gradient(ellipse 72% 48% at 50% 48%, rgba(181, 153, 114, 0.09) 0%, transparent 72%)',
      }}
    >
      {/* Subtle top-bottom editorial corner hairlines */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-6 border"
        style={{ borderColor: 'rgba(181, 153, 114, 0.14)' }}
      />

      <div
        ref={contentRef}
        className="relative z-10 flex flex-col items-center text-center"
      >
        {/* Top Monogram & Sparkle Eyebrow */}
        <div
          ref={eyebrowRef}
          className="flex items-center gap-3 text-[10px] sm:text-[11px] uppercase tracking-[0.28em]"
          style={{ color: 'var(--color-ink-light-secondary)' }}
        >
          <SparkleIcon className="h-2.5 w-2.5" color="var(--color-gold)" />
          <span>PORTFOLIO</span>
          <SparkleIcon className="h-2.5 w-2.5" color="var(--color-gold)" />
        </div>

        {/* Cursive Signature Name */}
        <div className="mt-4 sm:mt-5">
          <p
            ref={signatureRef}
            className="font-signature-cursive px-4 py-2 text-[46px] min-[400px]:text-[54px] sm:text-[74px] md:text-[86px] font-normal leading-[1.22] tracking-[0.01em]"
            style={{
              color: 'var(--color-gold-luminous)',
              textShadow:
                '0 2px 14px rgba(16, 10, 5, 0.85), 0 0 28px rgba(212, 174, 118, 0.32)',
            }}
          >
            {name}
          </p>
        </div>

        {/* Thin Gold Progress Hairline */}
        <div
          className="mt-3 sm:mt-4 h-[1px] w-44 sm:w-56 overflow-hidden"
          style={{ backgroundColor: 'rgba(242, 236, 228, 0.14)' }}
        >
          <div
            ref={barFillRef}
            className="h-full w-full origin-left"
            style={{ backgroundColor: 'var(--color-gold-luminous)' }}
          />
        </div>

        {/* Subtle Role Label */}
        <p
          ref={footerRef}
          className="mt-4 text-[9.5px] sm:text-[10.5px] font-medium uppercase tracking-[0.26em]"
          style={{ color: 'var(--color-ink-light-muted)' }}
        >
          {subtitle}
        </p>
      </div>
    </div>
  );
}
