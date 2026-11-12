import { ImageWithFallback } from '../components/common/ImageWithFallback';

interface NotFoundPageProps {
  onNavigateHome: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigateHome }) => {
  return (
    <div className="w-full bg-white text-[#121212] min-h-[85vh] flex items-center justify-center p-4 sm:p-8">
      {/* Container matching Screenshot 2: framed rounded card with architectural photo background */}
      <div className="relative w-full max-w-5xl h-[560px] sm:h-[620px] rounded-[32px] overflow-hidden shadow-2xl flex flex-col items-center justify-center text-center p-6 border border-neutral-200">
        {/* Full-width architectural background */}
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="/src/assets/images/hero_modern_architecture_1794461372619.jpg"
            alt="SRC Architecture 404"
            className="w-full h-full object-cover grayscale contrast-125 brightness-75"
          />
          <div className="absolute inset-0 bg-[#121212]/50 backdrop-blur-[2px]" />
        </div>

        {/* Huge White 404 Typography */}
        <div className="relative z-10 select-none">
          <span className="text-8xl sm:text-[180px] lg:text-[220px] font-black text-white tracking-tighter leading-none drop-shadow-2xl">
            404
          </span>
        </div>

        {/* Small White Rounded Message Card with Black Pill Button (Screenshot 2) */}
        <div className="relative z-10 mt-6 bg-white/95 backdrop-blur-md px-6 py-3.5 rounded-full shadow-2xl flex items-center gap-6 border border-white/60">
          <span className="text-sm sm:text-base font-semibold text-[#121212]">
            Page does not exist
          </span>
          <button
            onClick={onNavigateHome}
            className="px-6 py-2.5 rounded-full bg-[#121212] hover:bg-black/85 text-white text-xs font-bold transition-all shadow cursor-pointer whitespace-nowrap"
          >
            Back to home
          </button>
        </div>
      </div>
    </div>
  );
};
