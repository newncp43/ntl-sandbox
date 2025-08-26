import React, { useEffect } from 'react';
import { CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: React.ReactNode;
  buttonLabel?: string;
}

export default function SuccessModal({
  isOpen,
  onClose,
  title = 'สำเร็จ',
  message,
  buttonLabel = 'ปิด'
}: SuccessModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-6">
      {/* translucent backdrop (เบาๆ) */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: 'rgba(0,0,0,0.12)' }}
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-xl bg-white rounded-2xl shadow-xl border border-gray-200">
        <div className="px-8 pt-8 pb-6 text-center">
          {/* green check circle */}
          <div className="mx-auto w-[96px] h-[96px] rounded-full flex items-center justify-center border-4 border-green-400">
            <CheckIcon className="w-10 h-10 text-green-500" />
          </div>

          <h3 className="mt-6 text-xl font-semibold text-gray-800">{title}</h3>

          <div className="mt-3 text-gray-500 text-base leading-relaxed">
            {message}
          </div>
        </div>

        <div className="px-6 pb-6">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-lg border border-blue-300 text-blue-600 font-medium text-lg hover:bg-blue-50 transition"
          >
            {buttonLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
