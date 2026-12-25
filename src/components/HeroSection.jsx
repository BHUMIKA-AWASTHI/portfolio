import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SparkleIcon from './SparkleIcon';
import CircularBadge from './CircularBadge';

export default function HeroSection({ profile }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-topbar',
        { y: -16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 }
      )
        .fromTo(
          '.hero-headline',
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          '-=0.4'
        )
        .fromTo(
          '.hero-portrait',
          { y: 32, opacity: 0, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, duration: 1.05 },
          '-=0.65'
        )
        .fromTo(
          '.hero-left-stagger',
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.1 },
          '-=0.7'
        )
        .fromTo(
          '.hero-stamp',
          { scale: 0.86, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.8 },
          '-=0.6'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <header
      ref={heroRef}
      className="hero-silk-surface relative overflow-hidden pt-7 md:pt-9"
      style={{ color: 'var(--color-ink-dark)' }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10 md:px-14">
        {/* Top Metadata Bar */}
        <div className="hero-topbar flex items-center justify-between text-[11px] sm:text-xs font-medium tracking-[0.2em] uppercase">
          <span>{profile.topRole}</span>
          <div className="flex items-center gap-2.5">
            <SparkleIcon className="w-3.5 h-3.5" color="var(--color-gold)" />
            <span className="tracking-[0.18em]">{profile.year}</span>
          </div>
        </div>

        {/* Giant Display Title */}
        <div className="hero-headline relative z-10 mt-5 sm:mt-6 md:mt-7 select-none">
          <h1
            className="font-display-hero text-center font-normal uppercase leading-[0.86] tracking-[-0.02em]"
            style={{
              fontSize: 'clamp(3.6rem, 13.8vw, 11.4rem)',
              color: 'var(--color-ink-dark)',
            }}
          >
            {profile.heroHeadline}
          </h1>
        </div>

        {/* Hero Asymmetric Lower Grid (Left Copy + Overlapping Center-Right Portrait + Right Stamp) */}
        <div className="relative z-20 grid grid-cols-1 md:grid-cols-12 items-end gap-8 md:gap-4 -mt-3 sm:-mt-8 md:-mt-16 lg:-mt-20">
          {/* Left Column: Role, Gold Rule, Bio, Signature Name */}
          <div className="md:col-span-5 pb-10 sm:pb-14 md:pb-16 pt-6 md:pt-20 order-2 md:order-1">
            <p
              className="hero-left-stagger text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em]"
              style={{ color: 'var(--color-ink-muted)' }}
            >
              {profile.eyebrow}
            </p>

            <h2 className="hero-left-stagger mt-2 font-editorial-sans text-3xl sm:text-[34px] md:text-[38px] font-normal uppercase leading-[1.1] tracking-[0.06em]">
              {profile.roleLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h2>

            {/* Thin Gold Accent Rule */}
            <div
              className="hero-left-stagger my-5 h-[1.5px] w-11"
              style={{ backgroundColor: 'var(--color-gold)' }}
            />

            <p
              className="hero-left-stagger max-w-[300px] text-[13.5px] sm:text-[14px] leading-[1.65] font-normal"
              style={{ color: 'var(--color-ink-body)' }}
            >
              {profile.bio}
            </p>

            {/* Editorial Serif Signature Name */}
            <div
              className="hero-left-stagger mt-9 sm:mt-11 font-editorial-serif text-[32px] sm:text-[38px] font-light uppercase leading-[1.02] tracking-[0.04em]"
              style={{ color: 'var(--color-gold)' }}
            >
              <span className="block">{profile.firstName}</span>
              <span className="block">{profile.lastName}</span>
            </div>
          </div>

          {/* Center-Right Portrait Cutout resting flush on the dark section below */}
          <div className="md:col-span-5 relative flex justify-center md:justify-start items-end order-1 md:order-2 self-end">
            <div className="hero-portrait relative w-[290px] sm:w-[340px] md:w-[390px] lg:w-[430px] max-w-full">
              <img
                src={profile.portraitSrc}
                alt={profile.portraitAlt}
                className="block w-full h-auto object-contain object-bottom drop-shadow-[0_18px_36px_rgba(20,20,20,0.12)]"
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to left, transparent 0%, black 3.5%)',
                  maskImage:
                    'linear-gradient(to left, transparent 0%, black 3.5%)',
                }}
              />
            </div>
          </div>

          {/* Far Right Floating Circular Monogram Stamp */}
          <div className="hidden md:flex md:col-span-2 justify-end items-center pb-24 lg:pb-32 order-3">
            <div className="hero-stamp">
              <CircularBadge
                text={profile.stampText}
                initial={profile.stampInitial}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
