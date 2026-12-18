import React, { useState } from 'react';
import { Eye, EyeOff, X } from 'lucide-react';
import googleIcon from '../assets/google-icon.png';
import { AuthCatMascot, MiniBrandLogo } from '../components/MascotAssets';
import { useApp } from '../context/AppContext';

export function LoginScreen() {
  const { login, loginWithUnnesId, navigate, showToast } = useApp();
  const [email, setEmail] = useState('rakajames@students.unnes.ac.id');
  const [password, setPassword] = useState('unnes123');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setEmailError('Mohon masukkan email yang valid!');
      valid = false;
    } else {
      setEmailError('');
    }

    if (!password.trim()) {
      setPasswordError('Mohon masukkan password!');
      valid = false;
    } else {
      setPasswordError('');
    }

    if (valid) {
      login(trimmedEmail);
    }
  };

  const handleSendReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
      showToast('Masukkan email UNNES yang valid untuk reset.', 'error');
      return;
    }
    setForgotOpen(false);
    setResetEmail('');
    showToast('Tautan reset password telah dikirim ke emailmu.', 'success');
  };

  return (
    <div className="relative flex-1 flex flex-col px-6 pt-4 pb-3 overflow-y-auto no-scrollbar">
      {/* Top Mini Brand */}
      <div className="mb-3">
        <MiniBrandLogo />
      </div>

      {/* Cat Mascot & Greeting */}
      <div className="mt-2 text-center">
        <AuthCatMascot />
        <h1 className="mt-1 font-display font-extrabold text-[25px] leading-[1.2] text-[#18364d]">
          Hej!
        </h1>
        <p className="font-display font-extrabold text-[20px] leading-[1.3] text-[#18364d]">
          Nice to see you again!
        </p>
        <p className="mt-1 text-[12px] text-[#526b7f]">Masuk dulu yuk, di luar panas :p</p>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="mt-4 flex-1 flex flex-col">
        <div>
          <label className="block text-[12px] font-semibold text-[#18364d] mb-1.5">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) setEmailError('');
            }}
            placeholder="nama@students.unnes.ac.id"
            className={`w-full h-[48px] px-4 rounded-[15px] bg-[#fefefe] border-[1.3px] text-[13px] text-[#18364d] placeholder:text-[#526b7f]/70 focus:outline-none focus:ring-2 focus:ring-[#8fbbe3] ${
              emailError ? 'border-[#d74f52]' : 'border-[#18364d]'
            }`}
          />
          {emailError && (
            <p className="mt-1 text-[11px] font-semibold text-[#d74f52]">{emailError}</p>
          )}
        </div>

        <div className="mt-3.5">
          <label className="block text-[12px] font-semibold text-[#18364d] mb-1.5">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (passwordError) setPasswordError('');
              }}
              placeholder="Masukkan password"
              className={`w-full h-[48px] pl-4 pr-11 rounded-[15px] bg-[#fefefe] border-[1.3px] text-[13px] text-[#18364d] placeholder:text-[#526b7f]/70 focus:outline-none focus:ring-2 focus:ring-[#8fbbe3] ${
                passwordError ? 'border-[#d74f52]' : 'border-[#18364d]'
              }`}
            />
            <button
              type="button"
              aria-label={showPassword ? 'Sembunyikan password' : 'Lihat password'}
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#526b7f] hover:text-[#18364d] p-1 cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {passwordError && (
            <p className="mt-1 text-[11px] font-semibold text-[#d74f52]">{passwordError}</p>
          )}
        </div>

        <div className="mt-2.5 flex justify-center">
          <button
            type="button"
            onClick={() => {
              setResetEmail(email);
              setForgotOpen(true);
            }}
            className="text-[11px] font-semibold text-[#4b83b0] hover:underline cursor-pointer"
          >
            Lupa Password?
          </button>
        </div>

        <button
          type="submit"
          className="mt-4 w-full h-[50px] rounded-[18px] bg-[#356c96] hover:bg-[#2c5c80] border-[1.3px] border-[#18364d] shadow-[0_3px_0_0_#17364d] active:translate-y-[2px] active:shadow-[0_1px_0_0_#17364d] text-[#fefefe] font-semibold text-[14px] tracking-wide transition cursor-pointer"
        >
          MASUK
        </button>

        <div className="my-4 flex items-center gap-3">
          <div className="h-[1px] flex-1 bg-[#526b7f]/35" />
          <span className="text-[11px] text-[#526b7f] font-medium">ATAU</span>
          <div className="h-[1px] flex-1 bg-[#526b7f]/35" />
        </div>

        <button
          type="button"
          onClick={loginWithUnnesId}
          className="w-full h-[49px] rounded-[17px] bg-[#fefefe] hover:bg-[#f4f9fe] border-[1.3px] border-[#18364d] flex items-center justify-center gap-2.5 text-[13px] font-semibold text-[#18364d] active:scale-[0.99] transition cursor-pointer"
        >
          <img src={googleIcon} alt="" className="w-[22px] h-[22px] object-contain" />
          <span>Masuk dengan UNNES-ID</span>
        </button>

        <p className="mt-5 text-center text-[11px] font-semibold text-[#526b7f]">
          Belum Punya Akun?{' '}
          <button
            type="button"
            onClick={() => navigate('register')}
            className="text-[#4b83b0] hover:underline font-semibold cursor-pointer"
          >
            Buat Akun
          </button>
        </p>
      </form>

      <p className="mt-4 px-2 text-center text-[10px] leading-relaxed text-[#526b7f]/85">
        Hanya prototype untuk keperluan tugas perkuliahan. Data yang digunakan mungkin sudah tidak
        relevan.
      </p>

      {/* Bottom Home Indicator */}
      <div className="mt-3 mx-auto w-[123px] h-[4px] rounded-[2px] bg-[#18364d] shrink-0" />

      {/* Forgot Password Modal */}
      {forgotOpen && (
        <div
          className="absolute inset-0 z-50 flex items-center justify-center px-6 bg-[#f4f9fe]/60 backdrop-blur-[4px]"
          onClick={() => setForgotOpen(false)}
        >
          <form
            onSubmit={handleSendReset}
            onClick={(e) => e.stopPropagation()}
            className="w-full bg-[#dfedfa] border-[1.3px] border-[#18364d] rounded-[24px] p-5 shadow-xl animate-modal-pop"
          >
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-display font-extrabold text-[18px] text-[#18364d]">
                Reset Password
              </h2>
              <button
                type="button"
                onClick={() => setForgotOpen(false)}
                className="p-1 text-[#18364d] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[12px] text-[#526b7f] mb-3">
              Masukkan email UNNES kamu untuk menerima tautan pengaturan ulang kata sandi.
            </p>
            <input
              type="email"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              placeholder="nama@students.unnes.ac.id"
              className="w-full h-[46px] px-3.5 rounded-[14px] bg-[#fefefe] border-[1.2px] border-[#18364d] text-[13px] text-[#18364d] focus:outline-none"
            />
            <button
              type="submit"
              className="mt-4 w-full h-[46px] rounded-[16px] bg-[#356c96] border-[1.2px] border-[#18364d] shadow-[0_3px_0_0_#17364d] text-[#fefefe] text-[13px] font-semibold cursor-pointer"
            >
              Kirim Tautan Reset
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
