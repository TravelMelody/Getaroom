import React, { useRef, useState } from 'react';
import onboardingCatFace from '../assets/onboarding-cat-face.svg';
import onboarding1CatBody from '../assets/onboarding1-cat-body.svg';
import onboarding1CatHead from '../assets/onboarding1-cat-head.svg';
import onboarding1Door from '../assets/onboarding1-door.svg';
import onboarding2Ac from '../assets/onboarding2-ac.svg';
import onboarding2CatBody from '../assets/onboarding2-cat-body.svg';
import onboarding2CatHead from '../assets/onboarding2-cat-head.svg';
import onboarding3Alarm from '../assets/onboarding3-alarm.svg';
import { useApp } from '../context/AppContext';

type SlideIndex = 0 | 1 | 2;

export function OnboardingScreen() {
  const { completeOnboarding } = useApp();
  const [step, setStep] = useState<SlideIndex>(0);
  const [slideDir, setSlideDir] = useState<'none' | 'next' | 'prev'>('none');
  const touchStartXRef = useRef<number | null>(null);

  const goToStep = (target: SlideIndex) => {
    if (target === step) return;
    setSlideDir(target > step ? 'next' : 'prev');
    setStep(target);
  };

  const handleNext = () => {
    if (step < 2) {
      goToStep((step + 1) as SlideIndex);
    } else {
      completeOnboarding();
    }
  };

  const handlePrev = () => {
    if (step > 0) {
      goToStep((step - 1) as SlideIndex);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const diff = touchStartXRef.current - endX;
    touchStartXRef.current = null;
    if (diff > 45 && step < 2) {
      handleNext();
    } else if (diff < -45 && step > 0) {
      handlePrev();
    }
  };

  const slideAnimClass =
    slideDir === 'next' ? 'animate-tab-right' : slideDir === 'prev' ? 'animate-tab-left' : '';

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="flex-1 flex flex-col min-h-0 overflow-hidden select-none"
    >
      {/* Top Skip Action */}
      <div className="px-6 pt-1.5 pb-1 flex justify-end shrink-0">
        <button
          type="button"
          onClick={completeOnboarding}
          className="px-2 py-1 text-[12px] font-semibold text-[#526b7f] hover:text-[#18364d] transition cursor-pointer"
        >
          Lewati
        </button>
      </div>

      {/* Top Centered Cat Emblem (preserving exact 128.93 : 111.17 aspect ratio) */}
      <div className="mt-1 flex justify-center shrink-0">
        <img
          src={onboardingCatFace}
          alt="Maskot Getaroom"
          className="w-[118px] h-[101.7px] pointer-events-none"
        />
      </div>

      {/* Slide Copy */}
      <div className="px-8 mt-5 shrink-0 min-h-[146px] flex flex-col items-center">
        <div key={`copy-${step}`} className={`w-full max-w-[300px] text-center ${slideAnimClass}`}>
          {step === 0 && (
            <>
              <h1 className="font-display font-extrabold text-[24px] leading-[1.25] text-[#18364d]">
                CARI RUANG
              </h1>
              <p className="mt-4 text-[14px] leading-[1.5] text-[#526b7f]">
                <span className="font-semibold text-[#18364d]">
                  Capek keliling cari kelas kosong?
                </span>
                <br />
                Cek ketersediaan ruang per gedung dan lantai langsung dari HP-mu, tanpa harus
                naik-turun tangga dulu :p
              </p>
            </>
          )}

          {step === 1 && (
            <>
              <h1 className="font-display font-extrabold text-[24px] leading-[1.25] text-[#18364d]">
                TEMUKAN YANG PAS
              </h1>
              <p className="mt-4 font-medium text-[14px] leading-[1.5] text-[#526b7f]">
                Butuh AC dingin, TV, atau stopkontak biar laptop nggak lowbat? Filter aja sesuai
                kebutuhanmu (&gt;ᴗ•)
              </p>
            </>
          )}

          {step === 2 && (
            <>
              <h1 className="font-display font-extrabold text-[23.5px] leading-[1.25] text-[#18364d]">
                TEMPATI DENGAN TENANG
              </h1>
              <p className="mt-4 font-medium text-[14px] leading-[1.5] text-[#526b7f]">
                Tandai ruang yang sedang kamu pakai dan dapatkan pengingat otomatis sebelum jadwal
                kelas berikutnya dimulai.
              </p>
            </>
          )}
        </div>
      </div>

      {/* Navigation Buttons + Progress Dots */}
      <div className="mt-5 px-8 flex items-center justify-between gap-2 shrink-0">
        {step > 0 ? (
          <button
            type="button"
            onClick={handlePrev}
            className="h-[30px] min-w-[78px] px-3.5 rounded-[7px] bg-[#4b83b0] hover:bg-[#356c96] font-display font-extrabold text-[13.5px] text-[#dfedfa] transition active:scale-95 cursor-pointer shadow-xs"
          >
            Kembali
          </button>
        ) : (
          <div className="min-w-[78px]" aria-hidden="true" />
        )}

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Halaman onboarding">
          {([0, 1, 2] as const).map((idx) => {
            const active = step === idx;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Slide onboarding ${idx + 1}`}
                onClick={() => goToStep(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  active ? 'w-5 bg-[#18364d]' : 'w-2 bg-[#4b83b0]/45 hover:bg-[#4b83b0]/75'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="h-[30px] min-w-[78px] px-3.5 rounded-[7px] bg-[#4b83b0] hover:bg-[#356c96] font-display font-extrabold text-[13.5px] text-[#dfedfa] transition active:scale-95 cursor-pointer shadow-xs"
        >
          lanjut
        </button>
      </div>

      {/* Step Illustration Stage (sits flush / overlaps navy floor band) */}
      <div className="relative flex-1 min-h-[152px] flex items-end justify-center pointer-events-none">
        <div
          key={`art-${step}`}
          className={`relative w-full h-full flex items-end justify-center ${slideAnimClass}`}
        >
          {step === 0 && (
            <div className="relative w-[224px] h-[146px] flex items-end justify-center">
              {/* Waving Cat positioned left-front of the door */}
              <div className="relative z-20 -mb-[20px] mr-1 w-[96px] h-[90px] shrink-0">
                <img
                  src={onboarding1CatBody}
                  alt=""
                  className="absolute left-0 bottom-[6px] w-[76.2px] h-[66.6px]"
                />
                <img
                  src={onboarding1CatHead}
                  alt="Kucing Getaroom menyapa"
                  className="absolute left-[4px] top-0 w-[61.5px] h-[51.2px] -rotate-[11.1deg]"
                />
              </div>

              {/* Open Doorway flush with navy floor */}
              <div className="relative z-0 -mb-[3px] w-[77.6px] h-[126.9px] shrink-0">
                <div className="absolute inset-x-[1px] top-[1px] -bottom-[2px] bg-[#18364d]" />
                <img
                  src={onboarding1Door}
                  alt="Pintu ruang Getaroom"
                  className="relative z-10 w-[77.6px] h-[126.9px]"
                />
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="relative w-[256px] h-[156px] flex items-end justify-center">
              {/* Tilted relaxed cat */}
              <div className="relative z-20 -mb-[18px] mr-3 w-[86px] h-[84px] -rotate-[21deg] shrink-0">
                <img
                  src={onboarding2CatBody}
                  alt=""
                  className="absolute left-[4px] bottom-[8px] w-[57.1px] h-[49.9px]"
                />
                <img
                  src={onboarding2CatHead}
                  alt="Kucing menikmati ruangan ber-AC"
                  className="absolute left-[14px] top-[0px] w-[61.5px] h-[51.2px] rotate-[6.7deg]"
                />
              </div>

              {/* AC Unit with breeze */}
              <img
                src={onboarding2Ac}
                alt="Ilustrasi AC dan angin sejuk"
                className="relative z-10 mb-[18px] w-[117px] h-[115.2px] shrink-0"
              />
            </div>
          )}

          {step === 2 && (
            <div className="relative w-[220px] h-[156px] flex items-end justify-center">
              <img
                src={onboarding3Alarm}
                alt="Pengingat jadwal ruangan"
                className="mb-3 w-[176px] h-[145.5px] animate-float-slow"
              />
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navy Floor Band */}
      <div className="relative z-10 shrink-0 h-[106px] sm:h-[118px] bg-[#18364d] flex flex-col justify-end items-center pb-2.5">
        <div className="w-[123px] h-[4px] rounded-[2px] bg-[#dfedfa]/35" />
      </div>
    </div>
  );
}
