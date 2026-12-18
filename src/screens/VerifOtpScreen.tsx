import React, { useEffect, useRef, useState } from 'react';
import { AuthCatMascot, MiniBrandLogo } from '../components/MascotAssets';
import { useApp } from '../context/AppContext';

export function VerifOtpScreen() {
  const { pendingRegistration, completeOtpVerification, goBack, showToast } = useApp();
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(60);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  const handleChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '');
    if (!clean) {
      setDigits((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    if (clean.length > 1) {
      const next = [...digits];
      for (let i = 0; i < clean.length && index + i < 6; i++) {
        next[index + i] = clean[i];
      }
      setDigits(next);
      setOtpError('');
      const focusIdx = Math.min(index + clean.length, 5);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...digits];
    next[index] = clean;
    setDigits(next);
    setOtpError('');
    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (digits.some((d) => d === '')) {
      setOtpError('Mohon masukkan 6 digit kode OTP!');
      return;
    }
    completeOtpVerification();
  };

  const handleResend = () => {
    if (secondsLeft > 0) return;
    setSecondsLeft(60);
    setDigits(['', '', '', '', '', '']);
    setOtpError('');
    inputRefs.current[0]?.focus();
    showToast('Kode OTP baru telah dikirim ke emailmu.', 'success');
  };

  const targetEmail = pendingRegistration?.email ?? 'rakajames@students.unnes.ac.id';

  return (
    <div className="flex-1 flex flex-col px-6 pt-4 pb-3 overflow-y-auto no-scrollbar">
      <div className="flex items-center justify-between mb-2">
        <MiniBrandLogo />
        <button
          type="button"
          onClick={goBack}
          className="text-[11px] font-medium text-[#526b7f] hover:text-[#18364d] cursor-pointer"
        >
          ‹ KEMBALI
        </button>
      </div>

      <div className="mt-3 text-center">
        <AuthCatMascot />
        <h1 className="mt-1 font-display font-extrabold text-[25px] leading-[1.2] text-[#18364d]">
          Hej!
        </h1>
        <p className="font-display font-extrabold text-[20px] leading-[1.3] text-[#18364d]">
          Nice to see you!
        </p>
      </div>

      <form onSubmit={handleVerify} className="mt-6 flex-1 flex flex-col">
        <h2 className="font-display font-extrabold text-[20px] text-[#18364d]">
          Verifikasi Email
        </h2>
        <p className="mt-1 text-[12px] text-[#526b7f] leading-relaxed">
          Masukkan Kode OTP yang telah dikirim ke{' '}
          <span className="font-semibold text-[#18364d]">{targetEmail}</span>
        </p>

        <div className="mt-4 grid grid-cols-6 gap-2">
          {digits.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => {
                inputRefs.current[idx] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={digit}
              onChange={(e) => handleChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              aria-label={`Digit OTP ke-${idx + 1}`}
              className={`h-[52px] rounded-[15px] bg-[#fefefe] border-[1.3px] text-center font-display font-extrabold text-[24px] text-[#18364d] focus:outline-none focus:ring-2 focus:ring-[#8fbbe3] ${
                otpError && !digit ? 'border-[#d74f52]' : 'border-[#18364d]'
              }`}
            />
          ))}
        </div>

        {otpError && (
          <p className="mt-2 text-[11px] font-semibold text-[#d74f52]">{otpError}</p>
        )}

        <p className="mt-3 text-[12px] text-[#526b7f]">
          Kode berlaku selama{' '}
          <span className="font-semibold text-[#18364d]">
            00:{String(secondsLeft).padStart(2, '0')}
          </span>
        </p>

        <button
          type="submit"
          className="mt-5 w-full h-[50px] rounded-[18px] bg-[#356c96] hover:bg-[#2c5c80] border-[1.3px] border-[#18364d] shadow-[0_3px_0_0_#17364d] active:translate-y-[2px] text-[#fefefe] font-semibold text-[14px] tracking-wide transition cursor-pointer"
        >
          DAFTAR
        </button>

        <button
          type="button"
          disabled={secondsLeft > 0}
          onClick={handleResend}
          className={`mt-3.5 w-full h-[50px] rounded-[18px] border-[1.3px] border-[#18364d] shadow-[0_3px_0_0_#17364d] font-semibold text-[14px] transition ${
            secondsLeft === 0
              ? 'bg-[#dfedfa] hover:bg-[#cfe3f7] text-[#18364d] cursor-pointer active:translate-y-[2px]'
              : 'bg-[#dfedfa]/65 text-[#526b7f] cursor-not-allowed opacity-75'
          }`}
        >
          Kirim Ulang Kode
        </button>

        <p className="mt-3.5 text-center text-[11px] font-semibold text-[#4b83b0]">
          {secondsLeft > 0
            ? `Mohon tunggu ${secondsLeft} detik untuk meminta kode baru`
            : 'Kode sudah bisa dikirim ulang'}
        </p>
      </form>

      <div className="mt-3 mx-auto w-[123px] h-[4px] rounded-[2px] bg-[#18364d] shrink-0" />
    </div>
  );
}
