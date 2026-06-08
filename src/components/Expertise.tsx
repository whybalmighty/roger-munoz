import { FadeIn } from '../lib/animate'

const areas = [
  {
    category: 'Pharma & Biotech',
    skills: [
      'M&A',
      'FDA Regulatory Licensing',
      'OTC Consumer Markets',
      'Biosimilars',
      'Drug Delivery Technologies',
    ],
  },
  {
    category: 'JV & Investment',
    skills: [
      'Joint Ventures',
      'Venture Capital',
      'Private Placements',
      'Bank Instrument Financing',
      'PPP Projects',
    ],
  },
  {
    category: 'Township & Development',
    skills: [
      'Mixed Industrial Ecozones',
      'Hotel & Tourism Projects',
      'Township Planning',
      'Construction Management',
    ],
  },
  {
    category: 'Renewable Energy',
    skills: [
      'Solar',
      'Wind',
      'Biomass',
      'Hybrid Technologies',
      'CDM Projects',
      'Green RE',
    ],
  },
]

export function Expertise() {
  return (
    <section id="expertise" className="bg-navy-mid py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <FadeIn>
          <div className="h-px w-16 bg-gold mb-12" />
          <h2
            className="font-display font-[600] text-cream leading-[0.95] tracking-tight mb-16"
            style={{ fontSize: 'clamp(36px, 5vw, 60px)' }}
          >
            Domains of Expertise
          </h2>
        </FadeIn>

        {/* 2x2 grid - divided by gold borders, no card backgrounds */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-gold/12">
          {areas.map((area, i) => {
            const isLeft = i % 2 === 0
            const isTop = i < 2
            return (
              <FadeIn
                key={area.category}
                delay={i * 0.08}
                className={[
                  'p-10 lg:p-14',
                  isLeft ? 'md:border-r border-gold/12' : '',
                  isTop ? 'border-b border-gold/12' : '',
                ].join(' ')}
              >
                <h3
                  className="font-display font-[600] text-cream leading-tight mb-7"
                  style={{ fontSize: 'clamp(22px, 2.5vw, 30px)' }}
                >
                  {area.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {area.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-block px-3 py-1.5 border border-gold/20 text-cream/70 font-body font-[300] text-[12px] tracking-[0.03em]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
