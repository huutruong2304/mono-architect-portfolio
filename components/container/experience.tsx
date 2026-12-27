import { Cloud, CodeXml, Cpu, Database, Palette, Server, type LucideIcon } from 'lucide-react';
import type { ImpactMetric, SkillGroup, WorkExperience } from '@/types/portfolio';
import SectionTitle from '../shared/section-title';

type Props = {
  skills: SkillGroup[];
  experiences: WorkExperience[];
  metrics: ImpactMetric[];
};

const SKILL_ICONS: Record<string, LucideIcon> = {
  frontend: CodeXml,
  'ui-styling': Palette,
  'backend-api': Server,
  database: Database,
  cloud: Cloud,
  architecture: Cpu,
};

const Experience = ({ skills, experiences, metrics }: Props) => {
  return (
    <section
      id="experience"
      className="page-gutter py-12 lg:py-16 border-b border-line/80 scroll-mt-20"
    >
      <SectionTitle title="Experience" subtitle="Career Track" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="font-jakarta font-extrabold text-xs sm:text-sm tracking-widest uppercase text-ink mb-8">
            Skills & Tech Stack
          </h2>
          <div className="space-y-6">
            {skills.map((group) => {
              const SkillIcon = SKILL_ICONS[group.type] ?? CodeXml;
              return (
                <div key={group.type}>
                  <h3 className="flex items-center gap-2.5 mb-2.5 text-xs font-jakarta font-bold uppercase tracking-wider text-ink">
                    <SkillIcon className="w-4 h-4 shrink-0 text-primary stroke-[1.75]" />
                    {group.category}
                  </h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="font-fira text-[11px] text-ink bg-white border border-line/80 px-2.5 py-1"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-line/60">
            {metrics.map((metric, index) => (
              <div
                key={metric.label}
                className={`${index === 0 ? 'pr-2' : 'px-2 sm:px-4'} ${index < metrics.length - 1 ? 'border-r border-line/60' : ''}`}
              >
                <div className="text-3xl sm:text-4xl font-jakarta font-light tracking-tight text-ink whitespace-nowrap">
                  {metric.value}
                  <span className="text-primary font-normal">{metric.suffix}</span>
                </div>
                <div className="text-[9px] sm:text-[10px] font-jakarta font-bold uppercase tracking-[0.18em] text-muted mt-1.5">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-6 lg:border-l lg:border-line/80">
          <div className="flex items-end justify-between mb-8">
            <h3 className="font-jakarta font-extrabold text-xs sm:text-sm tracking-widest uppercase text-ink">
              Experience Timeline
            </h3>
          </div>
          <div className="space-y-7">
            {experiences.map((experience) => (
              <article
                key={`${experience.company}-${experience.position}`}
                className="relative pl-5 border-l-2 border-line"
              >
                <div className="absolute -left-1.25 top-1 w-2 h-2 rounded-full bg-primary" />
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-2">
                  <div>
                    <h3 className="font-jakarta font-bold text-sm uppercase text-ink">
                      {experience.position}
                    </h3>
                    <p className="text-xs text-primary font-semibold">
                      {experience.company}
                      <span className="ml-2 text-[9px] uppercase tracking-widest text-muted font-bold">
                        {experience.source}
                      </span>
                    </p>
                  </div>
                  {(experience.startDate || experience.endDate) && (
                    <span className="font-fira text-[10px] text-muted whitespace-nowrap">
                      {[experience.startDate, experience.endDate].filter(Boolean).join(' — ')}
                    </span>
                  )}
                </div>
                <ul className="space-y-1 text-xs text-muted leading-relaxed">
                  {experience.description.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
