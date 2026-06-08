import { useState } from 'react'
import { MapPin, LinkedinLogo, CaretDown } from '@phosphor-icons/react'
import { FadeIn } from '../lib/animate'

const openTo = [
  'B2B Partnerships',
  'G2G Cooperation',
  'Funders & Investors',
  'JV Cooperation',
  'Turnkey Projects',
  'Venture Capital',
]

const inquiryTypes = [
  'JV Cooperation',
  'Investment / Funding',
  'Pharma Partnership',
  'Township Project',
  'Renewable Energy',
  'Other',
]

interface FormState {
  name: string
  email: string
  inquiry: string
  message: string
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    inquiry: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-navy py-28 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <FadeIn>
          <div className="h-px w-16 bg-gold mb-12" />
          <h2
            className="font-display font-[600] text-cream leading-[0.95] tracking-tight mb-16"
            style={{ fontSize: 'clamp(36px, 5vw, 60px)' }}
          >
            Open to Collaboration
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-16 lg:gap-24">
          {/* Left: Contact info */}
          <FadeIn delay={0.1} className="flex flex-col gap-10">
            <div>
              <p className="text-muted font-body font-[300] text-sm leading-relaxed mb-8">
                Available for B2B, G2G, and international JV engagements.
                Based in Makati City, operating globally.
              </p>

              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-gold shrink-0" />
                  <span className="text-cream/80 font-body font-[300] text-sm">
                    Makati City, Philippines
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <LinkedinLogo size={16} className="text-gold shrink-0" />
                  <a
                    href="https://www.linkedin.com/in/romunoz/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold font-body font-[300] text-sm hover:text-gold-light transition-colors duration-200"
                  >
                    linkedin.com/in/romunoz
                  </a>
                </div>
              </div>
            </div>

            <div>
              <p className="text-muted font-body font-[400] text-[11px] tracking-[0.14em] uppercase mb-5">
                Open To
              </p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                {openTo.map((item) => (
                  <span
                    key={item}
                    className="text-cream/70 font-body font-[300] text-[13px] leading-snug"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Right: Form */}
          <FadeIn delay={0.18}>
            {submitted ? (
              <div className="flex flex-col items-start justify-center h-full py-12">
                <div className="h-px w-12 bg-gold mb-8" />
                <h3 className="font-display font-[600] text-cream text-3xl mb-4">
                  Message received.
                </h3>
                <p className="text-muted font-body font-[300] text-sm">
                  Thank you for reaching out. Roger's team will review your
                  inquiry and be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-name"
                    className="text-cream/70 font-body font-[400] text-[12px] tracking-[0.06em] uppercase"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="w-full bg-white/[0.04] border border-white/12 focus:border-gold px-4 py-3.5 text-cream font-body font-[300] text-sm outline-none placeholder:text-cream/30 transition-colors duration-200"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-email"
                    className="text-cream/70 font-body font-[400] text-[12px] tracking-[0.06em] uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full bg-white/[0.04] border border-white/12 focus:border-gold px-4 py-3.5 text-cream font-body font-[300] text-sm outline-none placeholder:text-cream/30 transition-colors duration-200"
                  />
                </div>

                {/* Inquiry type */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-inquiry"
                    className="text-cream/70 font-body font-[400] text-[12px] tracking-[0.06em] uppercase"
                  >
                    Type of Inquiry
                  </label>
                  <div className="relative">
                    <select
                      id="contact-inquiry"
                      name="inquiry"
                      required
                      value={form.inquiry}
                      onChange={handleChange}
                      className="w-full appearance-none bg-white/[0.04] border border-white/12 focus:border-gold px-4 py-3.5 text-cream font-body font-[300] text-sm outline-none transition-colors duration-200 cursor-pointer pr-10"
                    >
                      <option value="" disabled className="bg-navy text-muted">
                        Select an option
                      </option>
                      {inquiryTypes.map((type) => (
                        <option
                          key={type}
                          value={type}
                          className="bg-navy text-cream"
                        >
                          {type}
                        </option>
                      ))}
                    </select>
                    <CaretDown
                      size={13}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="contact-message"
                    className="text-cream/70 font-body font-[400] text-[12px] tracking-[0.06em] uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your proposal or inquiry..."
                    className="w-full bg-white/[0.04] border border-white/12 focus:border-gold px-4 py-3.5 text-cream font-body font-[300] text-sm outline-none placeholder:text-cream/30 transition-colors duration-200 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="self-start inline-block px-10 py-3.5 bg-gold text-navy font-body font-[500] text-[12px] tracking-[0.1em] uppercase whitespace-nowrap hover:bg-gold-light active:scale-[0.98] transition-all duration-200"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
