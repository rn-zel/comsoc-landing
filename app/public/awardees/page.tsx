'use client';

import { useState, useMemo } from 'react';
import { LandingLayout, PageHeader, GlassCard } from '@/components/landing';

// Comprehensive awardees data from 2022 to present
const allAwardees = [
  // 2025 Awardees
  {
    id: 1,
    name: 'Anna Marie Gonzales',
    award: 'Outstanding ComSoc Member',
    year: '2025',
    category: 'Excellence',
    description: 'Recognized for exceptional contributions to the organization and exemplary leadership.',
    gradient: 'from-amber-400 to-yellow-500',
  },
  {
    id: 2,
    name: 'John Patrick Rivera',
    award: 'Best Developer',
    year: '2025',
    category: 'Technical',
    description: 'Created innovative solutions and contributed significantly to organization projects.',
    gradient: 'from-blue-400 to-cyan-500',
  },
  // 2024 Awardees
  {
    id: 3,
    name: 'Rica Mae Santos',
    award: 'Most Active Member',
    year: '2024',
    category: 'Participation',
    description: 'Demonstrated outstanding dedication by participating in all organizational activities.',
    gradient: 'from-purple-400 to-pink-500',
  },
  {
    id: 4,
    name: 'Mark Anthony Lim',
    award: 'Innovation Award',
    year: '2024',
    category: 'Technical',
    description: 'Pioneered new approaches in project development and technical implementations.',
    gradient: 'from-green-400 to-emerald-500',
  },
  {
    id: 5,
    name: 'Sophia Grace Reyes',
    award: 'Community Service Award',
    year: '2024',
    category: 'Service',
    description: 'Led multiple outreach programs benefiting the local community.',
    gradient: 'from-rose-400 to-red-500',
  },
  {
    id: 6,
    name: 'Team Algorithm',
    award: 'Best Project Team',
    year: '2024',
    category: 'Team',
    description: 'Developed the winning project in the annual hackathon competition.',
    gradient: 'from-violet-400 to-indigo-500',
  },
  {
    id: 7,
    name: 'Carlos Manuel Cruz',
    award: 'Leadership Excellence',
    year: '2024',
    category: 'Excellence',
    description: 'Exemplary leadership in organizing major events and managing team initiatives.',
    gradient: 'from-teal-400 to-cyan-500',
  },
  {
    id: 8,
    name: 'Maria Isabel Torres',
    award: 'Outstanding Contributor',
    year: '2024',
    category: 'Excellence',
    description: 'Consistent and valuable contributions across all organization activities.',
    gradient: 'from-amber-400 to-orange-500',
  },
  // 2023 Awardees
  {
    id: 9,
    name: 'David Miguel Garcia',
    award: 'Best Developer',
    year: '2023',
    category: 'Technical',
    description: 'Built innovative solutions and maintained high code quality standards.',
    gradient: 'from-blue-400 to-cyan-500',
  },
  {
    id: 10,
    name: 'Liza Marie Fernandez',
    award: 'Most Active Member',
    year: '2023',
    category: 'Participation',
    description: 'Perfect attendance and active participation in all events and meetings.',
    gradient: 'from-purple-400 to-pink-500',
  },
  {
    id: 11,
    name: 'Jose Roberto Martinez',
    award: 'Innovation Award',
    year: '2023',
    category: 'Technical',
    description: 'Introduced new technologies and methodologies to improve processes.',
    gradient: 'from-green-400 to-emerald-500',
  },
  {
    id: 12,
    name: 'Patricia Anne Lopez',
    award: 'Community Service Award',
    year: '2023',
    category: 'Service',
    description: 'Organized successful community outreach programs throughout the year.',
    gradient: 'from-rose-400 to-red-500',
  },
  {
    id: 13,
    name: 'Team CodeForge',
    award: 'Best Project Team',
    year: '2023',
    category: 'Team',
    description: 'Won the inter-university coding competition with their innovative project.',
    gradient: 'from-violet-400 to-indigo-500',
  },
  {
    id: 14,
    name: 'Ricardo Santos Jr.',
    award: 'Leadership Excellence',
    year: '2023',
    category: 'Excellence',
    description: 'Exceptional leadership in managing multiple projects simultaneously.',
    gradient: 'from-teal-400 to-cyan-500',
  },
  // 2022 Awardees
  {
    id: 15,
    name: 'Jennifer Lynn Dela Cruz',
    award: 'Outstanding ComSoc Member',
    year: '2022',
    category: 'Excellence',
    description: 'Recognized for outstanding service and dedication to the organization.',
    gradient: 'from-amber-400 to-yellow-500',
  },
  {
    id: 16,
    name: 'Michael Angelo Ramos',
    award: 'Best Developer',
    year: '2022',
    category: 'Technical',
    description: 'Developed critical systems that improved organization efficiency.',
    gradient: 'from-blue-400 to-cyan-500',
  },
  {
    id: 17,
    name: 'Angela Nicole Villanueva',
    award: 'Most Active Member',
    year: '2022',
    category: 'Participation',
    description: 'Exceptional participation and engagement in all activities.',
    gradient: 'from-purple-400 to-pink-500',
  },
  {
    id: 18,
    name: 'Christian Paul Mendoza',
    award: 'Innovation Award',
    year: '2022',
    category: 'Technical',
    description: 'Pioneered innovative solutions for organization challenges.',
    gradient: 'from-green-400 to-emerald-500',
  },
  {
    id: 19,
    name: 'Catherine Rose Bautista',
    award: 'Community Service Award',
    year: '2022',
    category: 'Service',
    description: 'Led impactful community service initiatives with great success.',
    gradient: 'from-rose-400 to-red-500',
  },
  {
    id: 20,
    name: 'Team Innovators',
    award: 'Best Project Team',
    year: '2022',
    category: 'Team',
    description: 'Created award-winning project that showcased technical excellence.',
    gradient: 'from-violet-400 to-indigo-500',
  },
];

