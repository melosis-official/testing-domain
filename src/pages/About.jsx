import { Award, CheckCircle2, Compass, ShieldCheck, Sparkles, Target } from 'lucide-react';
import Button from '../components/common/Button';
import { showroomStats, teamMembers } from '../data/testimonials';
import { usePageMeta } from '../utils/usePageMeta';

const TRUST_PILLARS = [
  '150-point mechanical, paint-depth, and ECU diagnostic certification',
  'Full manufacturer service logs and verified ownership history',
  'Transparent all-inclusive INR pricing with zero concealed fees',
  'Dedicated delivery concierge for pan-India private handovers',
];

export default function About() {
  usePageMeta(
    'About Us',
    'Learn about Aurelia Motors — our heritage, mission, certified vehicle standards, showroom statistics, and specialist leadership team.'
  );

  return (
    <div className="bg-white">
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-[#09090B] py-20 text-white sm:py-28">
        <div className="absolute inset-0 opacity-25">
          <img
            src="/images/hero-showroom.jpg"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/80 to-[#09090B]/60" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#C5A46D] uppercase">
            Our Heritage &amp; Philosophy
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            Curating Automotive Excellence Since 2012
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-300">
            Aurelia Motors was founded in Mumbai with a singular conviction: acquiring an
            extraordinary automobile should be as refined, transparent, and memorable as driving one.
          </p>
        </div>
      </section>

      {/* Showroom Statistics */}
      <section className="border-b border-gray-200 bg-[#F3F4F6] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {showroomStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm"
              >
                <dt className="text-xs font-medium tracking-wider text-gray-500 uppercase">
                  {stat.label}
                </dt>
                <dd className="mt-2 font-display text-3xl font-semibold text-[#111827] sm:text-4xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Our Story + Mission & Vision */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#C5A46D] uppercase">
              Our Story
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#111827] sm:text-4xl">
              From Collector Passion to India&rsquo;s Trusted Gallery
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
              What began as a boutique consultation studio for European sports sedans has evolved into
              a 18,000 sq. ft. flagship architectural gallery on Worli Sea Face. Every vehicle on our
              floor — from flagship German performance cars and electric grand tourers to dependable
              Japanese hybrids and rugged Indian SUVs — is hand-picked by specialists who prioritize
              mechanical integrity above volume.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
              We reject opaque pricing and high-pressure sales tactics. Instead, our advisors guide
              each client with complete inspection transparency, tailored specification comparisons,
              and bespoke delivery support.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
            <div className="rounded-2xl border border-gray-200 bg-[#111827] p-7 text-white shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C5A46D]/15 text-[#C5A46D]">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold">Our Mission</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-gray-300">
                To set the benchmark for transparent automotive retail by pairing rigorous
                engineering certification with effortless, concierge-level client care.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-[#F3F4F6] p-7 text-[#111827] shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#111827] text-[#C5A46D]">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold">Our Vision</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-gray-600">
                To become India&rsquo;s most admired multi-marque luxury and electric vehicle
                destination, known for integrity, curation, and lifelong owner relationships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Customers Trust Us & Satisfaction */}
      <section className="border-y border-gray-200 bg-[#F3F4F6] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
            <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-[#C5A46D]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold text-[#111827]">
                  Why Customers Trust Aurelia
                </h2>
              </div>
              <ul className="mt-6 space-y-4">
                {TRUST_PILLARS.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A46D]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#111827] p-8 text-white shadow-sm sm:p-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wider text-[#C5A46D] uppercase">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Customer Satisfaction Commitment
              </div>
              <h2 className="mt-4 font-display text-3xl font-semibold">
                98.6% Post-Delivery Satisfaction
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-300">
                Every handover is followed by 30-day, 90-day, and annual concierge check-ins. From
                scheduled OEM maintenance coordination to detailing care, our team stays dedicated
                well after your keys are placed in hand.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button to="/#inventory" variant="primary">
                  Explore Showroom Cars
                </Button>
                <Button
                  to="/contact"
                  variant="outline"
                  className="border-white/25 text-white hover:border-[#C5A46D] hover:bg-[#C5A46D] hover:text-[#09090B]"
                >
                  Speak With Concierge
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Specialist Team */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#C5A46D] uppercase">
            Showroom Specialists
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#111827] sm:text-4xl">
            Meet Our Leadership Team
          </h2>
          <p className="mt-2 text-sm text-gray-600 sm:text-base">
            Automotive engineers, brand specialists, and dedicated client advisors committed to your
            ownership journey.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <article
              key={member.id}
              className="flex flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#C5A46D]/60 hover:shadow-md"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#111827] font-display text-lg font-semibold text-[#C5A46D]">
                {member.initials}
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#111827]">
                {member.name}
              </h3>
              <p className="mt-1 text-xs font-semibold tracking-wider text-[#C5A46D] uppercase">
                {member.role}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                {member.experience}
              </p>
              <div className="mt-4 border-t border-gray-100 pt-3 text-xs text-gray-500">
                <span className="inline-flex items-center gap-1.5 font-medium text-gray-700">
                  <Sparkles className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
                  {member.specialty}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

