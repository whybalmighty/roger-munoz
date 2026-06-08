import { FadeIn } from '../lib/animate'

const stats = [
  { value: '30+', label: 'Years of Executive Leadership' },
  { value: '3', label: 'Active Leadership Roles' },
  { value: '5+', label: 'International Territories' },
  { value: '1982', label: 'DVM, University of the Philippines' },
]

export function About() {
  return (
    <section id="about" className="bg-navy-mid py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Gold top rule */}
        <FadeIn>
          <div className="h-px w-16 bg-gold mb-14" />
        </FadeIn>

        {/* Opening statement */}
        <FadeIn delay={0.08}>
          <p
            className="font-display font-[300] text-cream leading-[1.3] mb-14 max-w-4xl"
            style={{ fontSize: 'clamp(26px, 3.5vw, 44px)' }}
          >
            Seasoned veteran in pharma, biotech, township development,
            renewable energy, and global joint venture cooperation.
          </p>
        </FadeIn>

        {/* Stats grid */}
        <FadeIn delay={0.16}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border border-gold/12 mb-16">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`p-8 lg:p-10 ${
                  i < stats.length - 1 ? 'border-r border-gold/12' : ''
                }`}
              >
                <p
                  className="font-display font-[700] text-gold leading-none mb-2"
                  style={{ fontSize: 'clamp(36px, 4vw, 56px)' }}
                >
                  {stat.value}
                </p>
                <p className="text-muted font-body font-[300] text-[12px] tracking-[0.04em] leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Bio */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
          <FadeIn delay={0.22}>
            <p className="text-cream/80 font-body font-[300] text-base leading-relaxed">
              Over 30 years of executive leadership across the Philippines,
              Hong Kong, Europe, India, and Russia. Expert in M&amp;A, JV
              financing, PPP projects, and cross-border business development.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p className="text-muted font-body font-[300] text-sm leading-relaxed">
              Doctor of Veterinary Medicine from the University of the
              Philippines (1977-1982). Founder and principal executive of
              three operating companies spanning biotech pharmaceuticals,
              renewable energy, and township ecozone development. Active
              engagement in B2B, G2G, and multilateral JV cooperation with
              partners in Nippon, EU, and global financial institutions.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
