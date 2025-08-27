'use client';

import { useState } from 'react';

type NewJobModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function NewJobModal({ isOpen, onClose }: NewJobModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-[360px] text-gray-800">
        <div className="flex flex-col items-center space-y-3">
          <div className="text-4xl text-blue-500">📥</div>
          <h2 className="text-lg font-semibold">คุณได้รับงานใหม่</h2>
        </div>

        <div className="mt-5 text-sm space-y-2">
          <Row label="OPP ID" value="OPPID00000000" />
          <Row label="ประเภทหลักประกัน" value="Car" />
          <Row label="ยี่ห้อ" value="Toyota" />
          <Row label="รุ่น" value="Camry" />
          <Row label="ทะเบียนรถ/เลขที่โฉนด" value="หร1234" />
        </div>

        <div className="mt-6 flex justify-between">
          <button
            className="flex-1 py-2 border border-blue-500 text-blue-500 rounded-lg mr-2"
            onClick={onClose}
          >
            ปิด
          </button>
          <button
            className="flex-1 py-2 bg-blue-500 text-white rounded-lg ml-2"
            onClick={() => alert('ดูงานนี้')}
          >
            ดู
          </button>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium">{value}</span>
    </div>
  );
}
