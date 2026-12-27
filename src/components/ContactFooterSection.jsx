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

function MonogramMark({ contact, sizeClass = 'text-[56px] sm:text-[64px]', slashSizeClass = 'text-[52px] sm:text-[60px]' }) {
  return (
    <div
      className={`font-editorial-serif relative inline-flex items-center ${sizeClass} font-light leading-none tracking-[-0.06em] select-none`}
      style={{ color: 'var(--color-gold)', opacity: 0.78 }}
      aria-label={`${contact.monogramLeft}/${contact.monogramRight}`}
    >
      <span>{contact.monogramLeft}</span>
      <span className={`-mx-1.5 ${slashSizeClass} font-extralight`}>/</span>
      <span className="translate-y-1">{contact.monogramRight}</span>
    </div>
  );
}

export default function ContactFooterSection({ contact }) {
  return (
    <footer
      id="contact"
      className="section-obsidian-surface py-12 sm:py-16 md:py-20"
      style={{ color: 'var(--color-ink-light)' }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10 md:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 items-start gap-7 md:gap-8">
          {/* Column 1: LET'S CREATE SOMETHING BEAUTIFUL + Mobile Monogram */}
          <div
            className="md:col-span-4 flex items-start justify-between gap-4 border-b pb-7 md:block md:border-b-0 md:pb-0"
            style={{ borderColor: 'rgba(181, 153, 114, 0.22)' }}
          >
            <div>
              <h2 className="text-[18px] sm:text-[21px] font-normal uppercase leading-[1.42] tracking-[0.12em]">
                {contact.headlineLines.map((line, idx) => (
                  <span key={idx} className="block">
                    {line}
                  </span>
                ))}
              </h2>
              <div className="mt-4 md:mt-5">
                <SparkleIcon className="h-3.5 w-3.5" color="var(--color-gold)" />
              </div>
            </div>

            <div className="md:hidden pt-0.5 shrink-0">
              <MonogramMark
                contact={contact}
                sizeClass="text-[46px]"
                slashSizeClass="text-[42px]"
              />
            </div>
          </div>

          {/* Column 2: LET'S CONNECT */}
          <div
            className="md:col-span-4 border-l pl-4 md:pl-8"
            style={{ borderColor: 'rgba(181, 153, 114, 0.35)' }}
          >
            <h3
              className="text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.2em]"
              style={{ color: 'var(--color-ink-light-secondary)' }}
            >
              {contact.connectTitle}
            </h3>

            <ul className="mt-3.5 md:mt-4 space-y-2.5 text-[12.5px] sm:text-[13px] tracking-[0.02em]">
              {contact.email && (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="transition-colors hover:text-[#C7AE88]"
                    style={{ color: 'var(--color-ink-light)' }}
                  >
                    {contact.email}
                  </a>
                </li>
              )}
              {contact.phone && (
                <li>
                  <a
                    href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}
                    className="transition-colors hover:text-[#C7AE88]"
                    style={{ color: 'var(--color-ink-light)' }}
                  >
                    {contact.phone}
                  </a>
                </li>
              )}
              {contact.website && (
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
              )}
              {contact.location && (
                <li style={{ color: 'var(--color-ink-light-secondary)' }}>
                  {contact.location}
                </li>
              )}
            </ul>
          </div>

          {/* Column 3: FOLLOW */}
          <div
            className="md:col-span-3 border-l pl-4 md:border-l-0 md:pl-0"
            style={{ borderColor: 'rgba(181, 153, 114, 0.35)' }}
          >
            <h3
              className="text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.2em]"
              style={{ color: 'var(--color-ink-light-secondary)' }}
            >
              {contact.followTitle}
            </h3>

            <ul className="mt-3.5 md:mt-4 space-y-2.5 text-[12px] sm:text-[12.5px]">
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

          {/* Column 4: Desktop Editorial Serif Monogram (B/A) */}
          <div className="hidden md:flex md:col-span-1 justify-end items-center self-center">
            <MonogramMark contact={contact} />
          </div>
        </div>
      </div>
    </footer>
  );
}
