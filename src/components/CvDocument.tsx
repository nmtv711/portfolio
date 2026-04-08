import Link from 'next/link';
import { ScrambleHeading } from '@/components/ScrambleHeading';
import type { CvJob } from '@/data/cv';
import { cvProfile } from '@/data/cv';

const companyLinkClass =
  'glitch-hover font-mono text-xs text-muted underline decoration-dashed underline-offset-[3px] decoration-[color:var(--text-dim)] transition-colors hover:text-green hover:decoration-green hover:decoration-solid';

const contactLinkClass =
  'glitch-hover font-mono text-xs text-muted underline decoration-dashed underline-offset-[3px] decoration-[color:var(--text-dim)] transition-colors hover:text-green hover:decoration-green hover:decoration-solid';

const sectionHeadingClass =
  'mb-6 border-b border-dashed border-border pb-2 font-mono text-xs font-medium uppercase tracking-[0.1em] text-green [text-shadow:var(--glow-text)]';

const skillTagClass =
  'glitch-hover rounded border border-border px-2.5 py-1 font-mono text-[0.72rem] text-muted transition-colors hover:border-green hover:text-green';

/**
 * Single role block with highlights and optional technology list.
 * @param props - Render input.
 * @param props.job - Normalized job entry from `cvProfile.experience`.
 * @returns Experience article fragment.
 */
function CvJobBlock(props: { job: CvJob }) {
  return (
    <article className="group/job mb-8 border-b border-border pb-8 last:mb-0 last:border-b-0 last:pb-0">
      <div className="mb-2 flex flex-col justify-between gap-1 sm:flex-row sm:items-start sm:gap-4">
        <div>
          <div>
            <h3 className="text-bright font-sans text-[1.05rem] font-bold transition-colors group-hover/job:text-green">
              {props.job.company}
              <span className="ml-1 text-[0.9rem] font-normal text-muted">
                — {props.job.location}
              </span>
            </h3>
            <span className="font-mono text-[0.8rem] text-muted italic">
              {props.job.role}
            </span>
          </div>
          {props.job.links && props.job.links.length > 0 ? (
            <div className="mt-1 flex flex-wrap items-center gap-2">
              {props.job.links.map((l, i) => (
                <span className="flex items-center gap-2" key={l.href}>
                  {i > 0 ? (
                    <span className="text-xs text-dim" aria-hidden>
                      ·
                    </span>
                  ) : null}
                  <a
                    className={companyLinkClass}
                    href={l.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {l.label}
                  </a>
                </span>
              ))}
            </div>
          ) : null}
        </div>
        <span className="mt-0.5 shrink-0 font-mono text-[0.72rem] whitespace-nowrap text-dim max-sm:text-[0.7rem] sm:mt-0">
          {props.job.period}
        </span>
      </div>
      {props.job.summary ? (
        <p className="my-2 text-sm leading-relaxed text-muted">
          {props.job.summary}
        </p>
      ) : null}
      <div className="mt-3">
        <span className="font-mono text-[0.72rem] tracking-wider text-dim uppercase">
          Highlights
        </span>
        <ul className="mt-1.5 list-none space-y-1 p-0">
          {props.job.highlights.map((line) => (
            <li
              className="relative pl-5 text-sm leading-relaxed text-muted before:absolute before:left-0 before:font-mono before:text-green before:content-['›']"
              key={`${props.job.period}::${line}`}
            >
              {line}
            </li>
          ))}
        </ul>
      </div>
      {props.job.technologies && props.job.technologies.length > 0 ? (
        <p className="mt-3 font-mono text-xs leading-relaxed text-dim">
          <span className="text-muted">Technologies: </span>
          {props.job.technologies.join(', ')}
        </p>
      ) : null}
    </article>
  );
}

/**
 * Renders structured résumé sections (experience, education, skills, contact).
 * @returns Main CV layout matching the portfolio terminal aesthetic.
 */
export function CvDocument() {
  return (
    <>
      <ScrambleHeading className="page-title" text="CV" />
      <p className="page-subtitle">
        {cvProfile.fullName} — {cvProfile.headline}. {cvProfile.summary}
      </p>
      <div className="mt-4 grid grid-cols-1 gap-0 md:grid-cols-[1fr_280px] md:gap-12">
        <div>
          <section className="mb-10">
            <h2 className={sectionHeadingClass}>Experience</h2>
            {cvProfile.experience.map((job) => (
              <CvJobBlock job={job} key={`${job.company}-${job.period}`} />
            ))}
          </section>
          <section className="mb-10">
            <h2 className={sectionHeadingClass}>Education</h2>
            {cvProfile.education.map((edu) => (
              <article
                className="mb-8 border-b border-border pb-8 last:mb-0 last:border-b-0 last:pb-0"
                key={`${edu.school}-${edu.period}`}
              >
                <div className="mb-2 flex flex-col justify-between gap-1 sm:flex-row sm:items-start sm:gap-4">
                  <div>
                    <h3 className="text-bright font-sans text-[1.05rem] font-bold">
                      {edu.school}
                      <span className="ml-1 text-[0.9rem] font-normal text-muted">
                        — {edu.location}
                      </span>
                    </h3>
                    <span className="font-mono text-[0.8rem] text-muted italic">
                      {edu.degree}
                    </span>
                  </div>
                  <span className="mt-0.5 shrink-0 font-mono text-[0.72rem] whitespace-nowrap text-dim max-sm:text-[0.7rem] sm:mt-0">
                    {edu.period}
                  </span>
                </div>
              </article>
            ))}
          </section>
        </div>
        <aside className="border-t border-border pt-8 md:border-t-0 md:border-l md:border-dashed md:pt-0 md:pl-8">
          <section className="mb-10">
            <h2 className={sectionHeadingClass}>Skills</h2>
            <div className="flex flex-wrap gap-2">
              {cvProfile.skillTags.map((tag) => (
                <span className={skillTagClass} key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </section>
          <section className="mb-10">
            <h2 className={sectionHeadingClass}>Contact</h2>
            <ul className="list-none space-y-2 p-0">
              <li className="text-sm text-muted">
                {cvProfile.contact.location}
              </li>
              <li>
                <a
                  className={contactLinkClass}
                  href={cvProfile.contact.phone.href}
                >
                  {cvProfile.contact.phone.display}
                </a>
              </li>
              <li>
                <a
                  className={contactLinkClass}
                  href={cvProfile.contact.email.href}
                >
                  {cvProfile.contact.email.display}
                </a>
              </li>
              <li>
                <Link
                  className={contactLinkClass}
                  href={cvProfile.contact.website.href}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {cvProfile.contact.website.display}
                </Link>
              </li>
            </ul>
          </section>
        </aside>
      </div>
    </>
  );
}
