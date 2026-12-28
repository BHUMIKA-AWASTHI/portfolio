import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe, Layers, LayoutGrid, Compass, Code2, Cpu, Plug, Database, Wrench, BookOpen } from 'lucide-react';
import SparkleIcon from './SparkleIcon';

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ICONS = {
  globe: Globe,
  layers: Layers,
  frame: LayoutGrid,
  compass: Compass,
  code: Code2,
  cpu: Cpu,
  plug: Plug,
  database: Database,
  wrench: Wrench,
  book: BookOpen,
};

export default function ServicesProcessSection({ profile }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.service-item-anim',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.process-item-anim',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services-process"
      ref={sectionRef}
      className="section-cream-surface py-16 sm:py-20 md:py-24"
      style={{ color: 'var(--color-ink-dark)' }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10 md:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-14 md:gap-10">
          {/* Left Column: SERVICES */}
          <div className="md:col-span-5">
            <h2
              className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em]"
              style={{ color: 'var(--color-ink-muted)' }}
            >
              {profile.servicesTitle}
            </h2>

            <div className="mt-8 space-y-5">
              {profile.services.map((service) => {
                const Icon = SERVICE_ICONS[service.icon] || Globe;
                return (
                  <div
                    key={service.id}
                    className="service-item-anim flex items-start gap-5"
                  >
                    <div
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border"
                      style={{
                        borderColor: 'rgba(181, 153, 114, 0.35)',
                        color: 'var(--color-gold)',
                      }}
                    >
                      <Icon className="h-4 w-4 stroke-[1.4]" />
                    </div>
                    <div>
                      <h3 className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.14em]">
                        {service.title}
                      </h3>
                      <p
                        className="mt-1 text-[13px] leading-[1.6]"
                        style={{ color: 'var(--color-ink-body)' }}
                      >
                        {service.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: MY PROCESS (clean simple layout with no image) */}
          <div className="md:col-span-7 md:pl-8 lg:pl-14">
            <h2
              className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em]"
              style={{ color: 'var(--color-ink-muted)' }}
            >
              {profile.processTitle}
            </h2>

            <div className="relative mt-8 space-y-7 pl-8">
              {/* Vertical Gold Timeline Rule */}
              <div
                className="absolute top-3 bottom-3 left-[6px] w-[1px]"
                style={{ backgroundColor: 'rgba(181, 153, 114, 0.42)' }}
              />

              {profile.process.map((item) => (
                <div
                  key={item.step}
                  className="process-item-anim relative flex items-start gap-5 sm:gap-7"
                >
                  {/* Gold 4-Point Sparkle Node on Timeline */}
                  <div
                    className="absolute -left-8 top-2.5 flex h-3.5 w-3.5 items-center justify-center"
                    style={{ backgroundColor: 'var(--color-cream-base)' }}
                  >
                    <SparkleIcon
                      className="h-3 w-3"
                      color="var(--color-gold)"
                    />
                  </div>

                  {/* Editorial Light Serif Numeral */}
                  <span
                    className="font-editorial-serif w-12 shrink-0 text-[34px] sm:text-[38px] font-light leading-none"
                    style={{ color: 'var(--color-gold)' }}
                  >
                    {item.step}
                  </span>

                  <div className="pt-0.5">
                    <h3 className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.14em]">
                      {item.title}
                    </h3>
                    <p
                      className="mt-1 text-[13px] leading-[1.6]"
                      style={{ color: 'var(--color-ink-body)' }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
