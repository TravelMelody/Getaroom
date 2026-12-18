import { LogOut } from 'lucide-react';

interface ConfirmModalProps {
  open: boolean;
  title: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  showLogoutIcon?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({
  open,
  title,
  confirmLabel = 'Yakin',
  cancelLabel = 'Batal',
  destructive = true,
  showLogoutIcon = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  if (!open) return null;

  return (
    <div
      className="absolute inset-0 z-50 flex items-center justify-center px-6 bg-[#f4f9fe]/55 backdrop-blur-[4px]"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-[327px] bg-[#dfedfa] border-[1.2px] border-[#18364d] rounded-[24px] px-6 py-7 shadow-[0_18px_40px_rgba(24,54,77,0.2)] animate-modal-pop">
        <h2 className="font-display font-extrabold text-[19px] leading-[1.35] text-[#18364d] text-center">
          {title}
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-3.5">
          <button
            type="button"
            onClick={onConfirm}
            className={`h-[48px] rounded-[16px] font-semibold text-[16px] text-[#fefefe] flex items-center justify-center gap-2 transition active:translate-y-0.5 cursor-pointer ${
              destructive
                ? 'bg-[#df4a4a] hover:bg-[#cf3c3c] border-[1.2px] border-[#18364d]/30'
                : 'bg-[#356c96] hover:bg-[#2c5c80] border-[1.2px] border-[#18364d]'
            }`}
          >
            {showLogoutIcon && <LogOut className="w-5 h-5 stroke-[2.2]" />}
            <span>{confirmLabel}</span>
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="h-[48px] rounded-[16px] bg-[#4b83b0] hover:bg-[#3f75a0] border-[1.2px] border-[#356c96] font-semibold text-[16px] text-[#fefefe] transition active:translate-y-0.5 cursor-pointer"
          >
            {cancelLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
