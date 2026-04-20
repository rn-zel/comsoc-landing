'use client';

import { useMemo, useState } from 'react';
import { LandingLayout, PageHeader, GlassCard } from '@/components/landing';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
} from 'lucide-react';

// Placeholder events data (will be replaced with Facebook API integration)
const upcomingEvents = [
  {
    id: 1,
    title: 'Tech Talk: AI & Machine Learning',
    description: 'Join us for an exciting session about the latest trends in Artificial Intelligence and Machine Learning with industry experts.',
    date: 'January 25, 2026',
    time: '2:00 PM - 5:00 PM',
    location: 'PLP Auditorium',
    type: 'Tech Talk',
    image: null,
    attendees: 150,
    gradient: 'from-violet-500 to-fuchsia-500',
  },
  {
    id: 2,
    title: 'Hackathon 2026',
    description: '48-hour coding competition. Build innovative solutions, compete for prizes, and showcase your skills!',
    date: 'February 15-16, 2026',
    time: '8:00 AM onwards',
    location: 'Computer Laboratory',
    type: 'Competition',
    image: null,
    attendees: 80,
    gradient: 'from-violet-500 to-fuchsia-500',
  },
  {
    id: 3,
    title: 'General Assembly',
    description: 'Mandatory assembly for all ComSoc members. Important announcements and activity updates.',
    date: 'January 30, 2026',
    time: '1:00 PM - 3:00 PM',
    location: 'PLP Gymnasium',
    type: 'Assembly',
    image: null,
    attendees: 300,
    gradient: 'from-violet-500 to-fuchsia-500',
  },
];

const pastEvents = [
  {
    id: 4,
    title: 'Web Development Workshop',
    description: 'Hands-on workshop covering modern web development with React and Next.js.',
    date: 'December 10, 2025',
    type: 'Workshop',
    attendees: 45,
    photos: 24,
  },
  {
    id: 5,
    title: 'Christmas Party 2025',
    description: 'Annual Christmas celebration with games, gifts, and fellowship.',
    date: 'December 18, 2025',
    type: 'Social',
    attendees: 200,
    photos: 156,
  },
  {
    id: 6,
    title: 'Industry Visit: Tech Company',
    description: 'Educational trip to a leading tech company\'s headquarters.',
    date: 'November 25, 2025',
    type: 'Field Trip',
    attendees: 35,
    photos: 89,
  },
];

const newsItems = [
  {
    id: 1,
    title: 'ComSoc Wins National IT Competition',
    excerpt: 'Our team secured first place in the National IT Olympics, bringing pride to PLP!',
    date: '3 days ago',
    reactions: 245,
    comments: 32,
  },
  {
    id: 2,
    title: 'New Partnership Announcement',
    excerpt: 'We are excited to announce our new partnership with Tech Corp for internship opportunities.',
    date: '1 week ago',
    reactions: 189,
    comments: 18,
  },
  {
    id: 3,
    title: 'Membership Registration Open',
    excerpt: 'Registration for new members is now open! Join the largest IT organization in PLP.',
    date: '2 weeks ago',
    reactions: 312,
    comments: 45,
  },
];

