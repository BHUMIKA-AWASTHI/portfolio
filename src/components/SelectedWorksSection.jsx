import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

gsap.registerPlugin(ScrollTrigger);

export default function SelectedWorksSection({ projects = [], onViewAllWorks }) {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const featuredProjects = projects.filter((p) => p.featured);
  const visibleProjects =
    featuredProjects.length > 0 ? featuredProjects.slice(0, 4) : projects.slice(0, 4);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.works-header-anim',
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
        '.project-card',
        { y: 42, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="selected-works"
      ref={sectionRef}
      className="section-obsidian-surface py-16 sm:py-20 md:py-24"
      style={{ color: 'var(--color-ink-light)' }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10 md:px-14">
        {/* Section Header with Stretched Hairline Rule */}
        <div className="works-header-anim flex items-center gap-5 sm:gap-7">
          <h2 className="shrink-0 text-[11px] sm:text-xs font-medium uppercase tracking-[0.22em]">
            SELECTED WORKS
          </h2>

          <div
            className="h-[1px] flex-1"
            style={{ backgroundColor: 'rgba(242, 236, 228, 0.2)' }}
          />

          <a
            href="/works"
            onClick={(e) => {
              e.preventDefault();
              onViewAllWorks?.();
            }}
            className="group shrink-0 inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] transition-colors hover:text-[#C7AE88] cursor-pointer"
            style={{ color: 'var(--color-ink-light)' }}
          >
            <span>VIEW ALL WORKS</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        {/* Responsive Project Cards Grid (1 card on mobile, all featured on sm+) */}
        <div
          ref={gridRef}
          className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7"
        >
          {visibleProjects.map((project, idx) => (
            <div key={project.id} className={idx > 0 ? 'hidden sm:block' : ''}>
              <ProjectCard
                project={project}
                onSelect={setSelectedProject}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Project Popup Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
