import React from 'react';

interface ImagePlaceholderProps {
  title: string;
  subtitle?: string;
  aspect?: '16/9' | '4/5' | '21/9' | '4/3' | '1/1' | 'auto';
  className?: string;
  imageSrc?: string;
  theme?: 'light' | 'dark';
  fit?: 'cover' | 'contain';
}

export const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
  title,
  subtitle,
  aspect = '16/9',
  className = '',
  imageSrc,
  theme = 'light',
  fit = 'cover',
}) => {
  const aspectClasses = {
    '16/9': 'aspect-[16/9]',
    '4/5': 'aspect-[4/5]',
    '21/9': 'aspect-[21/9]',
    '4/3': 'aspect-[4/3]',
    '1/1': 'aspect-square',
    'auto': 'h-auto',
  }[aspect];

  // Default fallback if imageSrc is not explicitly supplied
  const resolvedSrc = imageSrc || '/assets/hero-media.jpg';

  return (
    <div
      className={`relative group overflow-hidden rounded-2xl border ${
        theme === 'dark' ? 'border-white/10' : 'border-neutral-200'
      } ${aspectClasses} ${className} bg-neutral-900`}
    >
      <img
        src={resolvedSrc}
        alt={title}
        className={`w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} transition-transform duration-500 group-hover:scale-105`}
        loading="lazy"
      />
      {/* Subtle overlay on hover if title exists */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <h4 className="text-white text-xs font-bold">{title}</h4>
        {subtitle && <p className="text-white/80 text-[10px] mt-0.5 line-clamp-1">{subtitle}</p>}
      </div>
    </div>
  );
};
