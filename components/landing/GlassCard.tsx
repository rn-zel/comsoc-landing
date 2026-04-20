import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: 'blue' | 'purple' | 'cyan' | 'green' | 'orange' | 'rose' | 'indigo' | 'none';
}

export default function GlassCard({ 
  children, 
  className = '', 
  hover = true,
  gradient = 'none'
}: GlassCardProps) {
  const gradientStyles = {
    blue: 'hover:border-blue-500/30 hover:shadow-blue-500/10',
    purple: 'hover:border-purple-500/30 hover:shadow-purple-500/10',
    cyan: 'hover:border-cyan-500/30 hover:shadow-cyan-500/10',
    green: 'hover:border-green-500/30 hover:shadow-green-500/10',
    orange: 'hover:border-orange-500/30 hover:shadow-orange-500/10',
    rose: 'hover:border-rose-500/30 hover:shadow-rose-500/10',
    indigo: 'hover:border-indigo-500/30 hover:shadow-indigo-500/10',
    none: 'hover:border-white/20',
  };

  return (
    <div 
      className={`
        relative rounded-2xl overflow-hidden
        bg-white/[0.70] backdrop-blur-xl
        border border-black/[0.08]
        dark:bg-white/[0.03] dark:border-white/[0.08]
        ${hover ? `transition-all duration-400 hover:bg-white/[0.86] dark:hover:bg-white/[0.06] hover:-translate-y-1 hover:shadow-2xl ${gradientStyles[gradient]}` : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

