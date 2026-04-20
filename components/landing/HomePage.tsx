'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';
import { BlurFade } from '@/components/ui/blur-fade';
import { BorderBeam } from '@/components/ui/border-beam';
import { BentoCard, BentoGrid } from '@/components/ui/bento-grid';
import { ShimmerButton } from '@/components/ui/shimmer-button';
import { cn } from '@/lib/utils';
import LandingLayout from './LandingLayout';
import GlassCard from './GlassCard';
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  History,
  IdCard,
  Lightbulb,
  ShieldCheck,
  UserCog,
  Vote,
  Wallet,
  type LucideIcon,
} from 'lucide-react';

const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 70, rotate: -1.6 },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { duration: 0.65, ease: easeOutExpo },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.06 },
  },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 44, rotate: -0.9, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.5, ease: easeOutExpo },
  },
};

function ScrambleS({ className }: { className?: string }) {
  const [char, setChar] = useState('S');

  useEffect(() => {
    const glyphs = 'S$#@%&*?=+ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let raf = 0;
    let intervalId = 0;
    let stopTimeout = 0;
    let running = false;

    const scrambleOnce = () => {
      if (running) return;
      running = true;

      let frame = 0;
      const tick = () => {
        frame += 1;
        if (frame % 2 === 0) {
          const idx = Math.floor(Math.random() * glyphs.length);
          setChar(glyphs[idx] ?? 'S');
        }
        raf = window.requestAnimationFrame(tick);
      };

      raf = window.requestAnimationFrame(tick);

      // Scramble briefly, then settle back to "S".
      stopTimeout = window.setTimeout(() => {
        if (raf) window.cancelAnimationFrame(raf);
        raf = 0;
        setChar('S');
        running = false;
      }, 350);
    };

    // Run immediately, then every 5 seconds.
    scrambleOnce();
    intervalId = window.setInterval(scrambleOnce, 5000);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      if (intervalId) window.clearInterval(intervalId);
      if (stopTimeout) window.clearTimeout(stopTimeout);
    };
  }, []);

  return <span className={className}>{char}</span>;
}

function eventBeamColors(toneClass: string): { colorFrom: string; colorTo: string } {
  const tone = toneClass.toLowerCase();
  if (tone.includes('blue')) return { colorFrom: '#38bdf8', colorTo: '#818cf8' };
  if (tone.includes('purple') || tone.includes('pink')) return { colorFrom: '#c084fc', colorTo: '#fb7185' };
  if (tone.includes('emerald') || tone.includes('green')) return { colorFrom: '#34d399', colorTo: '#22d3ee' };
  if (tone.includes('teal') || tone.includes('cyan')) return { colorFrom: '#22d3ee', colorTo: '#67e8f9' };
  return { colorFrom: '#38bdf8', colorTo: '#a78bfa' };
}

type StudentFeature = {
  Icon: LucideIcon;
  title: string;
  description: string;
  gradient?: string;
  /** Grid placement on `BentoGrid` (`md:grid-cols-2`, `xl:grid-cols-4`) */
  bentoClass: string;
  featured?: boolean;
};

const studentFeatures: StudentFeature[] = [
  {
    Icon: IdCard,
    title: 'Digital Membership Card',
    description: 'Access your digital ID card anytime with QR code for easy verification at events.',
    gradient: 'from-violet-500/28 to-transparent',
    bentoClass: 'md:col-span-2 md:row-span-2 xl:col-span-2 xl:row-span-2',
    featured: true,
  },
  {
    Icon: Vote,
    title: 'Vote in Elections',
    description: 'Participate in organization elections and help choose your leaders securely online.',
    bentoClass: 'md:col-span-2 xl:col-span-2',
  },
  {
    Icon: CalendarDays,
    title: 'Event Registration',
    description: 'Browse and register for upcoming events, workshops, and seminars with one click.',
    bentoClass: 'md:col-span-1 xl:col-span-1',
  },
  {
    Icon: Wallet,
    title: 'Budget Transparency',
    description: 'View how your membership fees are being used with complete financial transparency.',
    bentoClass: 'md:col-span-1 xl:col-span-1',
  },
  {
    Icon: History,
    title: 'Activity History',
    description: 'Track your participation history, attendance records, and membership status.',
    bentoClass: 'md:col-span-2 xl:col-span-2',
  },
  {
    Icon: UserCog,
    title: 'Profile Management',
    description: 'Update your personal information and manage your account settings easily.',
    bentoClass: 'md:col-span-2 xl:col-span-2',
  },
];

const highlights = [
  {
    title: 'Innovation Hub',
    description:
      'Weekly meetups where members build small projects together—web, mobile, and whatever we’re learning this month.',
    accent: 'from-purple-500/18 to-purple-500/6',
    icon: <Lightbulb className="w-5 h-5 text-violet-300" strokeWidth={1.8} aria-hidden />,
    gradient: 'cyan' as const,
    storyImage: '/comsoclogo.png',
    storyImageAlt: 'PLP Computer Society logo',
  },
  {
    title: 'Career Growth',
    description:
      'We share internship leads, help with portfolios, and run peer resume reviews—simple, practical support.',
    accent: 'from-purple-500/18 to-purple-500/6',
    icon: <BriefcaseBusiness className="w-5 h-5 text-violet-400" strokeWidth={1.8} aria-hidden />,
    gradient: 'purple' as const,
    storyImage: '/comsoclogo.png',
    storyImageAlt: 'PLP Computer Society logo',
  },
  {
    title: 'Skill Development',
    description:
      'Hands-on workshops where you leave with something finished—an app feature, a GitHub repo, or a new tool learned.',
    accent: 'from-purple-500/18 to-purple-500/6',
    icon: <GraduationCap className="w-5 h-5 text-violet-300" strokeWidth={1.8} aria-hidden />,
    gradient: 'green' as const,
    storyImage: '/comsoclogo.png',
    storyImageAlt: 'PLP Computer Society logo',
  },
];

const aboutMissionStoryImage = '/comsoclogo.png';
const aboutStatsStoryImage = '/comsoclogo.png';

const stats = [
  { value: '500+', label: 'Active Members' },
  { value: '50+', label: 'Events Yearly' },
  { value: '25+', label: 'Awards Won' },
  { value: '10+', label: 'Years Strong' },
];

/** Full-viewport slides: intro + 3 highlights + stats (vertical scroll drives horizontal translate). */
const ABOUT_STORY_SLIDE_COUNT = 5;
const ABOUT_STORY_TRAVEL_VW = (ABOUT_STORY_SLIDE_COUNT - 1) * 100;

/** One size for every chapter panel (bigger, consistent). */
const aboutChapterPanelClass =
  'relative mx-auto w-full max-w-6xl overflow-hidden rounded-3xl min-h-[26rem] h-[min(68dvh,44rem)] sm:min-h-[28rem] sm:h-[min(66dvh,48rem)] lg:min-h-[30rem] lg:h-[min(62dvh,52rem)]';

