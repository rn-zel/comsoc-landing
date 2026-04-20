import { LandingLayout, PageHeader, GlassCard } from '@/components/landing';

const officers = [
  {
    id: 1,
    name: 'Juan Dela Cruz',
    position: 'President',
    course: 'BS Computer Science',
    year: '4th Year',
    image: null,
    quote: 'Leading with passion and innovation.',
  },
  {
    id: 2,
    name: 'Maria Santos',
    position: 'Vice President',
    course: 'BS Information Technology',
    year: '3rd Year',
    image: null,
    quote: 'Together we achieve more.',
  },
  {
    id: 3,
    name: 'Pedro Reyes',
    position: 'Secretary',
    course: 'BS Computer Science',
    year: '3rd Year',
    image: null,
    quote: 'Organization is the key to success.',
  },
  {
    id: 4,
    name: 'Ana Garcia',
    position: 'Treasurer',
    course: 'BS Information Technology',
    year: '4th Year',
    image: null,
    quote: 'Every peso counts.',
  },
  {
    id: 5,
    name: 'Carlos Mendoza',
    position: 'Auditor',
    course: 'BS Computer Science',
    year: '3rd Year',
    image: null,
    quote: 'Transparency builds trust.',
  },
  {
    id: 6,
    name: 'Lisa Fernandez',
    position: 'P.R.O.',
    course: 'BS Information Technology',
    year: '2nd Year',
    image: null,
    quote: 'Connecting people through technology.',
  },
  {
    id: 7,
    name: 'Miguel Torres',
    position: 'Business Manager',
    course: 'BS Computer Science',
    year: '4th Year',
    image: null,
    quote: 'Building partnerships that last.',
  },
  {
    id: 8,
    name: 'Sofia Cruz',
    position: 'Multimedia Head',
    course: 'BS Information Technology',
    year: '3rd Year',
    image: null,
    quote: 'Creating visual stories.',
  },
];

const developers = [
  {
    id: 1,
    name: 'Myrro Earl Milleza',
    position: 'Lead Developer',
    course: 'BS Computer Science',
    year: '4th Year',
    image: null,
    quote: 'Building the future, one line of code at a time.',
  },
  {
    id: 2,
    name: 'Renzel Lagasca',
    position: 'Developer',
    course: 'BS Information Technology',
    year: '3rd Year',
    image: null,
    quote: 'Transforming ideas into digital solutions.',
  },
  {
    id: 3,
    name: 'Vincent Enriquez',
    position: 'Developer',
    course: 'BS Computer Science',
    year: '3rd Year',
    image: null,
    quote: 'Crafting elegant code for impactful experiences.',
  },
];

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(part => part[0])
    .join('')
    .toUpperCase();
}

function AvatarPlaceholder({ initials }: { initials: string }) {
  return (
    <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0a0a0f]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/18 to-transparent opacity-100"
      />
      <svg
        className="pointer-events-none absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 text-white/20"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden
      >
        <path
          d="M20 21a8 8 0 0 0-16 0"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      <span
        className="relative z-[1] text-base font-semibold text-violet-200"
      >
        {initials}
      </span>
    </div>
  );
}

function OfficerCardPro({ officer }: { officer: typeof officers[0] }) {
  const initials = getInitials(officer.name);

  return (
    <GlassCard
      className="group relative h-full overflow-hidden rounded-3xl p-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
      hover={false}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-gradient-to-br from-violet-500/14 to-transparent opacity-100 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <div className="relative flex h-full flex-col">
        <div className="flex items-start gap-4">
          <div className="rounded-2xl bg-gradient-to-br from-white/14 to-white/6 p-[1.5px]">
            {officer.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={officer.image}
                alt={officer.name}
                className="h-14 w-14 rounded-2xl object-cover"
              />
            ) : (
              <AvatarPlaceholder initials={initials} />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/50">Officer</p>
              <h3 className="mt-2 text-balance text-lg font-semibold leading-snug text-white line-clamp-2">
                {officer.name}
              </h3>
            <div className="mt-3 grid grid-cols-1 gap-2">
              <span
                className="inline-flex items-center justify-center rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold text-violet-200 shadow-[0_10px_30px_-22px_rgba(0,0,0,0.7)]"
              >
                {officer.position}
              </span>
              <span className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-zinc-200">
                {officer.year}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-5">
          <div className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] font-medium text-zinc-400">Program</span>
            <span className="text-[11px] font-semibold text-zinc-200 text-right">{officer.course}</span>
          </div>
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <p className="min-h-[2.75rem] text-xs leading-relaxed text-zinc-400">
            <span className="text-white/60">&ldquo;</span>
            {officer.quote}
            <span className="text-white/60">&rdquo;</span>
          </p>
        </div>
        </div>
      </div>
    </GlassCard>
  );
}

