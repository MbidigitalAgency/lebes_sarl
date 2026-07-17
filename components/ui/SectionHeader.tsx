interface SectionHeaderProps {
  subtitle?: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
  small?: boolean;
}

export default function SectionHeader({ 
  subtitle, 
  title, 
  description, 
  centered = true,
  light = false,
  small = false 
}: SectionHeaderProps) {
  return (
    <div className={`${centered ? 'text-center' : 'text-left'} mb-12 ${small ? 'md:mb-16' : 'md:mb-20'}`}>
      {/* Subtitle with decorative dots */}
      {subtitle && (
        <div className="inline-flex items-center gap-2 mb-4">
          <span className={`w-1.5 h-1.5 rounded-full ${light ? 'bg-sky-400' : 'bg-sky-500'} animate-pulse`} />
          <span className={`text-sm font-medium tracking-wider uppercase ${light ? 'text-white/80' : 'text-gray-500'}`}>
            {subtitle}
          </span>
          <span className={`w-1.5 h-1.5 rounded-full ${light ? 'bg-sky-400' : 'bg-sky-500'} animate-pulse`} />
        </div>
      )}

      {/* Main Title with gradient option */}
      <h2 className={`
        font-bold 
        ${small ? 'text-2xl md:text-3xl' : 'text-3xl md:text-4xl lg:text-5xl'}
        ${light ? 'text-white' : 'text-navy'}
        mb-4
      `}>
        {title}
      </h2>

      {/* Gradient underline */}
      <div className={`
        h-1 bg-gradient-to-r from-sky-400 to-blue-500 rounded-full
        ${centered ? 'mx-auto' : 'ml-0'}
        ${small ? 'w-16' : 'w-24'}
      `} />

      {/* Description */}
      {description && (
        <p className={`
          max-w-2xl mx-auto mt-6
          ${light ? 'text-white/80' : 'text-gray-600'}
          ${small ? 'text-sm' : 'text-base md:text-lg'}
        `}>
          {description}
        </p>
      )}
    </div>
  );
}