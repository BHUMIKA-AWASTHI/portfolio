import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

gsap.registerPlugin(ScrollTrigger);

export default function SelectedWorksSection({ projects = [] }) {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const featuredProjects = projects.filter((p) => p.featured);
  const initialSet =
    featuredProjects.length > 0 ? featuredProjects.slice(0, 4) : projects.slice(0, 4);

  const visibleProjects = showAll ? projects : initialSet;
  const hasMoreProjects = projects.length > initialSet.length;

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

  // Animate newly revealed cards when toggling View All Works
  useEffect(() => {
    if (!showAll || !gridRef.current) return;
    const allCards = gridRef.current.querySelectorAll('.project-card');
    const extraCards = Array.from(allCards).slice(initialSet.length);
    if (extraCards.length > 0) {
      gsap.fromTo(
        extraCards,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
        }
      );
    }
  }, [showAll, initialSet.length]);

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

          <button
            type="button"
            onClick={() => {
              if (hasMoreProjects) {
                setShowAll((prev) => !prev);
              } else if (projects[0]) {
                setSelectedProject(projects[0]);
              }
            }}
            className="group shrink-0 inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] transition-colors hover:text-[#C7AE88] cursor-pointer"
            style={{ color: 'var(--color-ink-light)' }}
          >
            <span>{showAll ? 'SHOW FEATURED' : 'VIEW ALL WORKS'}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Responsive Project Cards Grid (scales automatically as JSON grows) */}
        <div
          ref={gridRef}
          className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7"
        >
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
