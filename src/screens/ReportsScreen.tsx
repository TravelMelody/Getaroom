import React, { useRef, useState } from 'react';
import { X } from 'lucide-react';
import iconCamera from '../assets/icon-camera.svg';
import iconTrash from '../assets/icon-trash.svg';
import { ConfirmModal } from '../components/ConfirmModal';
import { EmptyReportCat } from '../components/MascotAssets';
import { useApp } from '../context/AppContext';

export function ReportsScreen() {
  const { reports, addReport, deleteReport, goBack } = useApp();
  const [tab, setTab] = useState<'list' | 'create'>('list');

  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [imageDataUrl, setImageDataUrl] = useState<string | undefined>(undefined);
  const [errors, setErrors] = useState<{ title?: string; comment?: string }>({});
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleImagePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { title?: string; comment?: string } = {};
    if (!title.trim()) nextErrors.title = 'Judul laporan tidak boleh kosong!';
    if (!comment.trim()) nextErrors.comment = 'Komentar tidak boleh kosong!';
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      addReport(title, comment, imageDataUrl);
      setTitle('');
      setComment('');
      setImageDataUrl(undefined);
      setErrors({});
      setTab('list');
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-gradient-to-b from-[#f4f9fe] from-[52%] to-[#dfedfa]">
      {/* Fixed Top Header + Segmented Control */}
      <div className="shrink-0 px-6 pt-3 pb-3 bg-[#f4f9fe]/95 border-b border-[#dfedfa]">
        <button
          type="button"
          onClick={goBack}
          className="self-start text-[11px] font-medium text-[#526b7f] hover:text-[#18364d] cursor-pointer"
        >
          ‹ &nbsp;KEMBALI
        </button>

        <h1 className="mt-1 font-display font-extrabold text-[26px] leading-[1.2] text-[#18364d]">
          Laporkan masalah
        </h1>

        <div className="mt-3.5 h-[51px] p-[4px] rounded-[16px] bg-[#fefefe] border-[1.2px] border-[#18364d] grid grid-cols-2 gap-1">
          <button
            type="button"
            onClick={() => setTab('list')}
            className={`rounded-[12px] text-[12px] font-semibold transition cursor-pointer ${
              tab === 'list' ? 'bg-[#8fbbe3] text-[#18364d]' : 'text-[#18364d] hover:bg-[#f4f9fe]'
            }`}
          >
            Daftar Laporan
          </button>
          <button
            type="button"
            onClick={() => setTab('create')}
            className={`rounded-[12px] text-[12px] font-semibold transition cursor-pointer ${
              tab === 'create'
                ? 'bg-[#8fbbe3] text-[#18364d]'
                : 'text-[#18364d] hover:bg-[#f4f9fe]'
            }`}
          >
            Buat Laporan
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 min-h-0 px-6 pt-3 pb-4 overflow-y-auto no-scrollbar flex flex-col">
        {tab === 'list' ? (
          reports.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-6 text-center">
              <EmptyReportCat />
              <h2 className="mt-4 font-display font-extrabold text-[23px] text-[#18364d]">
                Belum ada laporan
              </h2>
              <p className="mt-1.5 text-[13px] leading-[1.45] text-[#526b7f] max-w-[260px]">
                Ada yang perlu diperbaiki?
                <br />
                Ceritakan lewat laporan pertamamu.
              </p>
              <button
                type="button"
                onClick={() => setTab('create')}
                className="mt-5 w-full h-[50px] rounded-[18px] bg-[#356c96] hover:bg-[#2c5c80] border-[1.2px] border-[#18364d] shadow-[0_3px_0_0_#17364d] active:translate-y-[2px] text-[#fefefe] font-semibold text-[14px] transition cursor-pointer"
              >
                Buat Laporan
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <h2 className="font-display font-extrabold text-[22px] text-[#18364d] text-center">
                Laporan Kamu
              </h2>

              {reports.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#fefefe] border-[1.2px] border-[#18364d] rounded-[16px] p-3.5 flex items-start gap-3"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-bold text-[15px] text-[#18364d] leading-snug">
                        {item.title}
                      </h3>
                    </div>

                    <div className="mt-2 flex items-stretch gap-2.5">
                      <span className="w-[6px] rounded-[5px] bg-[#8fbbe3] shrink-0" />
                      <p className="text-[12px] text-[#526b7f] leading-[1.45] break-words">
                        {item.comment}
                      </p>
                    </div>

                    {item.imageDataUrl && (
                      <img
                        src={item.imageDataUrl}
                        alt="Lampiran laporan"
                        className="mt-2.5 w-full h-28 object-cover rounded-[12px] border border-[#dfedfa]"
                      />
                    )}

                    <p className="mt-2 text-[10px] font-medium text-[#4b83b0]">
                      Dikirim · {item.createdAt}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label="Hapus laporan"
                    onClick={() => setPendingDeleteId(item.id)}
                    className="p-1.5 rounded-[10px] hover:bg-[#fde8e8] shrink-0 cursor-pointer transition"
                  >
                    <img src={iconTrash} alt="" className="w-[20px] h-[20px]" />
                  </button>
                </div>
              ))}
            </div>
          )
        ) : (
          <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
            <p className="text-[12px] text-[#526b7f]">
              Bantu bikin pengalaman kampus lebih baik.
            </p>

            <div className="mt-3.5">
              <label className="block text-[12px] font-semibold text-[#18364d] mb-1.5">
                Judul*
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (errors.title) setErrors((p) => ({ ...p, title: undefined }));
                }}
                placeholder="Tulis judul laporan"
                className={`w-full h-[47px] px-3.5 rounded-[14px] bg-[#fefefe] border-[1.2px] text-[12.5px] text-[#18364d] placeholder:text-[#526b7f]/75 focus:outline-none focus:ring-2 focus:ring-[#8fbbe3] ${
                  errors.title ? 'border-[#d74f52]' : 'border-[#18364d]'
                }`}
              />
              {errors.title && (
                <p className="mt-1 text-[11px] font-semibold text-[#d74f52]">{errors.title}</p>
              )}
            </div>

            <div className="mt-3.5">
              <label className="block text-[12px] font-semibold text-[#18364d] mb-1.5">
                Komentar*
              </label>
              <textarea
                rows={4}
                value={comment}
                onChange={(e) => {
                  setComment(e.target.value);
                  if (errors.comment) setErrors((p) => ({ ...p, comment: undefined }));
                }}
                placeholder="Ceritakan masalah yang kamu temui..."
                className={`w-full p-3.5 rounded-[16px] bg-[#fefefe] border-[1.2px] text-[12.5px] text-[#18364d] placeholder:text-[#526b7f]/75 resize-none focus:outline-none focus:ring-2 focus:ring-[#8fbbe3] ${
                  errors.comment ? 'border-[#d74f52]' : 'border-[#18364d]'
                }`}
              />
              {errors.comment && (
                <p className="mt-1 text-[11px] font-semibold text-[#d74f52]">{errors.comment}</p>
              )}
            </div>

            <div className="mt-3.5">
              <label className="block text-[12px] font-semibold text-[#18364d] mb-1.5">
                Tambahkan Gambar (Opsional)
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImagePick}
                className="hidden"
              />

              {imageDataUrl ? (
                <div className="relative h-[104px] rounded-[18px] border-[1.2px] border-[#18364d] overflow-hidden bg-[#dfedfa]">
                  <img
                    src={imageDataUrl}
                    alt="Preview gambar"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    aria-label="Hapus gambar"
                    onClick={() => {
                      setImageDataUrl(undefined);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-[#18364d]/85 text-[#fefefe] flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-[96px] rounded-[18px] bg-[#dfedfa] hover:bg-[#d3e6f8] border-[1.2px] border-dashed border-[#18364d] flex flex-col items-center justify-center gap-1.5 cursor-pointer transition"
                >
                  <div className="w-[40px] h-[40px] rounded-full bg-[#fefefe] border border-[#8fbbe3] flex items-center justify-center">
                    <img src={iconCamera} alt="" className="w-[24px] h-[24px]" />
                  </div>
                  <span className="text-[12px] font-medium text-[#18364d]">
                    Bisa upload gambar ya :)
                  </span>
                </button>
              )}
            </div>

            <button
              type="submit"
              className="mt-5 w-full h-[50px] rounded-[18px] bg-[#356c96] hover:bg-[#2c5c80] border-[1.2px] border-[#18364d] shadow-[0_3px_0_0_#17364d] active:translate-y-[2px] text-[#fefefe] font-semibold text-[14px] tracking-wide transition cursor-pointer"
            >
              KIRIM
            </button>
          </form>
        )}
      </div>

      <ConfirmModal
        open={Boolean(pendingDeleteId)}
        title="Apakah anda yakin ingin menghapus laporan ini?"
        confirmLabel="Yakin"
        cancelLabel="Batal"
        onConfirm={() => {
          if (pendingDeleteId) deleteReport(pendingDeleteId);
          setPendingDeleteId(null);
        }}
        onCancel={() => setPendingDeleteId(null)}
      />
    </div>
  );
}
