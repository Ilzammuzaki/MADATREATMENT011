import { SafeImage } from './SafeImage';

interface BrandMarkProps {
  variant?: 'wordmark' | 'poster';
  className?: string;
}

/**
 * BrandMark preserves the authentic MADA TREATMENT brand identity from the uploaded
 * Soft Opening poster without inventing a new symbolic mark.
 */
export function BrandMark({ variant = 'wordmark', className = '' }: BrandMarkProps) {
  if (variant === 'poster') {
    return (
      <div className={`inline-flex items-center gap-3 ${className}`}>
        <div className="w-11 h-11 rounded-full overflow-hidden border border-[#D8B84E]/60 bg-white shrink-0">
          <SafeImage
            src="/assets/aistudio/WhatsApp_Image_2026-12-24_at_14.44.44__3__08863975.jpeg"
            alt="Logo referensi MADA TREATMENT"
            className="w-full h-full object-cover object-[38%_5%] scale-[2.6]"
            fallbackLabel="MT"
          />
        </div>
        <span className="font-serif text-xl font-semibold tracking-[0.06em] text-[#4B2B1E] whitespace-nowrap shrink-0">
          MADA TREATMENT
        </span>
      </div>
    );
  }

  return (
    <span
      className={`font-serif text-[21px] sm:text-[23px] font-semibold tracking-[0.06em] text-[#4B2B1E] whitespace-nowrap shrink-0 ${className}`}
    >
      MADA TREATMENT
    </span>
  );
}
