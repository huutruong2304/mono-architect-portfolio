import Image from 'next/image';
import ColorTrail from '../shared/color-trail';
import { ArrowRight, Download, MapPin } from 'lucide-react';

export type AboutMeProps = {
  firstName: string;
  lastName: string;
  roles: string[];
  introduction: string;
  location: string;
  cvUrl?: string;
  avatar: {
    src: string;
    alt: string;
  };
};

const AboutMe = ({
  firstName,
  lastName,
  roles,
  introduction,
  location,
  cvUrl,
  avatar,
}: AboutMeProps) => {
  return (
    <section id="home" className="border-b border-line/80 relative scroll-mt-20">
      <ColorTrail
        variant="background"
        radius={140}
        className="page-gutter pt-10 sm:pt-14 pb-12 lg:pb-16 bg-surface"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center lg:items-stretch">
          {/* Left Column: Heading & Role */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <ColorTrail variant="text" className="mb-6 w-fit select-none">
              <h1 className="hero-title font-bebas uppercase tracking-wide font-bold text-ink flex flex-col ">
                <span className="block">{firstName}</span>
                <span className="block -mt-1 sm:-mt-2">{lastName}</span>
              </h1>
            </ColorTrail>

            <div className="flex flex-wrap items-center gap-2 text-primary font-jakarta text-xs sm:text-[13px] font-bold tracking-widest uppercase mb-6">
              {roles.map((role, index) => (
                <span key={role} className="contents">
                  {index > 0 && <span className="text-muted">•</span>}
                  <span>{role}</span>
                </span>
              ))}
            </div>

            <p className="text-muted text-base sm:text-lg max-w-lg font-normal leading-relaxed mb-5">
              {introduction}
            </p>

            <p className="flex items-center gap-2 text-xs text-muted mb-8">
              <MapPin className="w-4 h-4 shrink-0 text-primary" />
              {location}
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-hover text-white font-jakarta font-bold text-xs uppercase tracking-widest transition-colors shadow-sm"
              >
                View Projects
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              {!!cvUrl && (
                <a
                  href={cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-ink text-ink hover:border-primary hover:text-primary font-jakarta font-bold text-xs uppercase tracking-widest transition-colors"
                >
                  Download CV
                  <Download className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Right Column: portrait. On desktop it is as tall as the text; the top padding
            lines it up with the top of the letters */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end items-center lg:items-stretch lg:pt-2.5">
            <ColorTrail
              variant="image"
              className="w-82.75 h-92 sm:w-101.25 sm:h-110.5 md:w-109.25 md:h-123.5 lg:w-full lg:h-auto flex items-center justify-center"
            >
              <Image
                unoptimized
                src={avatar.src}
                alt={avatar.alt}
                className="relative lg:absolute lg:inset-0 z-10 w-full h-full object-cover object-top grayscale contrast-125 brightness-95 filter drop-shadow-xl select-none pointer-events-none"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}
                width={900}
                height={900}
              />
            </ColorTrail>
          </div>
        </div>
      </ColorTrail>
    </section>
  );
};

export default AboutMe;
