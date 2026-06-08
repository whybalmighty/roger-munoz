import { FadeIn } from '../lib/animate'

const projects = [
  {
    period: '2024 - Present',
    name: 'Leganes Iloilo Port & Mixed Industrial Ecozone',
    detail:
      '258 hectares. Port-integrated mixed industrial ecozone in Iloilo, positioned for logistics, manufacturing, and export processing.',
    tag: 'Active',
  },
  {
    period: '2011 - Present',
    name: 'Green Hermosa Mixed Industrial Ecozone',
    detail:
      'Sustainable mixed industrial ecozone development integrating renewable energy infrastructure with township planning.',
    tag: 'Active',
  },
  {
    period: '2009 - Present',
    name: 'Hotel Intramuros / White Knight Boutique Hotel',
    detail:
      'Heritage tourism development within the historic walled city of Intramuros, Manila. Hotel and tourism asset management.',
    tag: 'Active',
  },
  {
    period: '1996 - 2001',
    name: 'LIIP & CPIP - Laguna Industrial Parks',
    detail:
      'First private-initiated mixed economic industrial estate in Philippine history. Pioneered the model for subsequent industrial estate development nationwide.',
    tag: 'Completed',
  },
  {
    period: '2014 - 2023',
    name: 'UWAD - United World Against Diabetes',
    detail:
      'Philippines Chapter of the global UWAD initiative. Advocacy, awareness, and pharmaceutical partnerships for diabetes prevention and management.',
    tag: 'Completed',
  },
]

export function Projects() {
  return (
    <section id="projects" className="bg-navy py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Eyebrow (2 of 2 allowed) */}
        <FadeIn>
          <p className="text-gold font-body font-[500] text-[11px] tracking-[0.22em] uppercase mb-5">
            Key Projects
          </p>
          <h2
            className="font-display font-[600] text-cream leading-[0.95] tracking-tight mb-16"
            style={{ fontSize: 'clamp(36px, 5vw, 60px)' }}
          >
            A Record
            <br />
            of Delivery
          </h2>
        </FadeIn>

        <div className="flex flex-col">
          {projects.map((project, i) => (
            <FadeIn key={project.name} delay={i * 0.08} amount={0.1}>
              <div
                className={`grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-4 lg:gap-16 py-10 ${
                  i < projects.length - 1 ? 'border-b border-gold/12' : ''
                }`}
              >
                {/* Period + tag */}
                <div className="flex lg:flex-col gap-3 lg:gap-2 items-start">
                  <span className="font-display font-[300] text-gold text-xl leading-none">
                    {project.period}
                  </span>
                  <span
                    className={`inline-block px-2.5 py-1 font-body font-[400] text-[10px] tracking-[0.1em] uppercase ${
                      project.tag === 'Active'
                        ? 'border border-gold/40 text-gold'
                        : 'border border-muted/30 text-muted'
                    }`}
                  >
                    {project.tag}
                  </span>
                </div>

                {/* Project info */}
                <div>
                  <h3
                    className="font-display font-[600] text-cream leading-tight mb-3"
                    style={{ fontSize: 'clamp(20px, 2.2vw, 28px)' }}
                  >
                    {project.name}
                  </h3>
                  <p className="text-muted font-body font-[300] text-sm leading-relaxed max-w-[640px]">
                    {project.detail}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
