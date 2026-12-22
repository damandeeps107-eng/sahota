interface BrandMonogramProps {
  size?: number;
  variant?: 'dark' | 'light';
  shape?: 'circle' | 'rounded';
}

export const ORIGINAL_LOGO_SRC = '/assets/aistudio/image_5dc071fd.png';

export function BrandMonogram({
  size = 64,
  variant = 'dark',
  shape = 'circle',
}: BrandMonogramProps) {
  const frameClass =
    variant === 'dark'
      ? 'bg-white border border-[#C9A962]/60 shadow-sm'
      : 'bg-white border border-[#E3DDD2] shadow-sm';
  const radiusClass = shape === 'circle' ? 'rounded-full' : 'rounded-sm';

  return (
    <div
      style={{ width: size, height: size }}
      className={`shrink-0 overflow-hidden p-1 ${radiusClass} ${frameClass}`}
    >
      <img
        src={ORIGINAL_LOGO_SRC}
        alt="Sahota Creations Architect's logo"
        referrerPolicy="no-referrer"
        className="h-full w-full object-contain"
      />
    </div>
  );
}
