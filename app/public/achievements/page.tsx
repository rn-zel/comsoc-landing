import { LandingLayout, PageHeader, GlassCard } from '@/components/landing';
import {
  Award,
  Code2,
  Globe,
  Handshake,
  Mic,
  Smartphone,
  Sprout,
  Trophy,
  Users,
  type LucideIcon,
  Zap,
} from 'lucide-react';

const achievements = [
  {
    id: 1,
    title: 'National IT Competition Champions',
    description: 'Won first place in the National IT Olympics, competing against 50+ universities nationwide.',
    date: 'November 2024',
    category: 'Competition',
    Icon: Trophy,
    stats: '1st Place',
    featured: true,
  },
  {
    id: 2,
    title: 'Best Student Organization Award',
    description: 'Recognized by the university as the most outstanding student organization for academic year 2023-2024.',
    date: 'June 2024',
    category: 'Recognition',
    Icon: Award,
    stats: 'University Award',
    featured: true,
  },
  {
    id: 3,
    title: 'Hackathon Victory',
    description: 'Secured the championship in the Regional Hackathon with an innovative smart campus solution.',
    date: 'August 2024',
    category: 'Competition',
    Icon: Code2,
    stats: 'Champion',
    featured: true,
  },
  {
    id: 4,
    title: 'Tech Talk Series Success',
    description: 'Successfully conducted 12 tech talk sessions with over 1,000 total attendees throughout the year.',
    date: '2024',
    category: 'Event',
    Icon: Mic,
    stats: '1,000+ Attendees',
    featured: false,
  },
  {
    id: 5,
    title: 'Community Outreach Program',
    description: 'Launched digital literacy program for senior citizens, reaching 200+ beneficiaries.',
    date: 'March 2024',
    category: 'Service',
    Icon: Users,
    stats: '200+ Beneficiaries',
    featured: false,
  },
  {
    id: 6,
    title: 'Partnership with Tech Giants',
    description: 'Established partnerships with leading tech companies for internship and training opportunities.',
    date: '2024',
    category: 'Partnership',
    Icon: Handshake,
    stats: '5+ Partners',
    featured: false,
  },
  {
    id: 7,
    title: 'Open Source Contribution',
    description: 'Members contributed to 20+ open source projects, earning recognition from the developer community.',
    date: '2024',
    category: 'Technical',
    Icon: Globe,
    stats: '20+ Projects',
    featured: false,
  },
  {
    id: 8,
    title: 'Mobile App Development',
    description: 'Developed and launched the official ComSoc mobile app with 500+ active users.',
    date: 'January 2024',
    category: 'Technical',
    Icon: Smartphone,
    stats: '500+ Users',
    featured: false,
  },
];

const FEATURED_ACCENT_GRADIENT = 'from-violet-500 to-fuchsia-500';

const milestones = [
  { year: '2015', event: 'ComSoc Founded', Icon: Sprout },
  { year: '2018', event: 'First National Award', Icon: Award },
  { year: '2020', event: 'Digital Transformation', Icon: Zap },
  { year: '2022', event: '500+ Members', Icon: Users },
  { year: '2024', event: 'Multiple Championships', Icon: Trophy },
];

