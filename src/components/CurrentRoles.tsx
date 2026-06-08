import { FadeIn } from '../lib/animate'

const roles = [
  {
    num: '01',
    company: 'Eastgate Biotech Pharmaceuticals Philippines, Inc.',
    role: 'President & Managing Director',
    period: '2017 - Present',
    description:
      'Nano biotech and oral drug delivery technologies. Medical aesthetics, anti-aging stem cell treatments, biosimilars, pharma nutraceuticals, and transfer technology.',
  },
  {
    num: '02',
    company: 'Universal Green Ventures Holdings (UGVH)',
    role: 'Chairman & Managing Director',
    period: '2011 - Present',
    description:
      'Holding company spanning township ecozones, renewable energy, bank instrument JV financing, and pharma JV cooperations. Infrastructure and investment across Southeast Asia.',
  },
  {
    num: '03',
    company: 'i Power Phils / UGVH Co.',
    role: 'Co-Founder & Director',
    period: '2012 - Present',
    description:
      'LED Solar Green Energy and renewable energy development. JV cooperation with Nippon, EU, and international parties on hybrid and sustainable energy projects.',
  },
]

export function CurrentRoles() {
  return (
    <section id="roles" className="bg-navy py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Eyebrow (1 of 2 allowed) */}
        <FadeIn>
          <p className="text-gold font-body font-[500] text-[11px] tracking-[0.22em] uppercase mb-5">
            Current Leadership
          </p>
          <h2
            className="font-display font-[600] text-cream leading-[0.95] tracking-tight mb-16"
            style={{ fontSize: 'clamp(36px, 5vw, 60px)' }}
          >
            Three Companies,
            <br />
            One Mission
          </h2>
        </FadeIn>

        <div className="flex flex-col">
          {roles.map((role, i) => (
            <FadeIn key={role.num} delay={i * 0.1}>
              <div
                className={`grid grid-cols-1 lg:grid-cols-[120px_1fr] gap-6 lg:gap-12 py-12 ${
                  i < roles.length - 1 ? 'border-b border-gold/12' : ''
                }`}
              >
                {/* Number */}
                <div className="flex items-start">
                  <span
                    className="font-display font-[300] text-gold/50 leading-none"
                    style={{ fontSize: 'clamp(48px, 6vw, 80px)' }}
                  >
                    {role.num}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div>
                      <h3 className="font-display font-[600] text-cream text-2xl lg:text-3xl leading-tight mb-1">
                        {role.company}
                      </h3>
                      <p className="text-gold font-body font-[400] text-[12px] tracking-[0.06em] uppercase">
                        {role.role}
                      </p>
                    </div>
                    <span className="text-muted font-body font-[300] text-[12px] tracking-[0.04em] whitespace-nowrap shrink-0">
                      {role.period}
                    </span>
                  </div>
                  <p className="text-muted font-body font-[300] text-sm leading-relaxed max-w-[680px]">
                    {role.description}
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