function DeveloperCardPlayful({ dev }: { dev: typeof developers[0] }) {
  const initials = getInitials(dev.name);

  return (
    <GlassCard
      className="group relative h-full overflow-hidden rounded-3xl p-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:rotate-[0.25deg]"
      hover={false}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent opacity-[0.9]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            'radial-gradient(circle at 20% 0%, rgba(255,255,255,0.14), transparent 55%), radial-gradient(circle at 85% 10%, rgba(255,255,255,0.08), transparent 58%), radial-gradient(circle at 70% 90%, rgba(255,255,255,0.06), transparent 55%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-gradient-to-br from-white/10 to-transparent blur-3xl"
      />

      <div className="relative flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="rounded-2xl bg-gradient-to-br from-violet-500/18 to-transparent p-[2px] shadow-[0_16px_44px_-26px_rgba(0,0,0,0.7)]">
              {dev.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={dev.image} alt={dev.name} className="h-14 w-14 rounded-2xl object-cover" />
              ) : (
                <AvatarPlaceholder initials={initials} />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/55">Dev Team</p>
              <h3 className="mt-2 truncate text-lg font-semibold text-white">{dev.name}</h3>
              <p className="mt-1 text-sm font-semibold text-white/80">{dev.position}</p>
            </div>
          </div>

          <div className="hidden shrink-0 sm:flex">
            <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-white/85">
              ship it
            </span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/80">
            {dev.course}
          </span>
          <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/80">
            {dev.year}
          </span>
          <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/80">
            Next.js
          </span>
          <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-white/80">
            UI polish
          </span>
        </div>

        <div className="mt-5 flex-1">
          <p className="text-sm leading-relaxed text-white/80">
            <span className="text-white/60">&ldquo;</span>
            {dev.quote}
            <span className="text-white/60">&rdquo;</span>
          </p>
        </div>

        <div className="mt-6">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-white/55">
            built with care
          </p>
        </div>
      </div>
    </GlassCard>
  );
}

export default function OfficersPage() {
  return (
    <LandingLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader
          subtitle="Our Leadership"
          title="Meet the Officers"
          description="The dedicated individuals who lead and manage the Computer Society, working together to create opportunities and foster growth for all members."
        />
        {/* Executive Officers */}
        <div className="mb-14">
          <div className="mb-7 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-sky-300/90">Executive board</p>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-zinc-400">
              The officers responsible for direction, governance, and member experience.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {officers.slice(0, 4).map((officer) => (
              <OfficerCardPro key={officer.id} officer={officer} />
            ))}
          </div>
        </div>

        {/* Committee Heads */}
        <div className="mb-16">
          <div className="mb-7 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-violet-300/90">Committee heads</p>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-zinc-400">
              Specialized leaders keeping operations, communication, and programs moving.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {officers.slice(4).map((officer) => (
              <OfficerCardPro key={officer.id} officer={officer} />
            ))}
          </div>
        </div>

        {/* Dev Team — playful */}
        <div className="mb-16">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-emerald-300/90">Development team</p>
            <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              The folks behind the <span className="landing-gradient-text">experience</span>
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
              A playful corner for the builders—still clean, but with extra personality.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {developers.map((dev) => (
              <DeveloperCardPlayful key={dev.id} dev={dev} />
            ))}
          </div>
        </div>

        {/* Join CTA */}
        <div className="mt-14 text-center">
          <GlassCard className="inline-block overflow-hidden rounded-3xl px-8 py-7" hover={false}>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                background:
                  'radial-gradient(circle at 20% 0%, rgba(56,189,248,0.16), transparent 55%), radial-gradient(circle at 80% 10%, rgba(139,92,246,0.14), transparent 58%)',
              }}
            />
            <div className="relative">
              <p className="text-sm text-zinc-400">Interested in becoming a leader?</p>
              <a
                href="/login/student"
                className="mt-5 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03]"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                  boxShadow: '0 10px 30px rgba(59, 130, 246, 0.22)',
                }}
              >
                Join ComSoc Today
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </GlassCard>
        </div>
      </div>
    </LandingLayout>
  );
}