function FeaturedCard({ achievement, index }: { achievement: typeof achievements[0]; index: number }) {
  const Icon = achievement.Icon as LucideIcon;
  return (
    <div 
      className="group"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <GlassCard className="h-full relative overflow-hidden">
        {/* Gradient border top */}
        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${FEATURED_ACCENT_GRADIENT}`} />
        
        {/* Background glow */}
        <div 
          className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${FEATURED_ACCENT_GRADIENT} opacity-15 blur-3xl group-hover:opacity-20 transition-opacity duration-500`}
        />

        <div className="relative p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div 
              className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${FEATURED_ACCENT_GRADIENT} flex items-center justify-center shadow-lg`}
            >
              <Icon className="h-7 w-7 text-white" strokeWidth={1.8} aria-hidden />
            </div>
            <div className="text-right">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold border border-violet-400/25 bg-violet-500/10 text-violet-100">
                {achievement.stats}
              </span>
            </div>
          </div>

          {/* Content */}
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-violet-200 transition-colors duration-300">
            {achievement.title}
          </h3>
          <p className="text-sm text-gray-400 mb-4 leading-relaxed">{achievement.description}</p>
          
          {/* Footer */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">{achievement.date}</span>
            <span className="text-[10px] font-semibold tracking-wider uppercase text-gray-600 bg-white/5 px-2 py-1 rounded">
              {achievement.category}
            </span>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

function AchievementCard({ achievement, index }: { achievement: typeof achievements[0]; index: number }) {
  const Icon = achievement.Icon as LucideIcon;
  return (
    <div 
      className="group"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <GlassCard className="h-full p-5">
        <div className="flex items-start gap-4">
          <div 
            className="w-12 h-12 rounded-xl border border-violet-400/15 bg-white/[0.04] flex items-center justify-center flex-shrink-0"
          >
            <Icon className="h-5 w-5 text-violet-200" strokeWidth={1.9} aria-hidden />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-white text-sm mb-1 truncate">{achievement.title}</h3>
            <p className="text-xs text-gray-500 line-clamp-2 mb-2">{achievement.description}</p>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-violet-200">
                {achievement.stats}
              </span>
              <span className="text-[10px] text-gray-600">• {achievement.date}</span>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

export default function AchievementsPage() {
  const featured = achievements.filter(a => a.featured);
  const others = achievements.filter(a => !a.featured);

  return (
    <LandingLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader 
          subtitle="Our Journey"
          title="Achievements"
          description="A showcase of milestones and accomplishments that define our organization's commitment to excellence and innovation."
        />

        {/* Featured Achievements */}
        <div className="mb-16">
          <h2 className="text-xs font-semibold tracking-[0.3em] uppercase text-violet-300 mb-6 text-center">
            Featured Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 landing-stagger">
            {featured.map((achievement, index) => (
              <FeaturedCard key={achievement.id} achievement={achievement} index={index} />
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-16">
          <h2 className="text-xs font-semibold tracking-[0.3em] uppercase text-violet-300 mb-8 text-center">
            Our Milestones
          </h2>
          <div className="relative">
            {/* Line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            
            <div className="flex flex-col md:flex-row md:justify-between gap-6 md:gap-4">
              {milestones.map((milestone, index) => (
                <div 
                  key={milestone.year} 
                  className="flex md:flex-col items-center md:items-center gap-4 md:gap-2"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-14 h-14 rounded-full border border-violet-400/20 bg-white/[0.04] flex items-center justify-center text-2xl shadow-lg shadow-black/30 z-10">
                    <milestone.Icon className="h-6 w-6 text-white" strokeWidth={1.8} aria-hidden />
                  </div>
                  <div className="md:text-center">
                    <p className="font-bold text-white">{milestone.year}</p>
                    <p className="text-xs text-gray-500">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Other Achievements */}
        <div className="mb-12">
          <h2 className="text-xs font-semibold tracking-[0.3em] uppercase text-violet-300 mb-6 text-center">
            More Achievements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 landing-stagger">
            {others.map((achievement, index) => (
              <AchievementCard key={achievement.id} achievement={achievement} index={index} />
            ))}
          </div>
        </div>

        {/* Stats Summary */}
        <div className="text-center">
          <GlassCard className="inline-block px-8 py-6">
            <div className="grid grid-cols-3 gap-8">
              <div>
                <p className="text-3xl font-bold text-violet-200">25+</p>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Awards Won</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-violet-200">50+</p>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Events Hosted</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-violet-200">10+</p>
                <p className="text-xs text-gray-500 uppercase tracking-wider">Years Strong</p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </LandingLayout>
  );
}