const previewEvents = [
  {
    tone: 'from-purple-500/18 to-purple-500/6 border-purple-500/20',
    tag: 'Tech Talk',
    tagClass: 'bg-purple-500/10 text-purple-200 border border-purple-500/20',
    date: 'Jan 25, 2026',
    title: 'AI & Machine Learning',
    description: 'A short talk with Q&A about what we’re building and learning this term.',
    image: '/comsoclogo.png',
    imageAlt: 'PLP Computer Society logo',
  },
  {
    tone: 'from-purple-500/18 to-purple-500/6 border-purple-500/20',
    tag: 'Competition',
    tagClass: 'bg-purple-500/10 text-purple-200 border border-purple-500/20',
    date: 'Feb 15–16, 2026',
    title: 'Hackathon 2026',
    description: 'A weekend build sprint. Teams ship a working project and present it at the end.',
    image: '/comsoclogo.png',
    imageAlt: 'PLP Computer Society logo',
  },
  {
    tone: 'from-purple-500/18 to-purple-500/6 border-purple-500/20',
    tag: 'Assembly',
    tagClass: 'bg-purple-500/10 text-purple-200 border border-purple-500/20',
    date: 'Jan 30, 2026',
    title: 'General Assembly',
    description: 'Officer updates, upcoming activities, and membership reminders for the semester.',
    image: '/comsoclogo.png',
    imageAlt: 'PLP Computer Society logo',
  },
];

function formatEventDateParts(input: string): { month: string; day: string; range?: string } {
  const clean = input.replace(',', '').trim();
  // Handles: "Jan 25 2026" and "Feb 15–16 2026"
  const match = clean.match(/^([A-Za-z]{3,})\s+(\d{1,2})(?:[–-](\d{1,2}))?\s+(\d{4})$/);
  if (!match) {
    return { month: clean.split(' ')[0] ?? '—', day: clean.split(' ')[1] ?? '—' };
  }
  const month = match[1] ?? '—';
  const startDay = match[2] ?? '—';
  const endDay = match[3];
  return endDay ? { month, day: startDay, range: endDay } : { month, day: startDay };
}