type UpcomingEvent = (typeof upcomingEvents)[0];

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function dateKey(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function parseUpcomingEventDates(input: string): Date[] {
  // Supports:
  // - "January 25, 2026"
  // - "February 15-16, 2026"
  const clean = input.replace(/\s+/g, ' ').trim();
  const range = clean.match(/^([A-Za-z]+)\s+(\d{1,2})\s*-\s*(\d{1,2}),\s*(\d{4})$/);
  if (range) {
    const monthName = range[1]!;
    const startDay = Number(range[2]);
    const endDay = Number(range[3]);
    const year = Number(range[4]);
    const start = new Date(`${monthName} ${startDay}, ${year}`);
    if (Number.isNaN(start.getTime())) return [];
    const dates: Date[] = [];
    for (let day = startDay; day <= endDay; day += 1) {
      dates.push(new Date(start.getFullYear(), start.getMonth(), day));
    }
    return dates;
  }

  const single = new Date(clean);
  if (Number.isNaN(single.getTime())) return [];
  return [startOfDay(single)];
}

function formatMonthYear(d: Date) {
  return d.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
}

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function buildCalendarGrid(month: Date) {
  const year = month.getFullYear();
  const m = month.getMonth();
  const first = new Date(year, m, 1);
  const start = new Date(year, m, 1 - first.getDay()); // Sunday start
  const days: Date[] = [];
  for (let i = 0; i < 42; i += 1) {
    days.push(new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
  }
  return days;
}

function EventCard({ event, index }: { event: typeof upcomingEvents[0]; index: number }) {
  return (
    <div 
      className="group"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <GlassCard className="h-full relative overflow-hidden rounded-3xl p-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1">
        {/* Event type indicator */}
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r ${event.gradient} text-white`}>
          {event.type}
        </div>

        {/* Image placeholder */}
        <div 
          className={`h-40 bg-gradient-to-br ${event.gradient} opacity-20 relative`}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <CalendarDays className="h-14 w-14 text-white/35" strokeWidth={1.6} aria-hidden />
          </div>
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] to-transparent" />
        </div>

        <div className="p-5 -mt-8 relative">
          {/* Date badge */}
          <div className="inline-flex items-center gap-2 bg-[#0a0a0f] border border-white/10 rounded-lg px-3 py-2 mb-4">
            <CalendarDays className="h-4 w-4 text-violet-300" strokeWidth={2} aria-hidden />
            <span className="text-sm text-white font-medium">{event.date}</span>
          </div>

          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-violet-300 transition-colors">
            {event.title}
          </h3>
          <p className="text-sm text-gray-400 mb-4 line-clamp-2">{event.description}</p>

          {/* Details */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Clock className="h-4 w-4" strokeWidth={2} aria-hidden />
              {event.time}
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <MapPin className="h-4 w-4" strokeWidth={2} aria-hidden />
              {event.location}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-white/5">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 border-2 border-[#0a0a0f] flex items-center justify-center text-[8px] text-white font-bold">
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <span className="text-xs text-gray-500">{event.attendees} interested</span>
            </div>
            <button className="text-xs font-semibold text-violet-300 hover:text-violet-200 transition-colors">
              Learn More →
            </button>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

function NewsCard({ news, index }: { news: typeof newsItems[0]; index: number }) {
  return (
    <div 
      className="group"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <GlassCard className="p-5">
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold">CS</span>
          </div>
          
          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-white text-sm">PLP ComSoc</span>
              <svg className="w-4 h-4 text-violet-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-xs text-gray-500">• {news.date}</span>
            </div>

            {/* Content */}
            <h3 className="font-semibold text-white mb-1">{news.title}</h3>
            <p className="text-sm text-gray-400 mb-3">{news.excerpt}</p>

            {/* Reactions */}
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-violet-300 transition-colors">
                <span>👍</span> {news.reactions}
              </button>
              <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-violet-300 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                {news.comments} comments
              </button>
              <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-violet-300 transition-colors">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                Share
              </button>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

function PastEventCard({ event }: { event: typeof pastEvents[0] }) {
  return (
    <GlassCard className="p-4 flex items-center gap-4" hover={false}>
      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center flex-shrink-0">
        <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-white text-sm truncate">{event.title}</h4>
        <p className="text-xs text-gray-500">{event.date}</p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-xs text-gray-400">{event.photos} photos</p>
        <p className="text-xs text-gray-500">{event.attendees} attended</p>
      </div>
    </GlassCard>
  );
}

export default function EventsPage() {
  const eventDates = useMemo(() => {
    const entries: Array<{ key: string; date: Date; event: UpcomingEvent }> = [];
    upcomingEvents.forEach((ev) => {
      const dates = parseUpcomingEventDates(ev.date);
      dates.forEach((d) => {
        entries.push({ key: dateKey(d), date: d, event: ev });
      });
    });
    return entries;
  }, []);

  const eventsByDay = useMemo(() => {
    const map = new Map<string, UpcomingEvent[]>();
    eventDates.forEach(({ key, event }) => {
      const existing = map.get(key) ?? [];
      map.set(key, [...existing, event]);
    });
    return map;
  }, [eventDates]);

  const initialMonth = useMemo(() => {
    const first = eventDates[0]?.date ?? new Date();
    return new Date(first.getFullYear(), first.getMonth(), 1);
  }, [eventDates]);

  const [calendarMonth, setCalendarMonth] = useState<Date>(initialMonth);
  const [selectedDate, setSelectedDate] = useState<Date>(() => startOfDay(eventDates[0]?.date ?? new Date()));

  const days = useMemo(() => buildCalendarGrid(calendarMonth), [calendarMonth]);
  const selectedKey = dateKey(selectedDate);
  const selectedEvents = eventsByDay.get(selectedKey) ?? [];

  return (
    <LandingLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader 
          subtitle="Stay Updated"
          title="Events & News"
          description="Stay connected with the latest happenings, announcements, and upcoming activities from PLP Computer Society."
        />

        {/* Facebook Integration Notice */}
        <div className="mb-8">
          <GlassCard className="p-4 border-violet-500/20" hover={false}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-violet-600 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-sm text-white font-medium">Follow us on Facebook</p>
                <p className="text-xs text-gray-400">Get real-time updates and engage with our community</p>
              </div>
              <a 
                href="#" 
                className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-violet-600 hover:bg-violet-500 transition-colors"
              >
                Follow Page
              </a>
            </div>
          </GlassCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - Events */}
          <div className="lg:col-span-2">
            {/* Upcoming Events */}
            <div className="mb-12">
              <h2 className="text-xs font-semibold tracking-[0.3em] uppercase text-violet-300 mb-6">
                Upcoming Events
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 landing-stagger">
                {upcomingEvents.map((event, index) => (
                  <EventCard key={event.id} event={event} index={index} />
                ))}
              </div>
            </div>

            {/* Past Events */}
            <div>
              <h2 className="text-xs font-semibold tracking-[0.3em] uppercase text-gray-400 mb-6">
                Past Events
              </h2>
              <div className="space-y-3">
                {pastEvents.map((event) => (
                  <PastEventCard key={event.id} event={event} />
                ))}
              </div>
              <button className="w-full mt-4 py-3 text-sm text-gray-400 hover:text-white transition-colors">
                View All Past Events →
              </button>
            </div>
          </div>

          {/* Sidebar - News Feed */}
          <div>
            <h2 className="text-xs font-semibold tracking-[0.3em] uppercase text-violet-300 mb-6">
              Latest News
            </h2>
            <div className="space-y-4 landing-stagger">
              {newsItems.map((news, index) => (
                <NewsCard key={news.id} news={news} index={index} />
              ))}
            </div>

            {/* Real Calendar */}
            <div className="mt-8">
              <GlassCard className="p-5" hover={false}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-white flex items-center gap-2">
                    <CalendarDays className="h-5 w-5 text-violet-300" strokeWidth={2} aria-hidden />
                    Calendar
                  </h3>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70 hover:text-white hover:bg-white/[0.07] transition-colors"
                      onClick={() =>
                        setCalendarMonth((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1))
                      }
                      aria-label="Previous month"
                    >
                      <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden />
                    </button>
                    <button
                      type="button"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70 hover:text-white hover:bg-white/[0.07] transition-colors"
                      onClick={() =>
                        setCalendarMonth((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1))
                      }
                      aria-label="Next month"
                    >
                      <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden />
                    </button>
                  </div>
                </div>

                <p className="mt-2 text-sm text-white/80">{formatMonthYear(calendarMonth)}</p>

                <div className="mt-4 grid grid-cols-7 gap-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                    <div key={d} className="text-center">
                      {d}
                    </div>
                  ))}
                </div>

                <div className="mt-2 grid grid-cols-7 gap-1">
                  {days.map((d) => {
                    const inMonth = d.getMonth() === calendarMonth.getMonth();
                    const key = dateKey(d);
                    const hasEvent = (eventsByDay.get(key)?.length ?? 0) > 0;
                    const selected = isSameDay(d, selectedDate);

                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setSelectedDate(startOfDay(d))}
                        className={[
                          'relative inline-flex h-9 items-center justify-center rounded-xl border text-xs font-semibold transition-colors',
                          inMonth ? 'text-white/85' : 'text-white/35',
                          selected
                            ? 'border-violet-400/40 bg-violet-500/15 text-white'
                            : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:text-white',
                        ].join(' ')}
                        aria-label={`Select ${d.toDateString()}`}
                      >
                        {d.getDate()}
                        {hasEvent && (
                          <span
                            className={[
                              'absolute bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full',
                              selected ? 'bg-violet-300' : 'bg-violet-300/70',
                            ].join(' ')}
                            aria-hidden
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/55">
                      {selectedDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                    <span className="text-xs text-zinc-500">
                      {selectedEvents.length > 0 ? `${selectedEvents.length} event(s)` : 'No events'}
                    </span>
                  </div>

                  <div className="mt-3 space-y-3">
                    {selectedEvents.length === 0 ? (
                      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                        <p className="text-sm text-zinc-400">
                          No scheduled events for this day. Browse upcoming events to plan ahead.
                        </p>
                      </div>
                    ) : (
                      selectedEvents.map((ev) => (
                        <div
                          key={`${ev.id}-${selectedKey}`}
                          className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-white truncate">{ev.title}</p>
                              <p className="mt-1 text-xs text-zinc-500">{ev.time}</p>
                            </div>
                            <span className={`shrink-0 rounded-full bg-gradient-to-r ${ev.gradient} px-3 py-1 text-[10px] font-semibold text-white`}>
                              {ev.type}
                            </span>
                          </div>
                          <div className="mt-3 flex items-center gap-2 text-xs text-zinc-500">
                            <MapPin className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
                            <span className="truncate">{ev.location}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </LandingLayout>
  );
}

