import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';

interface RatingModalProps {
  open: boolean;
  initialRating: number | null;
  onSubmit: (stars: number) => void;
  onClose: () => void;
}

export function RatingModal({ open, initialRating, onSubmit, onClose }: RatingModalProps) {
  const [stars, setStars] = useState<number>(initialRating ?? 0);
  const [hovered, setHovered] = useState<number>(0);

  useEffect(() => {
    if (open) {
      setStars(initialRating ?? 0);
      setHovered(0);
    }
  }, [open, initialRating]);

  if (!open) return null;

  const activeStar = hovered || stars;

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center px-6 bg-[#f4f9fe]/55 backdrop-blur-[4px]"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-[327px] bg-[#dfedfa] border-[1.2px] border-[#18364d] rounded-[24px] px-6 py-6 shadow-[0_18px_40px_rgba(24,54,77,0.2)] animate-modal-pop">
        <h2 className="font-display font-extrabold text-[20px] leading-[1.35] text-[#18364d] text-center">
          Beri Nilai Aplikasi
        </h2>

        <div className="mt-4 flex items-center justify-center gap-2.5">
          {[1, 2, 3, 4, 5].map((value) => {
            const filled = value <= activeStar;
            return (
              <button
                key={value}
                type="button"
                aria-label={`Beri ${value} bintang`}
                onMouseEnter={() => setHovered(value)}
                onMouseLeave={() => setHovered(0)}
                onClick={() => setStars(value)}
                className="p-1 transition-transform hover:scale-110 active:scale-95 cursor-pointer"
              >
                <Star
                  className={`w-8 h-8 transition-colors ${
                    filled
                      ? 'fill-[#f59e0b] text-[#18364d] stroke-[1.6]'
                      : 'fill-transparent text-[#356c96] stroke-[1.8]'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <p className="mt-2 text-center text-[11px] font-medium text-[#526b7f] min-h-[16px]">
          {activeStar > 0 ? `${activeStar} dari 5 bintang` : 'Ketuk bintang untuk memberi nilai'}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3.5">
          <button
            type="button"
            disabled={stars === 0}
            onClick={() => {
              if (stars > 0) onSubmit(stars);
            }}
            className={`h-[48px] rounded-[16px] border-[1.2px] border-[#18364d] font-semibold text-[16px] text-[#fefefe] transition ${
              stars > 0
                ? 'bg-[#356c96] hover:bg-[#2c5c80] shadow-[0_3px_0_0_#17364d] cursor-pointer active:translate-y-0.5'
                : 'bg-[#8fbbe3] opacity-65 cursor-not-allowed'
            }`}
          >
            Kirim
          </button>

          <button
            type="button"
            onClick={onClose}
            className="h-[48px] rounded-[16px] bg-[#fefefe] hover:bg-[#f4f9fe] border-[1.2px] border-[#18364d] font-semibold text-[16px] text-[#18364d] transition active:translate-y-0.5 cursor-pointer"
          >
            Batal
          </button>
        </div>
      </div>
    </div>
  );
}
