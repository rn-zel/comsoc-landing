'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/public/officers', label: 'Officers' },
  { href: '/public/awardees', label: 'Awardees' },
  { href: '/public/achievements', label: 'Achievements' },
  { href: '/public/events', label: 'Events' },
  { href: '/public/budget', label: 'Budget' },
  { href: '/public/donate', label: 'Donate' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className="fixed inset-x-0 top-3 z-50 sm:top-4">
        <div className="mx-auto w-[min(1180px,calc(100%-1rem))] sm:w-[min(1240px,calc(100%-2rem))]">
          <div
            className={`relative flex items-center justify-between rounded-2xl border px-3 transition-all duration-500 sm:px-4 ${
              isScrolled ? 'h-16' : 'h-[4.5rem]'
            }`}
            style={{
              background: isScrolled ? 'var(--landing-nav-bg)' : 'transparent',
              borderColor: isScrolled ? 'var(--landing-nav-border)' : 'transparent',
              backdropFilter: isScrolled ? 'blur(18px) saturate(160%)' : 'none',
              WebkitBackdropFilter: isScrolled ? 'blur(18px) saturate(160%)' : 'none',
              boxShadow: isScrolled ? 'var(--landing-nav-shadow-strong)' : 'none',
            }}
          >
            <Link href="/" className="relative flex items-center gap-3 group">
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-xl opacity-50 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.4), rgba(139, 92, 246, 0.4))',
                    filter: 'blur(10px)',
                  }}
                />
                <Image
                  src="/comsoclogo.png"
                  alt="ComSoc Logo"
                  width={42}
                  height={42}
                  className="relative rounded-xl"
                />
              </div>
              <div className="hidden sm:block">
                <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white">ComSoc</span>
                <span className="block text-[10px] uppercase tracking-widest text-gray-500 dark:text-gray-400">PLP Computer Society</span>
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? 'text-zinc-900 dark:text-white'
                        : 'text-gray-500 hover:text-zinc-900 dark:text-gray-400 dark:hover:text-white'
                    }`}
                  >
                    <span
                      className={`absolute inset-0 rounded-lg transition-opacity duration-300 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{
                        background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.18), rgba(139, 92, 246, 0.18))',
                        border: '1px solid rgba(99, 179, 237, 0.24)',
                      }}
                    />
                    <span className="relative">{link.label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <AnimatedThemeToggler />
              <Link
                href="/login"
                className="group relative overflow-hidden rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:scale-[1.03]"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                  boxShadow: '0 4px 20px rgba(59, 130, 246, 0.3)',
                }}
              >
                <span className="relative z-10 text-zinc-50">Login</span>
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
                  }}
                />
              </Link>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <AnimatedThemeToggler />
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="relative p-2 text-gray-400 transition-colors hover:text-white"
                aria-expanded={isMenuOpen}
                aria-controls="landing-mobile-menu"
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6" strokeWidth={2} aria-hidden />
                ) : (
                  <Menu className="h-6 w-6" strokeWidth={2} aria-hidden />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          isMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div className="absolute inset-0 bg-black/60" onClick={() => setIsMenuOpen(false)} />
        <div
          id="landing-mobile-menu"
          className={`absolute left-4 right-4 rounded-2xl overflow-hidden transition-all duration-300 ${
            isMenuOpen ? 'translate-y-0' : '-translate-y-4'
          }`}
          style={{
            top: '5.4rem',
            background: 'rgba(15, 15, 20, 0.94)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <div className="space-y-1 p-4">
            {navLinks.map((link, i) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-zinc-50'
                      : 'text-gray-400 hover:bg-white/5 hover:text-zinc-50'
                  }`}
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="border-t border-white/10 pt-3">
              <Link
                href="/login"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold text-zinc-50"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                }}
              >
                Login Portal
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

