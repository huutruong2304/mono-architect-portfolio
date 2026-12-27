'use client';

import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import AboutMe from '@/components/container/about-me';
import portfolio from '@/data/portfolio-default.json';
import Services from '@/components/container/services';
import Experience from '@/components/container/experience';
import Projects from '@/components/container/projects';
import Reviews from '@/components/container/reviews';
import ScrollReveal from '@/components/shared/scroll-reveal';

const FULL_NAME = `${portfolio.profile.firstName} ${portfolio.profile.lastName}`;

const NAVIGATION_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  ...(portfolio.reviews.length > 0 ? [{ href: '#reviews', label: 'Reviews' }] : []),
  { href: '#contact', label: 'Get in Touch', highlighted: true },
];

export default function App() {
  return (
    <>
      <div className="min-h-screen bg-surface text-ink antialiased font-sans selection:bg-primary selection:text-white">
        <main className="overflow-x-clip relative">
          <Header
            fullname={FULL_NAME}
            title={portfolio.profile.title}
            sign={`${portfolio.profile.firstName[0]}${portfolio.profile.lastName[0]}`}
            navigationLinks={NAVIGATION_LINKS}
          />
          <ScrollReveal>
            <AboutMe
              firstName={portfolio.profile.firstName}
              lastName={portfolio.profile.lastName}
              roles={[portfolio.profile.title]}
              introduction={portfolio.profile.introduction}
              location={portfolio.profile.location}
              cvUrl={portfolio.profile.cvUrl}
              avatar={{
                src: portfolio.profile.avatar,
                alt: `${FULL_NAME} - ${portfolio.profile.title}`,
              }}
            />
          </ScrollReveal>
          <ScrollReveal>
            <Services services={portfolio.services} />
          </ScrollReveal>
          <ScrollReveal>
            <Projects
              projects={portfolio.projects}
              githubUrl={portfolio.socialLinks.github}
              contactEmail={portfolio.profile.email}
            />
          </ScrollReveal>
          <ScrollReveal direction="left">
            <Experience
              skills={portfolio.skills}
              experiences={portfolio.experiences}
              metrics={portfolio.impactMetrics}
            />
          </ScrollReveal>
          {portfolio.reviews.length > 0 && (
            <ScrollReveal>
              <Reviews reviews={portfolio.reviews} />
            </ScrollReveal>
          )}

          <ScrollReveal>
            <Footer
              fullname={FULL_NAME}
              photoCredit={portfolio.profile.avatarCredit}
              email={portfolio.profile.email}
              phone={portfolio.profile.phone}
              github={portfolio.socialLinks.github}
              linkedin={portfolio.socialLinks.linkedin}
              youtube={portfolio.socialLinks.youtube}
            />
          </ScrollReveal>
        </main>
      </div>
    </>
  );
}
