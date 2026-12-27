import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowLeft } from 'lucide-react';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import SparkleIcon from './SparkleIcon';

export default function WorksPage({ projects = [], onBack }) {
  const pageRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.works-page-topbar',
        { y: -12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.works-page-header',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, delay: 0.1, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.project-card',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          delay: 0.18,
          ease: 'power3.out',
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={pageRef}
      className="section-obsidian-surface min-h-screen overflow-x-hidden py-10 sm:py-14 md:py-16"
      style={{ color: 'var(--color-ink-light)' }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10 md:px-14">
        {/* Minimal Works-Only Top Navigation */}
        <div
          className="works-page-topbar flex items-center justify-between border-b pb-5"
          style={{ borderColor: 'rgba(242, 236, 228, 0.12)' }}
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBack?.();
            }}
            className="group inline-flex items-center gap-2.5 text-[10.5px] sm:text-xs font-medium uppercase tracking-[0.2em] transition-colors hover:text-[#DFC398]"
            style={{ color: 'var(--color-ink-light)' }}
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>BACK TO PORTFOLIO</span>
          </a>

          <div className="flex items-center gap-3 select-none">
            <SparkleIcon className="h-3 w-3" color="var(--color-gold)" />
            <span
              className="font-editorial-serif text-xl sm:text-2xl font-light tracking-[-0.06em] leading-none"
              style={{ color: 'var(--color-gold)' }}
            >
              B<span className="font-extralight">/</span>
              <span className="inline-block translate-y-0.5">A</span>
            </span>
          </div>
        </div>

        {/* Works Header */}
        <div className="works-page-header mt-10 sm:mt-14">
          <div className="flex items-center gap-3 sm:gap-7">
            <h1 className="shrink-0 font-editorial-serif text-[21px] min-[390px]:text-2xl sm:text-4xl md:text-5xl font-light uppercase tracking-[0.05em] sm:tracking-[0.06em]">
              SELECTED WORKS
            </h1>

            <div
              className="h-[1px] min-w-[16px] flex-1"
              style={{ backgroundColor: 'rgba(242, 236, 228, 0.2)' }}
            />

            <span
              className="shrink-0 text-[9.5px] sm:text-[11px] font-medium uppercase tracking-[0.15em] sm:tracking-[0.22em]"
              style={{ color: 'var(--color-gold-soft)' }}
            >
              {String(projects.length).padStart(2, '0')} PROJECTS
            </span>
          </div>
        </div>

        {/* Works Grid */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 pb-12">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Project Popup Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