function SectionShell({
  children,
  className = '',
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div
      id={id}
      className={`relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}
    >
      <div
        className="pointer-events-none absolute -top-px left-4 right-4 h-px sm:left-6 sm:right-6 lg:left-8 lg:right-8"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(96, 165, 250, 0.35) 20%, rgba(167, 139, 250, 0.35) 80%, transparent)',
        }}
      />
      {children}
    </div>
  );
}

function LandingBlurFade({
  reduceMotion,
  children,
  className,
  delay = 0,
}: {
  reduceMotion: boolean | null;
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  if (reduceMotion) return <div className={className}>{children}</div>;
  return (
    <BlurFade
      inView
      once={false}
      direction="up"
      offset={18}
      blur="12px"
      duration={0.55}
      delay={delay}
      inViewMargin="-12% 0px -8% 0px"
      className={className}
    >
      {children}
    </BlurFade>
  );
}

function ShimmerRouteButton({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const router = useRouter();
  return (
    <ShimmerButton
      type="button"
      onClick={() => router.push(href)}
      borderRadius="12px"
      background="linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)"
      shimmerColor="rgba(255, 255, 255, 0.38)"
      shimmerDuration="3.5s"
      className={cn(
        'gap-2 px-8 py-3.5 text-sm font-semibold shadow-[0_8px_28px_rgba(59,130,246,0.32)] sm:py-4 sm:text-base',
        className
      )}
    >
      {children}
    </ShimmerButton>
  );
}

export default function HomePage() {
  const reduceMotion = useReducedMotion();
  const { once, margin, amount } = {
    once: false, // repeat scroll reveals
    margin: '-12% 0px -8% 0px',
    amount: 0.15,
  } as const;

  const heroRef = useRef<HTMLElement | null>(null);
  const aboutSectionRef = useRef<HTMLElement | null>(null);
  const aboutIntroRef = useRef<HTMLDivElement | null>(null);
  const aboutHorizRef = useRef<HTMLDivElement | null>(null);
  const eventsRef = useRef<HTMLElement | null>(null);

  /** Hero: layered scroll parallax + soft depth (theme: sky / violet glass). */
  const heroScroll = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroP = useSpring(heroScroll.scrollYProgress, {
    stiffness: 56,
    damping: 30,
    mass: 0.56,
  });
  const heroAmbientY = useTransform(heroP, [0, 1], [0, 48]);
  const heroAmbientScale = useTransform(heroP, [0, 1], [1, 1.14]);
  const heroAmbientOpacity = useTransform(heroP, [0, 0.45, 1], [1, 0.55, 0.18]);
  const heroLogoY = useTransform(heroP, [0, 1], [0, -22]);
  const heroLogoScale = useTransform(heroP, [0, 1], [1, 0.93]);
  const heroLogoRotateX = useTransform(heroP, [0, 1], [0, 7]);
  const heroHeadingY = useTransform(heroP, [0, 1], [0, -44]);
  const heroHeadingOpacity = useTransform(heroP, [0, 0.22, 0.55, 1], [1, 0.97, 0.82, 0.62]);
  const heroPortalsY = useTransform(heroP, [0, 1], [0, -62]);
  const heroPortalsOpacity = useTransform(heroP, [0, 0.18, 0.5, 1], [1, 0.96, 0.78, 0.52]);
  const heroHintOpacity = useTransform(heroP, [0, 0.1, 0.28], [1, 0.55, 0]);
  const heroHintY = useTransform(heroP, [0, 1], [0, 20]);
  const heroWashOpacity = useTransform(heroP, [0.18, 0.88], [0.08, 1]);
  const heroRimOpacity = useTransform(heroP, [0.2, 0.75], [0, 0.85]);
  const aboutPullY = useTransform(heroP, [0, 0.42, 1], [112, 36, 0]);
  const aboutPullScale = useTransform(heroP, [0, 0.4, 1], [0.962, 0.984, 1]);
  const aboutPullOpacity = useTransform(heroP, [0, 0.26, 0.72], [0.72, 0.9, 1]);

  /** Phase 1: full-viewport “grab & lift” title card (not part of horizontal chapters). */
  const aboutIntroScroll = useScroll({
    target: aboutIntroRef,
    offset: ['start start', 'end end'],
  });

  const introProgressSmooth = useSpring(aboutIntroScroll.scrollYProgress, {
    stiffness: 72,
    damping: 28,
    mass: 0.5,
  });
  const introCardY = useTransform(introProgressSmooth, [0, 0.26, 0.54, 0.8, 1], [38, 12, 0, -10, -42]);
  /** About intro: clearly shrinks as you scroll through the pinned phase. */
  const introCardScale = useTransform(introProgressSmooth, [0, 0.22, 0.48, 0.72, 1], [1, 0.96, 0.88, 0.82, 0.74]);
  const introCardRotateX = useTransform(introProgressSmooth, [0, 0.42, 0.76, 1], [0, 2.6, 5.2, 7.2]);
  /** Phase 2 (chapters): gets “pulled in” as the title shrinks. */
  const chaptersPullY = useTransform(introProgressSmooth, [0, 0.55, 1], [140, 56, 0]);
  const chaptersPullOpacity = useTransform(introProgressSmooth, [0, 0.28, 0.7, 1], [0, 0.35, 0.92, 1]);
  const chaptersPullScale = useTransform(introProgressSmooth, [0, 0.6, 1], [0.975, 0.992, 1]);

  const aboutStoryScroll = useScroll({
    target: aboutHorizRef,
    offset: ['start start', 'end end'],
  });

  const storyProgressSmooth = useSpring(aboutStoryScroll.scrollYProgress, {
    stiffness: 78,
    damping: 32,
    mass: 0.5,
  });

  const eventsScroll = useScroll({
    // Animate based on the Events section's scroll position.
    target: eventsRef,
    offset: ['start end', 'end start'],
  });

  const aboutStoryX = useTransform(storyProgressSmooth, [0, 1], ['0vw', `-${ABOUT_STORY_TRAVEL_VW}vw`]);

  const aboutStoryAmbientOpacity = useTransform(
    storyProgressSmooth,
    [0, 0.12, 0.55, 1],
    [0.12, 0.55, 0.45, 0.18]
  );

  const aboutStoryProgress = useTransform(storyProgressSmooth, [0, 1], [0, 1]);

  const eventsBgY = useTransform(eventsScroll.scrollYProgress, [0, 1], [-30, 90]);
  const eventsBgScale = useTransform(eventsScroll.scrollYProgress, [0, 1], [1.05, 0.98]);
  const eventsBgOpacity = useTransform(eventsScroll.scrollYProgress, [0, 0.35, 1], [0.0, 0.6, 0.15]);
  const eventsContentY = useTransform(eventsScroll.scrollYProgress, [0, 1], [28, 0]);
  const eventsContentRotate = useTransform(eventsScroll.scrollYProgress, [0, 1], [-1.4, 0]);

  const viewport = {
    once,
    margin,
    amount,
  } as const;

  /** One wheel “tick” down from the hero jumps to About (trackpad-friendly cooldown). */
  useEffect(() => {
    const heroEl = heroRef.current;
    const aboutEl = aboutSectionRef.current;
    if (!heroEl || !aboutEl) return;

    let cooldownUntil = 0;

    const onWheel = (e: WheelEvent) => {
      if (Date.now() < cooldownUntil) return;
      if (e.deltaY <= 0) return;

      const heroRect = heroEl.getBoundingClientRect();
      const aboutRect = aboutEl.getBoundingClientRect();

      const heroVisible =
        heroRect.bottom > window.innerHeight * 0.12 && heroRect.top < window.innerHeight * 0.92;
      const aboutNotYetAtTop = aboutRect.top > 40;

      if (!heroVisible || !aboutNotYetAtTop) return;

      e.preventDefault();
      cooldownUntil = Date.now() + 900;

      aboutEl.scrollIntoView({
        block: 'start',
        behavior: reduceMotion === true ? 'auto' : 'smooth',
      });
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => window.removeEventListener('wheel', onWheel);
  }, [reduceMotion]);

  return (
    <LandingLayout>
      {/* Hero — layered parallax on scroll, glass / sky–violet theme */}
      <section
        ref={heroRef}
        className="relative flex min-h-[88vh] flex-col items-center justify-center overflow-hidden px-4 pb-20 pt-16 [perspective:1400px] [perspective-origin:50%_28%] sm:min-h-[86vh] sm:py-24"
      >
        {!reduceMotion && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 flex items-start justify-center pt-[8vh]"
            style={{ y: heroAmbientY, scale: heroAmbientScale, opacity: heroAmbientOpacity }}
          >
            <div
              className="h-[min(85vh,820px)] w-[min(140vw,920px)] -translate-y-1/4 rounded-[50%] opacity-90 blur-3xl"
              style={{
                background:
                  'radial-gradient(ellipse 50% 42% at 50% 50%, rgba(56,189,248,0.16), transparent 62%), radial-gradient(ellipse 45% 40% at 70% 40%, rgba(139,92,246,0.14), transparent 58%)',
              }}
            />
            <div
              className="absolute top-1/3 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full opacity-50 blur-2xl sm:h-80 sm:w-80"
              style={{
                background: 'radial-gradient(circle, rgba(99,102,241,0.2) 0%, transparent 68%)',
              }}
            />
          </motion.div>
        )}

        <div className="relative z-[1] mx-auto w-full max-w-4xl text-center">
          <motion.div
            className="text-center"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: easeOutExpo }}
          >
            <motion.div
              className="relative mb-8 will-change-transform [transform-style:preserve-3d]"
              style={
                reduceMotion
                  ? undefined
                  : {
                      y: heroLogoY,
                      scale: heroLogoScale,
                      rotateX: heroLogoRotateX,
                    }
              }
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="h-32 w-32 animate-pulse-ring rounded-full sm:h-40 sm:w-40"
                  style={{
                    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.18) 0%, transparent 72%)',
                  }}
                />
              </div>
              <motion.div
                className="relative z-10 flex justify-center"
                initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
                animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.08, ease: easeOutExpo }}
              >
                <div className="relative">
                  <div
                    className="absolute -inset-4 rounded-3xl opacity-70"
                    style={{
                      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.45), rgba(139, 92, 246, 0.42))',
                      filter: 'blur(18px)',
                    }}
                  />
                  <Image
                    src="/comsoclogo.png"
                    alt="PLP Computer Society — ComSoc logo"
                    width={128}
                    height={128}
                    sizes="(max-width: 640px) 100px, 112px"
                    className="relative h-[100px] w-[100px] rounded-2xl object-contain shadow-[0_20px_50px_-12px_rgba(0,0,0,0.55)] ring-1 ring-white/10 sm:h-[112px] sm:w-[112px]"
                    priority
                  />
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className="will-change-transform"
              style={reduceMotion ? undefined : { y: heroHeadingY, opacity: heroHeadingOpacity }}
            >
              <motion.h1
                className="mb-2 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: easeOutExpo }}
              >
                Computer{' '}
                {reduceMotion ? (
                  <span className="landing-gradient-text">Society</span>
                ) : (
                  <span className="inline-flex origin-bottom [perspective:600px]">
                    {'Society'.split('').map((char, i) => (
                      <motion.span
                        key={`society-${char}-${i}`}
                        className="landing-gradient-text inline-block"
                        initial={{ opacity: 0, y: 28, rotateX: -55, filter: 'blur(6px)' }}
                        animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
                        transition={{
                          delay: 0.22 + i * 0.055,
                          duration: 0.62,
                          ease: easeOutExpo,
                        }}
                      >
                        {i === 0 ? <ScrambleS className="landing-gradient-text" /> : char}
                      </motion.span>
                    ))}
                  </span>
                )}
              </motion.h1>

              <motion.p
                className="mb-1 text-sm text-zinc-400 sm:text-base"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={reduceMotion ? undefined : { opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.45 }}
              >
                Pamantasan ng Lungsod ng Pasig
              </motion.p>
              <motion.p
                className="mb-10 text-xs text-zinc-500 sm:text-sm"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={reduceMotion ? undefined : { opacity: 1 }}
                transition={{ delay: 0.26, duration: 0.45 }}
              >
                Official IT Student Organization
              </motion.p>
            </motion.div>

            <motion.div
              className="mb-10 will-change-transform"
              style={reduceMotion ? undefined : { y: heroPortalsY, opacity: heroPortalsOpacity }}
            >
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-zinc-500 sm:text-xs">
                Choose your portal
              </p>
              <div className="mx-auto grid max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
              <Link
                href="/login/student"
                className="group relative overflow-hidden rounded-2xl p-5 text-left glass-card gradient-border shimmer-hover"
              >
                {!reduceMotion && (
                  <BorderBeam
                    size={90}
                    duration={11}
                    borderWidth={1}
                    colorFrom="#38bdf8"
                    colorTo="#818cf8"
                  />
                )}
                <div className="relative z-[1] flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        background: 'linear-gradient(135deg, #3b82f6, #60a5fa)',
                        boxShadow: '0 8px 24px rgba(59, 130, 246, 0.28)',
                      }}
                    >
                      <IdCard className="h-5 w-5 text-zinc-50" strokeWidth={1.8} aria-hidden />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-white sm:text-base">Student Portal</h3>
                      <p className="truncate text-[11px] text-zinc-500 sm:text-xs">Dashboard, events & membership</p>
                      <p className="mt-1 text-[10px] font-medium text-sky-300/85 sm:text-[11px]">Official student access</p>
                    </div>
                  </div>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-zinc-600 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-blue-400"
                    strokeWidth={2}
                    aria-hidden
                  />
                </div>
              </Link>

              <Link
                href="/login/admin"
                className="group relative overflow-hidden rounded-2xl p-5 text-left glass-card gradient-border shimmer-hover"
              >
                {!reduceMotion && (
                  <BorderBeam
                    size={90}
                    duration={13}
                    borderWidth={1}
                    colorFrom="#c084fc"
                    colorTo="#60a5fa"
                    reverse
                  />
                )}
                <div className="relative z-[1] flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        background: 'linear-gradient(135deg, #8b5cf6, #a78bfa)',
                        boxShadow: '0 8px 24px rgba(139, 92, 246, 0.28)',
                      }}
                    >
                      <ShieldCheck className="h-5 w-5 text-zinc-50" strokeWidth={1.8} aria-hidden />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-white sm:text-base">Admin Portal</h3>
                      <p className="truncate text-[11px] text-zinc-500 sm:text-xs">Operations & governance</p>
                      <p className="mt-1 text-[10px] font-medium text-violet-300/85 sm:text-[11px]">Secure management console</p>
                    </div>
                  </div>
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-zinc-600 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-violet-400"
                    strokeWidth={2}
                    aria-hidden
                  />
                </div>
              </Link>
              </div>
            </motion.div>

          <motion.div
            className="mt-2 will-change-transform"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={reduceMotion ? undefined : { opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            aria-hidden
            style={reduceMotion ? undefined : { opacity: heroHintOpacity, y: heroHintY }}
          >
            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, 6, 0] }
              }
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown
                className="mx-auto h-6 w-6 text-sky-500/70 dark:text-zinc-500"
                strokeWidth={2}
                aria-hidden
              />
            </motion.div>
            <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-zinc-500 dark:text-zinc-600">
              Scroll to explore
            </p>
          </motion.div>
        </motion.div>
        </div>

        {!reduceMotion && (
          <>
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-white/88 via-white/30 to-transparent dark:from-[#0a0a0f] dark:via-[#0a0a0f]/55 dark:to-transparent sm:h-52"
              style={{ opacity: heroWashOpacity }}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-px max-w-3xl bg-gradient-to-r from-transparent via-sky-400/35 to-transparent dark:via-sky-400/25"
              style={{ opacity: heroRimOpacity }}
            />
          </>
        )}
      </section>

      {/* About — tall scroll track; must not use section hidden→inView (IO fails on huge sections → stays opacity 0). */}
      <motion.section
        ref={aboutSectionRef}
        className="relative -mt-16 scroll-mt-28 pt-14 pb-20 sm:-mt-20 sm:scroll-mt-32 sm:pt-18 sm:pb-24 lg:-mt-24 lg:pt-22 lg:pb-28"
        initial="visible"
        variants={sectionVariants}
        aria-labelledby="about-heading"
        style={
          reduceMotion
            ? undefined
            : {
                y: aboutPullY,
                scale: aboutPullScale,
                opacity: aboutPullOpacity,
                transformOrigin: '50% 0%',
              }
        }
      >
        {!reduceMotion && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 z-0 h-32 bg-gradient-to-b from-white/36 via-white/12 to-transparent dark:from-white/[0.05] dark:via-white/[0.02]"
          />
        )}
        <SectionShell>
          <div className="pt-6 sm:pt-8">
            {reduceMotion && (
              <LandingBlurFade reduceMotion={reduceMotion} className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-sky-400/90 sm:text-xs">
                  About us
                </p>
                <h2
                  id="about-heading"
                  className="mb-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.55rem] lg:leading-tight"
                >
                  Empowering Future <span className="landing-gradient-text">Tech Leaders</span>
                </h2>
                <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                  The Computer Society of Pamantasan ng Lungsod ng Pasig fosters innovation, collaboration, and
                  excellence among IT students through programs, mentorship, and real-world opportunities.
                </p>
              </LandingBlurFade>
            )}

            {reduceMotion ? (
              <>
                <motion.div
                  className="mb-14 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6"
                  variants={staggerContainer}
                  initial="visible"
                  viewport={viewport}
                >
                  {highlights.map((item, idx) => (
                    <motion.div key={item.title} variants={staggerItem}>
                      <GlassCard
                        gradient={item.gradient}
                        className="group relative h-full overflow-hidden rounded-3xl p-6 sm:p-7 shimmer-hover"
                      >
                        <div
                          className="pointer-events-none absolute inset-0 opacity-70"
                          style={{
                            background:
                              'radial-gradient(circle at 20% 0%, rgba(255,255,255,0.12), transparent 55%), radial-gradient(circle at 70% 10%, rgba(255,255,255,0.06), transparent 60%)',
                          }}
                        />
                        <div
                          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                        />
                        <div className="relative z-[1] flex h-full flex-col">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-4">
                              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                                {item.icon}
                              </div>
                              <div className="pt-1">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/60">
                                  {String(idx + 1).padStart(2, '0')}
                                </p>
                                <h3 className="mt-2 text-lg font-semibold text-white">
                                  <span className="landing-gradient-text">{item.title}</span>
                                </h3>
                              </div>
                            </div>
                            <div className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                              <ChevronRight className="h-4 w-4 text-white/60" strokeWidth={2} aria-hidden />
                            </div>
                          </div>
                          <p className="mt-4 text-sm leading-relaxed text-zinc-400">{item.description}</p>
                          <div className="mt-auto pt-6">
                            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                          </div>
                        </div>
                      </GlassCard>
                    </motion.div>
                  ))}
                </motion.div>
                <motion.div
                  className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
                  variants={staggerContainer}
                  initial="visible"
                  viewport={viewport}
                >
                  {stats.map((stat) => (
                    <motion.div key={stat.label} variants={staggerItem}>
                      <GlassCard className="p-5 text-center sm:p-6" hover={false} gradient="purple">
                        <p className="text-2xl font-semibold tabular-nums tracking-tight landing-gradient-text sm:text-3xl">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500 sm:text-[11px]">
                          {stat.label}
                        </p>
                      </GlassCard>
                    </motion.div>
                  ))}
                </motion.div>
              </>
            ) : (
              <>
                {/* Phase 1 — About title “hero”: scroll-driven lift (separate from chapter track). */}
                <div
                  ref={aboutIntroRef}
                  className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-x-clip sm:max-w-none"
                  aria-label="About introduction"
                >
                  <div className="relative h-[min(142vh,1240px)] sm:h-[min(138vh,1200px)]">
                    <div className="about-story-sticky sticky z-20 flex items-center justify-center px-4 py-4 sm:px-8 sm:py-6">
                      <div className="mx-auto w-full max-w-3xl [perspective:1280px] [transform-style:preserve-3d]">
                        <motion.div
                          className="will-change-transform"
                          style={{
                            y: introCardY,
                            scale: introCardScale,
                            rotateX: introCardRotateX,
                            transformOrigin: '50% 42%',
                          }}
                        >
                          <div className="relative mx-auto w-full max-w-5xl px-4 text-center sm:px-8">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.38em] text-violet-500 dark:text-violet-300/95 sm:text-xs">
                              About us
                            </p>
                            <h2
                              id="about-heading"
                              className="mt-4 text-balance text-4xl font-bold leading-[1.06] tracking-tight text-slate-900 sm:mt-5 sm:text-5xl sm:leading-[1.05] lg:mt-6 lg:text-6xl lg:leading-[1.02] xl:text-7xl dark:text-white"
                            >
                              PLP Computer Society.
                              <span className="block text-2xl font-semibold tracking-tight text-slate-700 sm:text-3xl lg:text-4xl dark:text-zinc-200">
                                Built by students. Used by students.
                              </span>
                            </h2>
                            <p className="mx-auto mt-5 max-w-2xl text-pretty text-sm leading-relaxed text-slate-600 sm:mt-6 sm:text-base dark:text-zinc-400">
                              ComSoc is where PLP IT students meet, build, and organize. This site is our public hub
                              and portal—events, updates, membership, and the tools we use to run the org.
                            </p>
                            <motion.div
                              className="mt-8 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-gradient-to-r from-violet-500/[0.10] via-white/[0.05] to-violet-500/[0.10] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-700 shadow-[0_0_28px_-8px_rgba(139,92,246,0.28)] backdrop-blur-md sm:mt-10 sm:gap-2.5 sm:px-6 sm:py-3 sm:text-[11px] dark:border-white/15 dark:from-violet-500/12 dark:via-white/[0.04] dark:to-violet-500/12 dark:text-zinc-200 dark:shadow-[0_0_36px_-10px_rgba(139,92,246,0.32)]"
                              animate={{ y: [0, 2.5, 0] }}
                              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                            >
                              <span className="bg-gradient-to-r from-violet-700 to-violet-600 bg-clip-text text-transparent dark:from-violet-300 dark:to-violet-200">
                                About ComSoc
                              </span>
                              <span
                                className="select-none text-violet-400/60 dark:text-zinc-500"
                                aria-hidden
                              >
                                •
                              </span>
                              <span className="text-slate-600 dark:text-zinc-300">Scroll through the story</span>
                              <ArrowRight
                                className="h-3.5 w-3.5 shrink-0 text-violet-700 dark:text-violet-300"
                                strokeWidth={2.5}
                                aria-hidden
                              />
                            </motion.div>
                          </div>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Phase 2 — Horizontal chapters (starts after intro scroll space). */}
                <motion.div
                  ref={aboutHorizRef}
                  className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-x-clip sm:max-w-none"
                  aria-label="About ComSoc story chapters—scroll vertically to advance"
                  style={
                    reduceMotion
                      ? undefined
                      : {
                          y: chaptersPullY,
                          opacity: chaptersPullOpacity,
                          scale: chaptersPullScale,
                          transformOrigin: '50% 0%',
                        }
                  }
                >
                  <div className="relative h-[min(360vh,3200px)] sm:h-[340vh]">
                    <div className="about-story-sticky sticky z-20 flex flex-col overflow-hidden">
                      <motion.div
                        aria-hidden
                        className="pointer-events-none absolute left-1/2 top-[48%] h-[min(44rem,88vh)] w-[min(48rem,95vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-violet-500/22 to-violet-500/10 blur-3xl"
                        style={{ opacity: aboutStoryAmbientOpacity }}
                      />

                      <div className="relative z-10 min-h-0 flex-1">
                        <motion.div
                          className="flex h-full w-max items-stretch will-change-transform"
                          style={{ x: aboutStoryX }}
                        >
                        {/* Chapter 01 — mission + imagery */}
                        <div className="flex w-screen shrink-0 items-center justify-center self-stretch px-4 py-3 sm:px-8 sm:py-5">
                          <GlassCard
                            className={cn(aboutChapterPanelClass, 'flex flex-col lg:flex-row')}
                            hover={false}
                            gradient="cyan"
                          >
                            <BorderBeam
                              size={100}
                              duration={14}
                              borderWidth={1}
                              colorFrom="#22d3ee"
                              colorTo="#a78bfa"
                            />
                            <div className="relative min-h-[16rem] flex-1 lg:min-h-0 lg:max-w-[48%]">
                              <Image
                                src={aboutMissionStoryImage}
                                alt="Team collaborating around a laptop in a bright workspace"
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 45vw"
                                priority
                              />
                              <div
                                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/40 to-transparent lg:bg-gradient-to-r"
                                aria-hidden
                              />
                              <div className="absolute bottom-4 left-4 right-4 lg:bottom-8 lg:left-8 lg:right-auto lg:max-w-xs">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/70">
                                  Chapter 01
                                </p>
                                <p className="mt-1 text-lg font-semibold text-white sm:text-xl">Our mission</p>
                              </div>
                            </div>
                            <div className="relative z-[1] flex flex-1 flex-col justify-center p-7 sm:p-9 lg:max-w-[52%] lg:p-10">
                              <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
                                Who we <span className="landing-gradient-text">are</span>
                              </h3>
                              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base lg:text-lg">
                                We are the official IT student organization at PLP—building community through code,
                                leadership, and shared curiosity about what comes next in tech.
                              </p>
                              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3 sm:p-4">
                                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/10">
                                  <Image
                                    src="/comsoclogo.png"
                                    alt="ComSoc logo"
                                    fill
                                    className="object-contain p-1"
                                    sizes="56px"
                                  />
                                </div>
                                <p className="text-left text-xs leading-relaxed text-zinc-500 sm:text-sm">
                                  ComSoc exists so every IT student can find belonging, build skills, and lead with
                                  confidence.
                                </p>
                              </div>
                            </div>
                          </GlassCard>
                        </div>

                        {highlights.map((item, idx) => (
                          <div
                            key={item.title}
                            className="flex w-screen shrink-0 items-center justify-center self-stretch px-4 py-3 sm:px-8 sm:py-5"
                          >
                            <GlassCard
                              gradient={item.gradient}
                              className={cn(
                                aboutChapterPanelClass,
                                'group flex flex-col overflow-hidden shimmer-hover lg:flex-row-reverse'
                              )}
                            >
                              <div
                                className="pointer-events-none absolute inset-0 opacity-70"
                                style={{
                                  background:
                                    'radial-gradient(circle at 20% 0%, rgba(255,255,255,0.12), transparent 55%), radial-gradient(circle at 70% 10%, rgba(255,255,255,0.06), transparent 60%)',
                                }}
                              />
                              <div
                                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                              />
                              <BorderBeam
                                size={110}
                                duration={12}
                                borderWidth={1}
                                colorFrom="#a78bfa"
                                colorTo="#c084fc"
                                className="opacity-60"
                              />

                              <div className="relative min-h-[16rem] flex-1 lg:min-h-0 lg:max-w-[50%]">
                                <Image
                                  src={item.storyImage}
                                  alt={item.storyImageAlt}
                                  fill
                                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                                  sizes="(max-width: 1024px) 100vw, 48vw"
                                />
                                <div
                                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent lg:bg-gradient-to-l lg:from-[#0a0a0f] lg:via-transparent lg:to-transparent"
                                  aria-hidden
                                />
                                <div className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-black/30 backdrop-blur-md">
                                  {item.icon}
                                </div>
                              </div>

                              <div className="relative z-[1] flex flex-1 flex-col justify-center p-7 sm:p-9 lg:max-w-[50%] lg:p-10">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/50 sm:text-[11px]">
                                  Chapter {String(idx + 2).padStart(2, '0')}
                                </p>
                                <h3 className="mt-2 text-2xl font-semibold text-white sm:text-3xl lg:text-4xl">
                                  <span className="landing-gradient-text">{item.title}</span>
                                </h3>
                                <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base lg:text-lg">
                                  {item.description}
                                </p>
                                <div className="mt-6 h-px w-full bg-gradient-to-r from-violet-400/30 via-white/15 to-violet-400/25" />
                              </div>
                            </GlassCard>
                          </div>
                        ))}

                        {/* Chapter 05 — stats first; chapter badge top-right; image as side / bottom accent */}
                        <div className="flex w-screen shrink-0 items-center justify-center self-stretch px-4 py-3 sm:px-8 sm:py-5">
                          <div className="mx-auto w-full max-w-6xl">
                            <GlassCard
                              className={cn(aboutChapterPanelClass, 'flex flex-col p-0')}
                              hover={false}
                              gradient="purple"
                            >
                              <BorderBeam
                                size={120}
                                duration={13}
                                borderWidth={1}
                                colorFrom="#a78bfa"
                                colorTo="#c084fc"
                              />
                              {/* Chapter label — top-right (distinct from Ch.01 bottom-left on image) */}
                              <div className="pointer-events-none absolute right-3 top-3 z-20 sm:right-5 sm:top-4">
                                <div className="rounded-full border border-white/15 bg-black/45 px-3 py-1.5 text-right shadow-lg backdrop-blur-md sm:px-4 sm:py-2">
                                  <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-violet-300/90">
                                    Chapter {String(ABOUT_STORY_SLIDE_COUNT).padStart(2, '0')}
                                  </p>
                                  <p className="mt-0.5 text-[10px] font-medium text-zinc-400">Impact snapshot</p>
                                </div>
                              </div>

                              <div className="grid h-full min-h-0 flex-1 grid-cols-1 gap-0 lg:grid-cols-12">
                                <div className="relative z-[1] flex min-h-0 flex-col justify-center p-6 pt-14 sm:p-8 sm:pt-16 lg:col-span-7 lg:p-9 lg:pt-9">
                                  <h3 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
                                    By the <span className="landing-gradient-text">numbers</span>
                                  </h3>
                                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-500 sm:text-base lg:text-lg">
                                    A quick look at the scale of our community—members, events, recognition, and years
                                    of continuity.
                                  </p>
                                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-2">
                                    {stats.map((stat) => (
                                      <div
                                        key={stat.label}
                                        className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-center transition-colors hover:bg-white/[0.07] sm:p-5"
                                      >
                                        <p className="text-2xl font-semibold tabular-nums tracking-tight landing-gradient-text sm:text-3xl">
                                          {stat.value}
                                        </p>
                                        <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-zinc-500 sm:text-[11px]">
                                          {stat.label}
                                        </p>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <div className="relative min-h-[16rem] w-full lg:col-span-5 lg:h-full lg:min-h-0">
                                  <Image
                                    src={aboutStatsStoryImage}
                                    alt="Abstract technology and innovation themed workspace"
                                    fill
                                    className="object-cover lg:rounded-r-3xl"
                                    sizes="(max-width: 1024px) 100vw, 38vw"
                                  />
                                  <div
                                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent lg:bg-gradient-to-l lg:from-[#0a0a0f] lg:via-[#0a0a0f]/25 lg:to-transparent"
                                    aria-hidden
                                  />
                                </div>
                              </div>
                            </GlassCard>
                          </div>
                        </div>
                      </motion.div>
                      </div>

                      <div className="pointer-events-none absolute bottom-3 left-0 right-0 z-20 flex flex-col items-center gap-2 px-6 sm:bottom-4">
                        <div className="h-1 w-full max-w-md overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-sky-400 to-violet-400"
                            style={{ scaleX: aboutStoryProgress }}
                          />
                        </div>
                        <p className="text-[10px] uppercase tracking-widest text-zinc-600">
                          {ABOUT_STORY_SLIDE_COUNT} chapters · keep scrolling
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </div>
        </SectionShell>
      </motion.section>

      {/* Features */}
      <motion.section
        className="py-20 sm:py-24 lg:py-28"
        initial={reduceMotion ? 'visible' : 'hidden'}
        whileInView={reduceMotion ? undefined : 'visible'}
        viewport={reduceMotion ? undefined : viewport}
        variants={sectionVariants}
      >
        <SectionShell>
          <div className="pt-10">
            <LandingBlurFade reduceMotion={reduceMotion} delay={0.06} className="mx-auto mb-14 max-w-2xl text-center">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-violet-400/90 sm:text-xs">
                Student portal
              </p>
              <h2 className="mb-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
                Everything in one place
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                Stay connected with membership tools, transparent finances, voting, and events—built for how student
                orgs actually operate.
              </p>
            </LandingBlurFade>

            <motion.div
              variants={staggerContainer}
              initial={reduceMotion ? 'visible' : 'hidden'}
              whileInView={reduceMotion ? undefined : 'visible'}
              viewport={reduceMotion ? undefined : viewport}
            >
              <BentoGrid className="gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-4 xl:gap-5">
                {studentFeatures.map((feature) => (
                  <motion.div
                    key={feature.title}
                    variants={staggerItem}
                    className={cn('min-h-0', feature.bentoClass)}
                  >
                    <div
                      className={cn(
                        'relative h-full min-h-[12rem] overflow-hidden rounded-3xl',
                        feature.featured && 'min-h-[15rem] sm:min-h-[17rem]'
                      )}
                    >
                      {feature.featured && !reduceMotion && (
                        <BorderBeam
                          className="rounded-3xl"
                          size={110}
                          duration={18}
                          borderWidth={1}
                          colorFrom="rgba(167,139,250,0.55)"
                          colorTo="rgba(192,132,252,0.45)"
                        />
                      )}
                      <BentoCard
                        name={feature.title}
                        className="h-full min-h-full rounded-3xl"
                        Icon={feature.Icon}
                        description={feature.description}
                        href="/login/student"
                        cta="Open student portal"
                        background={
                          <>
                            {feature.featured ? (
                              <>
                                <div
                                  className={cn(
                                    'absolute inset-0 bg-gradient-to-br opacity-[0.22]',
                                    feature.gradient ?? 'from-violet-500 to-fuchsia-500'
                                  )}
                                />
                                <div
                                  className="absolute inset-0 opacity-45"
                                  style={{
                                    background:
                                      'radial-gradient(ellipse 55% 45% at 15% 15%, rgba(167,139,250,0.14), transparent 62%), radial-gradient(ellipse 48% 40% at 85% 0%, rgba(192,132,252,0.10), transparent 58%), radial-gradient(ellipse 55% 55% at 70% 85%, rgba(139,92,246,0.08), transparent 62%)',
                                  }}
                                />
                              </>
                            ) : (
                              <>
                                {/* Neutral (no color accents) */}
                                <div
                                  className="absolute inset-0 opacity-70"
                                  style={{
                                    background:
                                      'radial-gradient(ellipse 80% 55% at 20% 0%, rgba(255,255,255,0.10), transparent 55%), radial-gradient(ellipse 70% 55% at 80% 20%, rgba(255,255,255,0.06), transparent 60%)',
                                  }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] via-transparent to-black/20 dark:from-white/[0.02] dark:to-black/30" />
                              </>
                            )}
                            <div className="absolute inset-0">
                              <Image
                                src="/comsoclogo.png"
                                alt=""
                                fill
                                sizes="(max-width: 640px) 80vw, 520px"
                                className={cn(
                                  'object-contain opacity-[0.08] grayscale',
                                  'translate-x-14 translate-y-8 scale-[1.65]',
                                  'blur-[0.2px]'
                                )}
                                aria-hidden
                              />
                            </div>
                          </>
                        }
                      />
                    </div>
                  </motion.div>
                ))}
              </BentoGrid>
            </motion.div>

            <motion.div
              className="mt-14 flex justify-center"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={reduceMotion ? undefined : viewport}
              transition={{ duration: 0.5, ease: easeOutExpo }}
            >
              {reduceMotion ? (
                <Link
                  href="/login/student"
                  className="inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-sm font-semibold text-zinc-50 transition-transform duration-300 hover:scale-[1.02] sm:py-4 sm:text-base"
                  style={{
                    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                    boxShadow: '0 8px 28px rgba(59, 130, 246, 0.32)',
                  }}
                >
                  Student portal
                  <ArrowRight className="h-5 w-5" strokeWidth={2} aria-hidden />
                </Link>
              ) : (
                <ShimmerRouteButton href="/login/student" className="inline-flex hover:scale-[1.02]">
                  Student portal
                  <ArrowRight className="h-5 w-5" strokeWidth={2} aria-hidden />
                </ShimmerRouteButton>
              )}
            </motion.div>
          </div>
        </SectionShell>
      </motion.section>

      {/* Events preview */}
      <motion.section
        className="py-20 sm:py-24 lg:py-28"
        initial={reduceMotion ? 'visible' : 'hidden'}
        whileInView={reduceMotion ? undefined : 'visible'}
        viewport={reduceMotion ? undefined : viewport}
        variants={sectionVariants}
        ref={eventsRef}
      >
        <SectionShell>
          {!reduceMotion && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-0 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-emerald-500/25 to-sky-500/10 blur-3xl"
              style={{
                y: eventsBgY,
                scale: eventsBgScale,
                opacity: eventsBgOpacity,
              }}
            />
          )}

          <motion.div
            className="pt-10"
            style={{
              y: reduceMotion ? 0 : eventsContentY,
              rotate: reduceMotion ? 0 : eventsContentRotate,
              transformOrigin: '50% 0%',
            }}
          >
            <div className="mb-10 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
              <LandingBlurFade reduceMotion={reduceMotion} delay={0.04} className="min-w-0 flex-1">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-emerald-400/90 sm:text-xs">
                  Calendar
                </p>
                <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Upcoming <span className="landing-gradient-text">highlights</span>
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">
                  Mark your dates—workshops, competitions, and assemblies for the academic year.
                </p>
              </LandingBlurFade>
              <LandingBlurFade reduceMotion={reduceMotion} delay={0.12} className="shrink-0 sm:self-end">
                <Link
                  href="/public/events"
                  className={cn(
                    'inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-zinc-50',
                    'transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300/35 hover:bg-emerald-500/10',
                    'shadow-[0_10px_30px_-18px_rgba(16,185,129,0.35)]'
                  )}
                >
                  Full schedule
                  <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden />
                </Link>
              </LandingBlurFade>
            </div>

            <motion.div
              className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6"
              variants={staggerContainer}
              initial={reduceMotion ? 'visible' : 'hidden'}
              whileInView={reduceMotion ? undefined : 'visible'}
              viewport={reduceMotion ? undefined : viewport}
            >
              {previewEvents.map((event, idx) => {
                const beam = eventBeamColors(event.tone);
                const ordinal = String(idx + 1).padStart(2, '0');
                const dateParts = formatEventDateParts(event.date);

                return (
                  <motion.div key={event.title} variants={staggerItem}>
                    <Link href="/public/events" aria-label={`View ${event.title} details`} className="block">
                      <GlassCard
                        gradient="green"
                        className="group relative overflow-hidden rounded-3xl p-0 shimmer-hover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
                      >
                        {!reduceMotion && (
                          <BorderBeam
                            size={95}
                            duration={10}
                            borderWidth={1}
                            colorFrom={beam.colorFrom}
                            colorTo={beam.colorTo}
                            className="pointer-events-none opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                          />
                        )}

                        {/* Top gradient panel */}
                        <div
                          className={`relative border-b bg-gradient-to-br ${event.tone} p-5 backdrop-blur-sm`}
                        >
                          <div className="pointer-events-none absolute inset-0">
                            <Image
                              src={event.image}
                              alt={event.imageAlt}
                              fill
                              sizes="(max-width: 768px) 100vw, 420px"
                              className="object-cover opacity-55"
                              priority={false}
                            />
                            <div
                              className={cn(
                                'absolute inset-0',
                                'bg-gradient-to-br from-[#0a0a0f]/55 via-[#0a0a0f]/20 to-transparent'
                              )}
                              aria-hidden
                            />
                          </div>
                          <div
                            className="pointer-events-none absolute inset-0 opacity-70"
                            style={{
                              background:
                                'radial-gradient(circle at 20% 0%, rgba(255,255,255,0.14), transparent 55%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.07), transparent 60%)',
                            }}
                          />

                          <div className="relative z-[1] flex items-end justify-between gap-4">
                            <motion.div
                              whileHover={reduceMotion ? undefined : { scale: 1.04, rotate: -0.6 }}
                              transition={{ duration: 0.65, ease: easeOutExpo }}
                              className="relative inline-flex h-16 w-16 flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/12 bg-white/[0.06] shadow-[0_16px_40px_-26px_rgba(0,0,0,0.75)]"
                              aria-hidden
                            >
                              <div
                                className="pointer-events-none absolute inset-0 opacity-90"
                                style={{
                                  background:
                                    'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.16), transparent 60%), radial-gradient(circle at 80% 0%, rgba(34,211,238,0.14), transparent 55%), radial-gradient(circle at 20% 90%, rgba(16,185,129,0.12), transparent 60%)',
                                }}
                              />
                              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/70">
                                {dateParts.month}
                              </p>
                              <div className="mt-0.5 flex items-baseline gap-1">
                                <p className="text-2xl font-semibold tabular-nums tracking-tight text-white">
                                  {dateParts.day}
                                </p>
                                {dateParts.range && (
                                  <p className="text-xs font-semibold tabular-nums text-white/70">–{dateParts.range}</p>
                                )}
                              </div>
                            </motion.div>

                            <div className="flex flex-col items-end">
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold sm:text-[11px] ${event.tagClass}`}
                              >
                                {event.tag}
                              </span>
                              <span className="mt-2 text-[11px] font-medium text-white/70">{event.date}</span>
                            </div>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="relative z-[1] p-5 sm:p-6">
                          <div
                            aria-hidden
                            className="pointer-events-none absolute left-0 top-0 h-full w-px bg-gradient-to-b from-emerald-400/0 via-emerald-400/25 to-emerald-400/0"
                          />
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/60">
                                {ordinal}
                              </p>
                              <h3 className="mt-2 text-lg font-semibold text-white">{event.title}</h3>
                            </div>

                            <div className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]">
                              <ChevronRight className="h-4 w-4 text-white/60 transition-colors group-hover:text-white/90" strokeWidth={2} aria-hidden />
                            </div>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-zinc-400 transition-colors group-hover:text-zinc-300">
                            {event.description}
                          </p>

                          <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
                        </div>
                      </GlassCard>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </SectionShell>
      </motion.section>

      {/* Final CTA */}
      <motion.section
        className="pb-24 pt-6 sm:pb-28"
        initial={reduceMotion ? 'visible' : 'hidden'}
        whileInView={reduceMotion ? undefined : 'visible'}
        viewport={reduceMotion ? undefined : viewport}
        variants={sectionVariants}
      >
        <SectionShell>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            viewport={reduceMotion ? undefined : viewport}
            transition={{ duration: 0.55, ease: easeOutExpo }}
          >
            <GlassCard className="relative overflow-hidden px-6 py-12 text-center sm:px-12 sm:py-14 lg:py-16" hover={false}>
              <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-gradient-to-br from-blue-500/25 to-transparent blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-br from-violet-500/25 to-transparent blur-3xl" />
              {!reduceMotion && (
                <BorderBeam
                  size={140}
                  duration={16}
                  borderWidth={1}
                  colorFrom="#22d3ee"
                  colorTo="#c084fc"
                  delay={1}
                />
              )}

              <LandingBlurFade reduceMotion={reduceMotion} className="relative z-10 mx-auto max-w-2xl">
                <h2 className="mb-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Ready to join <span className="landing-gradient-text">ComSoc</span>?
                </h2>
                <p className="mb-10 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Be part of a focused, welcoming tech community—access events, leadership tracks, and resources built
                  for PLP IT students.
                </p>
                <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
                  {reduceMotion ? (
                    <Link
                      href="/login/student"
                      className="inline-flex items-center justify-center gap-2 rounded-xl px-8 py-3.5 text-sm font-semibold text-zinc-50 transition-transform duration-300 hover:scale-[1.02] sm:text-base"
                      style={{
                        background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                        boxShadow: '0 8px 28px rgba(59, 130, 246, 0.32)',
                      }}
                    >
                      Register now
                      <ArrowRight className="h-5 w-5" strokeWidth={2} aria-hidden />
                    </Link>
                  ) : (
                    <ShimmerRouteButton href="/login/student" className="w-full justify-center sm:w-auto sm:justify-center hover:scale-[1.02]">
                      Register now
                      <ArrowRight className="h-5 w-5" strokeWidth={2} aria-hidden />
                    </ShimmerRouteButton>
                  )}
                  <Link
                    href="/public/officers"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-black/10 bg-white/[0.55] px-8 py-3.5 text-sm font-semibold text-zinc-700 transition-all hover:border-black/20 hover:bg-white/[0.75] hover:text-zinc-900 dark:border-white/15 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:border-white/25 dark:hover:bg-white/[0.08] dark:hover:text-white sm:text-base"
                  >
                    Meet the officers
                  </Link>
                </div>
              </LandingBlurFade>
            </GlassCard>
          </motion.div>
        </SectionShell>
      </motion.section>
    </LandingLayout>
  );
}
