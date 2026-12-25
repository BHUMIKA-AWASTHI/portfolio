import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SparkleIcon from './SparkleIcon';

gsap.registerPlugin(ScrollTrigger);

export default function EducationSection({
  title = 'EDUCATION',
  items = [],
}) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.edu-header-anim',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.edu-card-anim',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="section-cream-surface py-16 sm:py-20 md:py-24"
      style={{ color: 'var(--color-ink-dark)' }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10 md:px-14">
        {/* Section Header */}
        <div className="edu-header-anim flex items-center gap-5 sm:gap-7">
          <h2
            className="shrink-0 text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em]"
            style={{ color: 'var(--color-ink-muted)' }}
          >
            {title}
          </h2>

          <div
            className="h-[1px] flex-1"
            style={{ backgroundColor: 'var(--color-border-light)' }}
          />

          <div
            className="shrink-0 flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.2em]"
            style={{ color: 'var(--color-ink-muted)' }}
          >
            <SparkleIcon className="w-3 h-3" color="var(--color-gold)" />
            <span>ACADEMIC</span>
          </div>
        </div>

        {/* Education Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="edu-card-anim relative border-t pt-6 sm:pt-7"
              style={{ borderColor: 'rgba(181, 153, 114, 0.4)' }}
            >
              <div className="flex items-baseline justify-between gap-4">
                <span
                  className="font-editorial-serif text-[32px] sm:text-[36px] font-light leading-none"
                  style={{ color: 'var(--color-gold)' }}
                >
                  0{idx + 1}
                </span>
                <span
                  className="text-[11px] font-medium uppercase tracking-[0.2em]"
                  style={{ color: 'var(--color-ink-muted)' }}
                >
                  {item.year}
                </span>
              </div>

              <h3 className="mt-4 font-editorial-serif text-2xl sm:text-[26px] font-normal leading-[1.2] tracking-[0.01em]">
                {item.degree}
              </h3>

              <p
                className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.16em]"
                style={{ color: 'var(--color-gold)' }}
              >
                {item.institution}
              </p>

              {item.field && (
                <p
                  className="mt-1 text-[11.5px] uppercase tracking-[0.14em]"
                  style={{ color: 'var(--color-ink-muted)' }}
                >
                  {item.field}
                </p>
              )}

              <p
                className="mt-3.5 text-[13.5px] leading-[1.68]"
                style={{ color: 'var(--color-ink-body)' }}
              >
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
