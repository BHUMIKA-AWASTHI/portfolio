import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { X, ArrowUpRight } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assetUrl';

export default function ProjectModal({ project, onClose }) {
  const overlayRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: 'power2.out' }
      );
      gsap.fromTo(
        panelRef.current,
        { y: 24, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.35, ease: 'power3.out' }
      );
    });

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      ctx.revert();
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const bannerSrc = resolveAssetUrl(project.modalImage || project.coverImage || project.image);
  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl !== '#');

  return (
    <div
      ref={overlayRef}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto overflow-x-hidden border"
        style={{
          backgroundColor: 'var(--color-obsidian)',
          borderColor: 'var(--color-gold-dim)',
          color: 'var(--color-ink-light)',
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-20 flex h-8 w-8 items-center justify-center border transition-colors hover:border-[#C7AE88] cursor-pointer"
          style={{
            backgroundColor: 'rgba(17, 17, 17, 0.8)',
            borderColor: 'var(--color-border-dark)',
            color: 'var(--color-ink-light)',
          }}
        >
          <X className="h-4 w-4" />
        </button>

        {bannerSrc && (
          <div className="relative aspect-[16/9] w-full overflow-hidden border-b" style={{ borderColor: 'var(--color-border-dark)' }}>
            <img
              src={bannerSrc}
              alt={project.title}
              className="h-full w-full object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to top, rgba(17, 17, 17, 0.55) 0%, rgba(17, 17, 17, 0.1) 30%, rgba(17, 17, 17, 0) 60%)',
              }}
            />
          </div>
        )}

        <div className="p-7 sm:p-9">
          <p
            className="text-[11px] uppercase tracking-[0.22em]"
            style={{ color: 'var(--color-gold)' }}
          >
            {project.category} · {project.discipline}
          </p>

          <h3 className="mt-2 font-editorial-serif text-3xl sm:text-4xl font-light uppercase tracking-[0.08em]">
            {project.title}
          </h3>

          <div
            className="my-5 h-[1px] w-12"
            style={{ backgroundColor: 'var(--color-gold)' }}
          />

          <p
            className="text-sm leading-[1.75]"
            style={{ color: 'var(--color-ink-light-secondary)' }}
          >
            {project.description}
          </p>

          {project.tags?.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="border px-3 py-1 text-[10px] uppercase tracking-[0.18em]"
                  style={{
                    borderColor: 'var(--color-border-dark)',
                    color: 'var(--color-ink-light-secondary)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div
            className="mt-8 flex items-center justify-end border-t pt-5"
            style={{ borderColor: 'var(--color-border-dark)' }}
          >
            {hasLiveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors hover:bg-[#B59972] hover:text-[#111111]"
                style={{
                  borderColor: 'var(--color-gold)',
                  color: 'var(--color-gold-luminous)',
                }}
              >
                <span>View Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={(e) => e.preventDefault()}
                title="Live URL coming soon"
                className="inline-flex items-center gap-2 border px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors hover:bg-[#B59972] hover:text-[#111111] cursor-pointer"
                style={{
                  borderColor: 'var(--color-gold)',
                  color: 'var(--color-gold-luminous)',
                }}
              >
                <span>View Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
