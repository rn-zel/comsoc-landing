interface PageHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  align?: 'left' | 'center';
}

export default function PageHeader({ 
  title, 
  subtitle, 
  description,
  align = 'center' 
}: PageHeaderProps) {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : ''}`}>
      {subtitle && (
        <p className="text-xs font-semibold tracking-[0.3em] uppercase text-blue-400 mb-3">
          {subtitle}
        </p>
      )}
      <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 glow-text">
        {title}
      </h1>
      {description && (
        <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

