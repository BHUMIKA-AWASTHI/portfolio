import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SparkleIcon from './SparkleIcon';

gsap.registerPlugin(ScrollTrigger);

export default function WorkExperienceSection({
  title = 'WORK EXPERIENCE',
  items = [],
}) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exp-header-anim',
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
        '.exp-row-anim',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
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
      id="work-experience"
      ref={sectionRef}
      className="section-obsidian-surface py-16 sm:py-20 md:py-24 border-b"
      style={{
        color: 'var(--color-ink-light)',
        borderColor: 'rgba(242, 236, 228, 0.08)',
      }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10 md:px-14">
        {/* Section Header */}
        <div className="exp-header-anim flex items-center gap-5 sm:gap-7">
          <h2 className="shrink-0 text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em]">
            {title}
          </h2>

          <div
            className="h-[1px] flex-1"
            style={{ backgroundColor: 'rgba(242, 236, 228, 0.2)' }}
          />

          <div className="shrink-0 flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--color-gold-soft)' }}>
            <SparkleIcon className="w-3 h-3" color="var(--color-gold)" />
            <span>TIMELINE</span>
          </div>
        </div>

        {/* Experience Rows */}
        <div className="mt-10 sm:mt-12 divide-y" style={{ borderColor: 'var(--color-border-dark)' }}>
          {items.map((item) => (
            <div
              key={item.id}
              className="exp-row-anim grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 sm:py-8 first:pt-2 last:pb-2"
              style={{ borderColor: 'rgba(242, 236, 228, 0.12)' }}
            >
              {/* Period & Type */}
              <div className="md:col-span-3">
                <p
                  className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.2em]"
                  style={{ color: 'var(--color-gold)' }}
                >
                  {item.period}
                </p>
                {item.type && (
                  <p
                    className="mt-1.5 text-[10px] uppercase tracking-[0.2em]"
                    style={{ color: 'var(--color-ink-light-muted)' }}
                  >
                    {item.type}
                  </p>
                )}
              </div>

              {/* Role & Company */}
              <div className="md:col-span-4">
                <h3
                  className="font-editorial-serif text-2xl sm:text-[26px] font-light leading-[1.15] tracking-[0.02em]"
                  style={{ color: 'var(--color-ink-light)' }}
                >
                  {item.role}
                </h3>
                <p
                  className="mt-1.5 text-[11px] uppercase tracking-[0.18em]"
                  style={{ color: 'var(--color-ink-light-secondary)' }}
                >
                  {item.company}
                </p>
              </div>

              {/* Summary */}
              <div className="md:col-span-5 flex items-center">
                <p
                  className="text-[13.5px] leading-[1.7]"
                  style={{ color: 'var(--color-ink-light-secondary)' }}
                >
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
