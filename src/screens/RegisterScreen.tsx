import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { AuthCatMascot, MiniBrandLogo } from '../components/MascotAssets';
import { useApp } from '../context/AppContext';

export function RegisterScreen() {
  const { startRegistration, navigate } = useApp();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState<{
    username?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
  }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: typeof errors = {};

    if (!username.trim()) nextErrors.username = 'Username tidak boleh kosong!';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Mohon masukkan email yang valid!';
    }
    if (password.length < 6) {
      nextErrors.password = 'Password minimal 6 karakter!';
    }
    if (!confirmPassword || confirmPassword !== password) {
      nextErrors.confirmPassword = 'Konfirmasi password tidak cocok!';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      startRegistration(username, email, password);
    }
  };

  return (
    <div className="flex-1 flex flex-col px-6 pt-4 pb-3 overflow-y-auto no-scrollbar">
      <div className="mb-2">
        <MiniBrandLogo />
      </div>

      <div className="text-center">
        <AuthCatMascot />
        <h1 className="mt-1 font-display font-extrabold text-[24px] leading-[1.2] text-[#18364d]">
          Hej!
        </h1>
        <p className="font-display font-extrabold text-[19px] leading-[1.3] text-[#18364d]">
          Nice to see you!
        </p>
        <p className="mt-0.5 text-[12px] text-[#526b7f]">Kenalan dulu yuk, biar sayang ;)</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-3.5 flex-1 flex flex-col gap-2.5">
        <div>
          <label className="block text-[12px] font-semibold text-[#18364d] mb-1">
            Username
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              if (errors.username) setErrors((p) => ({ ...p, username: undefined }));
            }}
            placeholder="Masukkan Username"
            className={`w-full h-[45px] px-4 rounded-[15px] bg-[#fefefe] border-[1.3px] text-[12.5px] text-[#18364d] placeholder:text-[#526b7f]/70 focus:outline-none focus:ring-2 focus:ring-[#8fbbe3] ${
              errors.username ? 'border-[#d74f52]' : 'border-[#18364d]'
            }`}
          />
          {errors.username && (
            <p className="mt-0.5 text-[11px] font-semibold text-[#d74f52]">{errors.username}</p>
          )}
        </div>

        <div>
          <label className="block text-[12px] font-semibold text-[#18364d] mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
            }}
            placeholder="nama@students.unnes.ac.id"
            className={`w-full h-[45px] px-4 rounded-[15px] bg-[#fefefe] border-[1.3px] text-[12.5px] text-[#18364d] placeholder:text-[#526b7f]/70 focus:outline-none focus:ring-2 focus:ring-[#8fbbe3] ${
              errors.email ? 'border-[#d74f52]' : 'border-[#18364d]'
            }`}
          />
          {errors.email && (
            <p className="mt-0.5 text-[11px] font-semibold text-[#d74f52]">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="block text-[12px] font-semibold text-[#18364d] mb-1">
            Password
          </label>
          <div className="relative">
            <input
              type={showPass ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
              }}
              placeholder="Masukkan password"
              className={`w-full h-[45px] pl-4 pr-10 rounded-[15px] bg-[#fefefe] border-[1.3px] text-[12.5px] text-[#18364d] placeholder:text-[#526b7f]/70 focus:outline-none focus:ring-2 focus:ring-[#8fbbe3] ${
                errors.password ? 'border-[#d74f52]' : 'border-[#18364d]'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#526b7f] p-1 cursor-pointer"
            >
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="mt-0.5 text-[11px] font-semibold text-[#d74f52]">{errors.password}</p>
          )}
        </div>

        <div>
          <label className="block text-[12px] font-semibold text-[#18364d] mb-1">
            Konfirmasi Password
          </label>
          <input
            type={showPass ? 'text' : 'password'}
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (errors.confirmPassword)
                setErrors((p) => ({ ...p, confirmPassword: undefined }));
            }}
            placeholder="Ulangi password"
            className={`w-full h-[45px] px-4 rounded-[15px] bg-[#fefefe] border-[1.3px] text-[12.5px] text-[#18364d] placeholder:text-[#526b7f]/70 focus:outline-none focus:ring-2 focus:ring-[#8fbbe3] ${
              errors.confirmPassword ? 'border-[#d74f52]' : 'border-[#18364d]'
            }`}
          />
          {errors.confirmPassword && (
            <p className="mt-0.5 text-[11px] font-semibold text-[#d74f52]">
              {errors.confirmPassword}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="mt-3 w-full h-[50px] rounded-[18px] bg-[#356c96] hover:bg-[#2c5c80] border-[1.3px] border-[#18364d] shadow-[0_3px_0_0_#17364d] active:translate-y-[2px] text-[#fefefe] font-semibold text-[14px] tracking-wide transition cursor-pointer"
        >
          DAFTAR
        </button>

        <p className="mt-2 text-center text-[11px] font-semibold text-[#526b7f]">
          Sudah Punya Akun?{' '}
          <button
            type="button"
            onClick={() => navigate('login')}
            className="text-[#4b83b0] hover:underline font-semibold cursor-pointer"
          >
            Masuk
          </button>
        </p>
      </form>

      <div className="mt-3 mx-auto w-[123px] h-[4px] rounded-[2px] bg-[#18364d] shrink-0" />
    </div>
  );
}
