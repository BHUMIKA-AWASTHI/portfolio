import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';
import SparkleIcon from './SparkleIcon';
import CircularBadge from './CircularBadge';

const MOBILE_NAV_LINKS = [
  { label: 'Work Experience', href: '#work-experience' },
  { label: 'Education', href: '#education' },
  { label: 'Selected Works', href: '#selected-works' },
  { label: 'Skills & Process', href: '#services-process' },
  { label: 'Contact', href: '#contact' },
];

export default function HeroSection({ profile }) {
  const heroRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
      className="hero-silk-surface relative overflow-hidden md:pt-9"
      style={{ color: 'var(--color-ink-dark)' }}
    >
      {/* Mobile Magazine Layout (<= 767px) — full 100dvh */}
      <div className="md:hidden relative flex flex-col h-[100dvh] min-h-[600px] pt-4 min-[400px]:pt-5">
        {/* Mobile Top Metadata Bar + Dropdown Wrapper */}
        <div className="relative z-30 shrink-0">
          <div
            className="hero-topbar flex items-center justify-between px-5 sm:px-8 pb-2.5 border-b text-[10.5px] sm:text-xs font-medium tracking-[0.18em] uppercase"
            style={{
              borderColor: 'rgba(20, 20, 20, 0.09)',
              color: '#221E1A',
            }}
          >
            <span>{profile.topRole}</span>
            <div className="flex items-center gap-3.5">
              <div className="flex items-center gap-1.5">
                <SparkleIcon className="w-3 h-3" color="#9A805E" />
                <span className="tracking-[0.16em]">{profile.year}</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="inline-flex items-center justify-center p-1 -mr-1 transition-opacity hover:opacity-70 cursor-pointer"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4 stroke-[1.6]" />
                ) : (
                  <Menu className="w-4 h-4 stroke-[1.6]" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Menu */}
          {mobileMenuOpen && (
            <nav
              aria-label="Mobile sections"
              className="absolute inset-x-0 top-full border-b px-5 sm:px-8 py-4 shadow-lg"
              style={{
                backgroundColor: 'rgba(242, 236, 228, 0.97)',
                borderColor: 'rgba(181, 153, 114, 0.35)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <ul className="space-y-2.5">
                {MOBILE_NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-1 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors hover:text-[#B59972]"
                      style={{ color: 'var(--color-ink-dark)' }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        {/* Mobile Giant Display Title */}
        <div className="hero-headline relative z-10 shrink-0 px-4 sm:px-6 pt-2 sm:pt-3 select-none">
          <h1
            className="font-editorial-serif text-center font-normal uppercase leading-[0.82] tracking-[-0.025em]"
            style={{
              fontSize: 'clamp(2.85rem, 15.2vw, 5.4rem)',
              color: '#181512',
            }}
          >
            {profile.heroHeadline}
          </h1>
        </div>

        {/* Mobile Full-Bleed Overlapping Portrait + Dark Overlaid Editorial Footer */}
        <div className="relative z-20 flex-1 min-h-0 -mt-7 min-[400px]:-mt-8 sm:-mt-10 w-full overflow-hidden">
          <img
            src={profile.portraitSrc}
            alt={profile.portraitAlt}
            className="hero-portrait block w-full h-full object-cover object-[30%_0%]"
          />

          {/* Warm Bronze-Espresso to Obsidian Bottom Scrim */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, #12100E 0%, rgba(22, 17, 13, 0.96) 16%, rgba(38, 28, 19, 0.82) 31%, rgba(72, 54, 38, 0.34) 46%, rgba(120, 96, 72, 0.1) 58%, rgba(120, 96, 72, 0) 70%)',
            }}
          />

          {/* Overlaid Copy (Bottom Left) + Circular Monogram Stamp (Bottom Right) */}
          <div className="absolute inset-x-0 bottom-0 z-20 px-5 sm:px-8 pb-7 sm:pb-9 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <p
                className="hero-left-stagger text-[12px] min-[400px]:text-[13px] sm:text-sm font-normal uppercase tracking-[0.16em]"
                style={{ color: 'rgba(248, 243, 235, 0.9)' }}
              >
                {profile.eyebrow}
              </p>

              <h2
                className="hero-left-stagger mt-0.5 font-editorial-sans text-[17px] min-[400px]:text-[19px] sm:text-[22px] font-normal uppercase leading-[1.18] tracking-[0.06em]"
                style={{ color: '#FAF6F0' }}
              >
                {profile.roleLines.join(' ')}
              </h2>

              <p
                className="hero-left-stagger mt-2.5 max-w-[240px] min-[400px]:max-w-[265px] sm:max-w-[340px] text-[12px] min-[400px]:text-[12.5px] sm:text-[13.5px] leading-[1.48] font-normal"
                style={{ color: 'rgba(245, 239, 230, 0.88)' }}
              >
                {profile.bio}
              </p>

              <p
                className="hero-left-stagger mt-3.5 font-editorial-serif text-[21px] min-[375px]:text-[24px] min-[410px]:text-[27px] sm:text-[32px] font-normal uppercase leading-none tracking-[0.02em] whitespace-nowrap"
                style={{ color: '#D4BC96' }}
              >
                {profile.firstName} {profile.lastName}
              </p>
            </div>

            <div className="hero-stamp shrink-0 pb-0.5">
              <CircularBadge
                text={profile.stampText}
                initial={profile.stampInitial}
                textColor="rgba(245, 239, 230, 0.88)"
                accentColor="#D4BC96"
                size="sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Layout (>= 768px) */}
      <div className="hidden md:block mx-auto max-w-[1240px] px-6 sm:px-10 md:px-14">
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
