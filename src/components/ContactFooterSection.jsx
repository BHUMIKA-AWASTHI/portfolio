import { Instagram, Linkedin, Dribbble, Github } from 'lucide-react';
import SparkleIcon from './SparkleIcon';

function SocialPlatformIcon({ platform }) {
  const cls = 'h-3.5 w-3.5 shrink-0';
  const key = platform?.toLowerCase();
  if (key === 'instagram') return <Instagram className={cls} strokeWidth={1.6} />;
  if (key === 'linkedin') return <Linkedin className={cls} strokeWidth={1.6} />;
  if (key === 'dribbble') return <Dribbble className={cls} strokeWidth={1.6} />;
  if (key === 'github') return <Github className={cls} strokeWidth={1.6} />;
  if (key === 'behance') {
    return (
      <span className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center text-[10px] font-bold tracking-tighter">
        Bē
      </span>
    );
  }
  return null;
}

export default function ContactFooterSection({ contact }) {
  return (
    <footer
      id="contact"
      className="section-obsidian-surface py-14 sm:py-16 md:py-20"
      style={{ color: 'var(--color-ink-light)' }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10 md:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 items-start gap-10 md:gap-8">
          {/* Column 1: LET'S CREATE SOMETHING BEAUTIFUL + Gold Star */}
          <div className="md:col-span-4">
            <h2 className="text-[19px] sm:text-[21px] font-normal uppercase leading-[1.45] tracking-[0.12em]">
              {contact.headlineLines.map((line, idx) => (
                <span key={idx} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <div className="mt-5">
              <SparkleIcon className="h-3.5 w-3.5" color="var(--color-gold)" />
            </div>
          </div>

          {/* Column 2: LET'S CONNECT (with vertical hairline border on desktop) */}
          <div
            className="md:col-span-4 md:border-l md:pl-8"
            style={{ borderColor: 'rgba(181, 153, 114, 0.35)' }}
          >
            <h3
              className="text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.2em]"
              style={{ color: 'var(--color-ink-light-secondary)' }}
            >
              {contact.connectTitle}
            </h3>

            <ul className="mt-4 space-y-2.5 text-[12.5px] sm:text-[13px] tracking-[0.02em]">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="transition-colors hover:text-[#C7AE88]"
                  style={{ color: 'var(--color-ink-light)' }}
                >
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}
                  className="transition-colors hover:text-[#C7AE88]"
                  style={{ color: 'var(--color-ink-light)' }}
                >
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={
                    contact.website.startsWith('http')
                      ? contact.website
                      : `https://${contact.website}`
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[#C7AE88]"
                  style={{ color: 'var(--color-ink-light)' }}
                >
                  {contact.website}
                </a>
              </li>
              <li style={{ color: 'var(--color-ink-light-secondary)' }}>
                {contact.location}
              </li>
            </ul>
          </div>

          {/* Column 3: FOLLOW */}
          <div className="md:col-span-3">
            <h3
              className="text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.2em]"
              style={{ color: 'var(--color-ink-light-secondary)' }}
            >
              {contact.followTitle}
            </h3>

            <ul className="mt-4 space-y-2.5 text-[12px] sm:text-[12.5px]">
              {contact.socials.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 transition-colors hover:text-[#C7AE88]"
                    style={{ color: 'var(--color-ink-light-secondary)' }}
                  >
                    <span style={{ color: 'var(--color-ink-light)' }}>
                      <SocialPlatformIcon platform={social.platform} />
                    </span>
                    <span>{social.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Editorial Serif Monogram (A/M) */}
          <div className="md:col-span-1 flex md:justify-end items-center self-center pt-2 md:pt-0 select-none">
            <div
              className="font-editorial-serif relative inline-flex items-center text-[56px] sm:text-[64px] font-light leading-none tracking-[-0.06em]"
              style={{ color: 'var(--color-gold)', opacity: 0.72 }}
              aria-label={`${contact.monogramLeft}/${contact.monogramRight}`}
            >
              <span>{contact.monogramLeft}</span>
              <span className="-mx-1.5 text-[52px] sm:text-[60px] font-extralight">/</span>
              <span className="translate-y-1">{contact.monogramRight}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
