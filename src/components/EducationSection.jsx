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

  if (!items.length) return null;

  const [primaryItem, ...secondaryItems] = items;

  return (
    <section
      id="education"
      ref={sectionRef}
      className="section-cream-surface py-12 sm:py-14 md:py-16"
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

        {/* Compact Asymmetric Editorial Layout */}
        <div className="mt-7 sm:mt-9 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
          {/* Primary Degree Spotlight */}
          <div
            className={`edu-card-anim ${
              secondaryItems.length > 0 ? 'lg:col-span-5' : 'lg:col-span-12 max-w-2xl'
            }`}
          >
            <div className="flex items-center justify-between gap-4">
              <span
                className="text-[11px] font-medium uppercase tracking-[0.2em]"
                style={{ color: 'var(--color-gold)' }}
              >
                {primaryItem.year}
              </span>
              {primaryItem.field && (
                <span
                  className="border px-2.5 py-0.5 text-[10.5px] font-medium uppercase tracking-[0.14em]"
                  style={{
                    borderColor: 'rgba(181, 153, 114, 0.45)',
                    color: 'var(--color-ink-dark)',
                  }}
                >
                  {primaryItem.field}
                </span>
              )}
            </div>

            <h3 className="mt-2.5 font-editorial-serif text-[25px] sm:text-[29px] font-normal leading-[1.15] tracking-[0.01em]">
              {primaryItem.degree}
            </h3>

            <p
              className="mt-2 text-[11px] font-semibold uppercase tracking-[0.15em]"
              style={{ color: 'var(--color-gold)' }}
            >
              {primaryItem.institution}
            </p>

            {primaryItem.summary && (
              <>
                <div
                  className="my-4 h-[1px] w-10"
                  style={{ backgroundColor: 'var(--color-gold)' }}
                />
                <p
                  className="text-[13px] leading-[1.65]"
                  style={{ color: 'var(--color-ink-body)' }}
                >
                  {primaryItem.summary}
                </p>
              </>
            )}
          </div>

          {/* Secondary Schooling & Credentials Ledger */}
          {secondaryItems.length > 0 && (
            <div
              className="lg:col-span-7 border-t pt-6 lg:border-t-0 lg:pt-0 lg:border-l lg:pl-10 divide-y"
              style={{ borderColor: 'rgba(181, 153, 114, 0.32)' }}
            >
              {secondaryItems.map((item) => (
                <div
                  key={item.id}
                  className="edu-card-anim grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-5 py-3.5 first:pt-0 last:pb-0 items-baseline"
                  style={{ borderColor: 'var(--color-border-light)' }}
                >
                  <div className="sm:col-span-3 flex sm:block items-baseline justify-between gap-3">
                    <p
                      className="text-[10.5px] font-medium uppercase tracking-[0.18em]"
                      style={{ color: 'var(--color-gold)' }}
                    >
                      {item.year}
                    </p>
                    {item.field && (
                      <p
                        className="sm:mt-0.5 text-[11px] font-medium tracking-[0.08em]"
                        style={{ color: 'var(--color-ink-muted)' }}
                      >
                        {item.field}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-9">
                    <h3 className="font-editorial-serif text-[19px] sm:text-[21px] font-normal leading-[1.2] tracking-[0.01em]">
                      {item.degree}
                    </h3>
                    <p
                      className="mt-0.5 text-[12px] font-medium leading-[1.45]"
                      style={{ color: 'var(--color-ink-body)' }}
                    >
                      {item.institution}
                    </p>
                    {item.summary && (
                      <p
                        className="mt-1 text-[12px] leading-[1.5]"
                        style={{ color: 'var(--color-ink-muted)' }}
                      >
                        {item.summary}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
