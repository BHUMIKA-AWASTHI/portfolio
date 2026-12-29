import { useRef } from 'react';
import { resolveAssetUrl } from '../utils/assetUrl';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';

function MockupArtwork({ project }) {
  const isLight = project.theme === 'light';
  const nav = project.mockupNav || ['WORK', 'ABOUT', 'CONTACT'];
  const variant = project.mockupVariant || 'editorial-fashion';

  const coverSrc = resolveAssetUrl(project.coverImage || project.image);

  if (coverSrc) {
    return (
      <div className="card-mockup-inner relative h-full w-full overflow-hidden">
        <img
          src={coverSrc}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(17, 17, 17, 0.55) 0%, rgba(17, 17, 17, 0.08) 38%, rgba(17, 17, 17, 0) 65%)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      className="card-mockup-inner relative flex h-full w-full flex-col justify-between p-4 select-none overflow-hidden"
      style={{
        backgroundColor: isLight ? '#EFE9E0' : '#141414',
        color: isLight ? '#171614' : '#EDE6DC',
      }}
    >
      {/* Subtle Top Mini Browser Nav */}
      <div
        className="flex items-center justify-between border-b pb-2 text-[7px] tracking-[0.2em] uppercase"
        style={{
          borderColor: isLight
            ? 'rgba(20, 20, 20, 0.1)'
            : 'rgba(242, 236, 228, 0.1)',
          color: isLight ? '#6B645C' : '#9C948A',
        }}
      >
        <span className="font-semibold" style={{ color: isLight ? '#141414' : '#EDE6DC' }}>
          {project.title.split(' ')[0]}
        </span>
        <div className="flex gap-2">
          {nav.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>

      {/* Variant-Specific Editorial Website Preview */}
      {variant === 'editorial-fashion' && (
        <div className="relative flex flex-1 flex-col items-center justify-center py-3 text-center">
          {/* Editorial Silhouette / Frame */}
          <div
            className="absolute inset-x-6 top-3 bottom-7 opacity-40"
            style={{
              background:
                'radial-gradient(circle at 55% 32%, rgba(181,153,114,0.35), rgba(20,20,20,0.9) 70%)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          />
          <div className="relative z-10 mt-4">
            <p className="font-editorial-serif text-2xl sm:text-[26px] tracking-[0.12em] font-light">
              {project.mockupHeadline || project.title}
            </p>
            <div
              className="mx-auto my-2.5 h-[1px] w-7"
              style={{ backgroundColor: project.accentColor || '#B59972' }}
            />
            <p className="text-[7px] tracking-[0.24em] uppercase opacity-65">
              {project.mockupSubhead}
            </p>
          </div>
          {/* Bottom Mini Lookbook Strip */}
          <div className="relative z-10 mt-auto grid w-full grid-cols-3 gap-1.5 pt-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-7 border"
                style={{
                  borderColor: 'rgba(255,255,255,0.09)',
                  background:
                    n === 2
                      ? 'linear-gradient(180deg, rgba(181,153,114,0.22), rgba(20,20,20,0.9))'
                      : 'rgba(255,255,255,0.03)',
                }}
              />
            ))}
          </div>
        </div>
      )}

      {variant === 'minimal-interior' && (
        <div className="flex flex-1 flex-col justify-between pt-3">
          <div>
            <p className="font-editorial-serif text-[21px] leading-[1.08] font-normal tracking-[-0.01em]">
              {project.mockupHeadline || project.title}
            </p>
            <div className="mt-2.5 flex items-center gap-2">
              <span
                className="inline-block rounded-full px-2.5 py-0.5 text-[6.5px] tracking-[0.14em] uppercase"
                style={{ backgroundColor: '#181716', color: '#F2ECE4' }}
              >
                Explore
              </span>
              <span className="text-[6.5px] tracking-[0.14em] uppercase opacity-55">
                {project.year}
              </span>
            </div>
          </div>

          {/* Architectural Chair / Room Minimal Composition */}
          <div
            className="relative mt-3 h-28 w-full overflow-hidden border"
            style={{
              borderColor: 'rgba(20,20,20,0.08)',
              background:
                'linear-gradient(160deg, #E3DAD0 0%, #D4C8B8 55%, #C6B7A4 100%)',
            }}
          >
            <svg viewBox="0 0 180 120" className="h-full w-full" aria-hidden="true">
              <line x1="0" y1="88" x2="180" y2="88" stroke="#B7A793" strokeWidth="0.8" />
              <line x1="125" y1="0" x2="125" y2="88" stroke="#C5B6A3" strokeWidth="0.8" />
              {/* Minimalist wooden lounge chair silhouette */}
              <path
                d="M52 54 Q90 63 128 52 L120 72 Q90 77 60 72 Z"
                fill="#A88968"
                opacity="0.9"
              />
              <path
                d="M68 72 L58 96 M112 72 L122 96 M74 73 L70 90 M106 73 L110 90"
                stroke="#7D6248"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      )}

      {variant === 'culinary-dark' && (
        <div className="flex flex-1 flex-col justify-between pt-2.5">
          <div>
            <p className="font-editorial-serif text-[19px] leading-[1.06] tracking-[0.04em] font-light uppercase">
              {project.mockupHeadline || project.title}
            </p>
            <p className="mt-1.5 text-[6.5px] tracking-[0.18em] uppercase opacity-60">
              {project.mockupSubhead}
            </p>
          </div>

          {/* Overhead Fine Dining Plate Composition */}
          <div className="relative my-auto flex items-center justify-center py-2">
            <div
              className="flex h-24 w-24 items-center justify-center rounded-full border"
              style={{
                borderColor: 'rgba(255,255,255,0.12)',
                background:
                  'radial-gradient(circle at 42% 38%, #262320 0%, #121110 72%)',
              }}
            >
              <div
                className="flex h-12 w-12 items-center justify-center rounded-full"
                style={{
                  background:
                    'radial-gradient(circle at 40% 35%, #DDD5C9 0%, #A99F91 100%)',
                }}
              >
                <div
                  className="h-5 w-5 rounded-full"
                  style={{
                    background: `radial-gradient(circle, ${project.accentColor || '#C48A5A'} 30%, #4E6B47 85%)`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {variant === 'architecture-mono' && (
        <div className="flex flex-1 flex-col justify-between pt-3">
          <div className="text-center">
            <p className="font-editorial-serif text-[15px] leading-[1.18] tracking-[0.08em] uppercase font-normal">
              {project.mockupHeadline || project.title}
            </p>
          </div>

          {/* Curved Brutalist Concrete Facade */}
          <div
            className="relative mt-2.5 h-28 w-full overflow-hidden border"
            style={{
              borderColor: 'rgba(255,255,255,0.1)',
              background: 'linear-gradient(180deg, #D8D1C7 0%, #8E877E 100%)',
            }}
          >
            <svg viewBox="0 0 180 120" className="h-full w-full" aria-hidden="true">
              <path
                d="M0 78 Q55 38 115 62 T180 38 L180 120 L0 120 Z"
                fill="#4D4842"
              />
              <path
                d="M0 92 Q62 56 125 76 T180 58 L180 120 L0 120 Z"
                fill="#262320"
              />
              <path
                d="M12 72 Q60 44 115 63"
                fill="none"
                stroke="#EAE3D8"
                strokeWidth="1.5"
                opacity="0.7"
              />
            </svg>
          </div>

          <div className="mt-2 flex items-center justify-between text-[6px] tracking-[0.18em] uppercase opacity-55">
            <span>{project.mockupSubhead}</span>
            <span>{project.year}</span>
          </div>
        </div>
      )}

      {/* Subtle Bottom Footer Line Inside Preview */}
      <div
        className="flex items-center justify-between border-t pt-1.5 text-[6px] tracking-[0.18em] uppercase opacity-45"
        style={{
          borderColor: isLight
            ? 'rgba(20, 20, 20, 0.1)'
            : 'rgba(242, 236, 228, 0.1)',
        }}
      >
        <span>{project.category}</span>
        <span>{project.year}</span>
      </div>
    </div>
  );
}

export default function ProjectCard({ project, onSelect }) {
  const cardRef = useRef(null);
  const frameRef = useRef(null);
  const badgeRef = useRef(null);

  const handleMouseEnter = () => {
    const inner = frameRef.current?.querySelector('.card-mockup-inner');
    gsap.to(cardRef.current, {
      y: -6,
      duration: 0.35,
      ease: 'power2.out',
    });
    gsap.to(frameRef.current, {
      borderColor: 'rgba(199, 174, 136, 0.65)',
      duration: 0.35,
      ease: 'power2.out',
    });
    if (inner) {
      gsap.to(inner, {
        scale: 1.035,
        duration: 0.5,
        ease: 'power2.out',
      });
    }
    if (badgeRef.current) {
      gsap.to(badgeRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  };

  const handleMouseLeave = () => {
    const inner = frameRef.current?.querySelector('.card-mockup-inner');
    gsap.to(cardRef.current, {
      y: 0,
      duration: 0.35,
      ease: 'power2.out',
    });
    gsap.to(frameRef.current, {
      borderColor: 'rgba(242, 236, 228, 0.16)',
      duration: 0.35,
      ease: 'power2.out',
    });
    if (inner) {
      gsap.to(inner, {
        scale: 1,
        duration: 0.45,
        ease: 'power2.out',
      });
    }
    if (badgeRef.current) {
      gsap.to(badgeRef.current, {
        opacity: 0,
        y: 6,
        duration: 0.25,
        ease: 'power2.out',
      });
    }
  };

  return (
    <article
      ref={cardRef}
      onClick={() => onSelect?.(project)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect?.(project);
        }
      }}
      className="project-card group cursor-pointer focus:outline-none"
    >
      {/* Card Showcase Frame */}
      <div
        ref={frameRef}
        className="relative aspect-[4/4.7] w-full overflow-hidden border transition-shadow duration-300"
        style={{
          borderColor: 'var(--color-border-dark)',
          backgroundColor: 'var(--color-obsidian-card)',
          boxShadow: 'var(--shadow-card)',
        }}
      >
        <MockupArtwork project={project} />

        {/* Subtle Hover View Pill */}
        <div
          ref={badgeRef}
          className="pointer-events-none absolute right-3 bottom-3 flex items-center gap-1 px-2.5 py-1 text-[9px] font-medium tracking-[0.18em] uppercase opacity-0 translate-y-1.5"
          style={{
            backgroundColor: 'rgba(17, 17, 17, 0.88)',
            color: 'var(--color-gold-soft)',
            border: '1px solid rgba(199, 174, 136, 0.35)',
          }}
        >
          <span>View Work</span>
          <ArrowUpRight className="h-3 w-3" />
        </div>
      </div>

      {/* Centered Card Caption matching reference */}
      <div className="mt-4 text-center">
        <h3
          className="text-[12.5px] sm:text-[13px] font-medium uppercase tracking-[0.2em]"
          style={{ color: 'var(--color-ink-light)' }}
        >
          {project.title}
        </h3>
        <p
          className="mt-1 text-[10px] uppercase leading-[1.5] tracking-[0.18em]"
          style={{ color: 'var(--color-ink-light-secondary)' }}
        >
          <span className="block">{project.category}</span>
          <span className="block">{project.discipline}</span>
        </p>
      </div>
    </article>
  );
}
