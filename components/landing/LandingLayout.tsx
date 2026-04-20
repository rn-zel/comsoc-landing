import { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import AnimatedBackground from './AnimatedBackground';

interface LandingLayoutProps {
  children: ReactNode;
}

export default function LandingLayout({ children }: LandingLayoutProps) {
  return (
    <div className="landing-bg flex min-h-screen flex-col overflow-x-clip">
      <AnimatedBackground />
      <Navbar />
      <main className="relative z-10 flex-1 pb-8 pt-28 sm:pt-[7.5rem]">
        {children}
      </main>
      <Footer />
    </div>
  );
}