type Awardee = typeof allAwardees[0];
type SortType = 'newest' | 'oldest' | 'name-asc' | 'name-desc';

const ACCENT_GRADIENT = 'from-violet-500 to-fuchsia-500';

function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 3);
}

function AwardeeCard({ awardee }: { awardee: Awardee }) {
  const initials = getInitials(awardee.name);

  return (
    <GlassCard className="group h-full overflow-hidden rounded-3xl p-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1">
      {/* “Portrait” header */}
      <div className="relative w-full aspect-[4/3] overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${ACCENT_GRADIENT} opacity-[0.12]`} />
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background:
              'radial-gradient(circle at 20% 0%, rgba(255,255,255,0.18), transparent 55%), radial-gradient(circle at 85% 10%, rgba(255,255,255,0.08), transparent 58%), radial-gradient(circle at 50% 100%, rgba(0,0,0,0.28), transparent 55%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0a0a0f]/85 via-[#0a0a0f]/35 to-transparent" />

        <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold text-white/80">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-white/50" aria-hidden />
          {awardee.year}
        </div>

        <div className="absolute right-5 top-5 inline-flex items-center rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-[11px] font-semibold text-white/80">
          {awardee.category}
        </div>

        {/* Photo placeholder */}
        <div className="absolute left-5 bottom-5 flex items-center gap-4">
          <div className={`rounded-2xl bg-gradient-to-br ${ACCENT_GRADIENT} p-[1.5px] shadow-[0_18px_48px_-30px_rgba(0,0,0,0.8)]`}>
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0a0a0f]">
              <div
                aria-hidden
                className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${ACCENT_GRADIENT} opacity-[0.10]`}
              />
              <svg
                className="pointer-events-none absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 text-white/18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
              >
                <path d="M20 21a8 8 0 0 0-16 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <path
                  d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
              <span className="relative z-[1] text-base font-semibold text-violet-200">
                {initials}
              </span>
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/55">Awardee</p>
            <h3 className="mt-2 max-w-[16rem] text-balance text-lg font-semibold leading-snug text-white line-clamp-2">
              {awardee.name}
            </h3>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="text-sm font-semibold text-violet-200">
          {awardee.award}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400 line-clamp-3">{awardee.description}</p>

        <div className="mt-5 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/45">
            Recognition
          </span>
          <span className="text-xs text-white/60 group-hover:text-white/80 transition-colors">
            View details →
          </span>
        </div>
      </div>
    </GlassCard>
  );
}

export default function AwardeesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [yearFilter, setYearFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortType, setSortType] = useState<SortType>('newest');
  const [groupByYear, setGroupByYear] = useState(true);

  // Get unique years and categories
  const years = useMemo(() => {
    const uniqueYears = Array.from(new Set(allAwardees.map(a => a.year))).sort((a, b) => b.localeCompare(a));
    return ['all', ...uniqueYears];
  }, []);

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(new Set(allAwardees.map(a => a.category))).sort();
    return ['all', ...uniqueCategories];
  }, []);

  // Filter and sort awardees
  const filteredAndSortedAwardees = useMemo(() => {
    let filtered = allAwardees;

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        a =>
          a.name.toLowerCase().includes(query) ||
          a.award.toLowerCase().includes(query) ||
          a.description.toLowerCase().includes(query)
      );
    }

    // Filter by year
    if (yearFilter !== 'all') {
      filtered = filtered.filter(a => a.year === yearFilter);
    }

    // Filter by category
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(a => a.category === categoryFilter);
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sortType) {
        case 'newest':
          return b.year.localeCompare(a.year) || a.id - b.id;
        case 'oldest':
          return a.year.localeCompare(b.year) || a.id - b.id;
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        default:
          return 0;
      }
    });

    return sorted;
  }, [searchQuery, yearFilter, categoryFilter, sortType]);

  // Group by year for display
  const groupedAwardees = useMemo(() => {
    if (!groupByYear) {
      return { all: filteredAndSortedAwardees };
    }

    const grouped: Record<string, Awardee[]> = {};
    filteredAndSortedAwardees.forEach(awardee => {
      if (!grouped[awardee.year]) {
        grouped[awardee.year] = [];
      }
      grouped[awardee.year].push(awardee);
    });

    // Sort years in descending order
    const sortedYears = Object.keys(grouped).sort((a, b) => b.localeCompare(a));
    const sortedGrouped: Record<string, Awardee[]> = {};
    sortedYears.forEach(year => {
      sortedGrouped[year] = grouped[year];
    });

    return sortedGrouped;
  }, [filteredAndSortedAwardees, groupByYear]);

  const totalAwardees = filteredAndSortedAwardees.length;

  return (
    <LandingLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader 
          subtitle="Hall of Fame"
          title="Our Awardees"
          description="Celebrating the outstanding achievements of our members from 2022 to present."
        />

        {/* Search and Filters */}
        <GlassCard className="p-5 mb-8" hover={false}>
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search by name, award, or description..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50"
              />
              <svg
                className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Filters Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              {/* Year Filter */}
              <select
                value={yearFilter}
                onChange={e => setYearFilter(e.target.value)}
                className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              >
                {years.map(year => (
                  <option key={year} value={year}>
                    {year === 'all' ? 'All Years' : year}
                  </option>
                ))}
              </select>

              {/* Category Filter */}
              <select
                value={categoryFilter}
                onChange={e => setCategoryFilter(e.target.value)}
                className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>

              {/* Sort */}
              <select
                value={sortType}
                onChange={e => setSortType(e.target.value as SortType)}
                className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="name-asc">Name (A-Z)</option>
                <option value="name-desc">Name (Z-A)</option>
              </select>

              {/* Group By Year Toggle */}
              <button
                onClick={() => setGroupByYear(!groupByYear)}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  groupByYear
                    ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                    : 'bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10'
                }`}
              >
                {groupByYear ? 'Grouped' : 'Ungrouped'}
              </button>
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-between pt-2 border-t border-white/5">
              <p className="text-xs text-gray-500">
                Showing {totalAwardees} {totalAwardees === 1 ? 'awardee' : 'awardees'}
              </p>
              {(searchQuery || yearFilter !== 'all' || categoryFilter !== 'all') && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setYearFilter('all');
                    setCategoryFilter('all');
                  }}
                  className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>
        </GlassCard>

        {/* Awardees List */}
        {totalAwardees === 0 ? (
          <GlassCard className="p-12 text-center" hover={false}>
            <svg
              className="w-16 h-16 mx-auto mb-4 text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-gray-400 text-sm mb-1">No awardees found</p>
            <p className="text-gray-600 text-xs">Try adjusting your filters</p>
          </GlassCard>
        ) : groupByYear ? (
          // Grouped by Year
          <div className="space-y-12 mb-12">
            {Object.entries(groupedAwardees).map(([year, awardeesList]) => (
              <div key={year}>
                <h2 className="text-xs font-semibold tracking-[0.3em] uppercase text-purple-400 mb-6 text-center">
                  {year} Awardees ({awardeesList.length})
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 landing-stagger">
                  {awardeesList.map((awardee, index) => (
                    <div
                      key={awardee.id}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <AwardeeCard awardee={awardee} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          // Ungrouped List
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12 landing-stagger">
            {filteredAndSortedAwardees.map((awardee, index) => (
              <div
                key={awardee.id}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <AwardeeCard awardee={awardee} />
              </div>
            ))}
          </div>
        )}

        {/* Nomination CTA */}
        <div className="text-center mb-12">
          <GlassCard className="inline-block px-8 py-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10">
                <svg className="h-6 w-6 text-violet-200" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M12 3v18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M3 12h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-white">Know Someone Deserving?</h3>
                <p className="text-sm text-gray-400">Nominations open during election period</p>
              </div>
            </div>
            <a 
              href="/login/student" 
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #8b5cf6, #d946ef)',
                boxShadow: '0 4px 20px rgba(139, 92, 246, 0.3)',
              }}
            >
              Nominate a Member
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </GlassCard>
        </div>
      </div>
    </LandingLayout>
  );
}
