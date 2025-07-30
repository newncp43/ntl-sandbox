'use client';

import { useState } from 'react';

type Lead = {
  id: string;
  type: string;
  brand: string;
  model: string;
  license: string;
};

type NewJobModal2Props = {
  isOpen: boolean;
  onClose: () => void;
};

const leads: Lead[] = [
  { id: 'OPP00000000', type: 'Car', brand: 'Toyota', model: 'Camry', license: 'หร1234' },
  { id: 'OPP00000001', type: 'Car', brand: 'Toyota', model: 'Corolla Cross', license: 'กษ1234' },
];

export default function NewJobModal_2({ isOpen, onClose }: NewJobModal2Props) {
  const [selectedId, setSelectedId] = useState<string>(leads[0].id);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-[700px] shadow-xl text-gray-800">
        <div className="flex flex-col items-center space-y-1 mb-5">
          <div className="text-4xl text-blue-500">📥</div>
          <h2 className="text-lg font-semibold">คุณได้รับ Lead ใหม่</h2>
          <p className="text-sm text-gray-500">กรุณาเลือก Lead ที่ต้องการ</p>
        </div>

        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 font-semibold">
              <tr>
                <th className="px-4 py-2"></th>
                <th className="px-4 py-2">OPP ID ⬇</th>
                <th className="px-4 py-2">ประเภทหลักประกัน ⬇</th>
                <th className="px-4 py-2">ยี่ห้อ ⬆</th>
                <th className="px-4 py-2">รุ่น ⬆</th>
                <th className="px-4 py-2">ทะเบียนรถ/เลขที่โฉนด ⬇</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2">
                    <input
                      type="radio"
                      name="selectedLead"
                      value={lead.id}
                      checked={selectedId === lead.id}
                      onChange={() => setSelectedId(lead.id)}
                    />
                  </td>
                  <td className="px-4 py-2">{lead.id}</td>
                  <td className="px-4 py-2">{lead.type}</td>
                  <td className="px-4 py-2">{lead.brand}</td>
                  <td className="px-4 py-2">{lead.model}</td>
                  <td className="px-4 py-2">{lead.license}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex justify-center gap-4">
          <button
            className="px-6 py-2 border border-blue-500 text-blue-500 rounded-lg"
            onClick={onClose}
          >
            ปิด
          </button>
          <button
            className="px-6 py-2 bg-blue-500 text-white rounded-lg"
            onClick={() => alert(`คุณเลือก Lead: ${selectedId}`)}
          >
            ดู
          </button>
        </div>
      </div>
    </div>
  );
}
