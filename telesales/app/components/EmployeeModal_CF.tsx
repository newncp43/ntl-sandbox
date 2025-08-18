'use client';
import React, { useState } from 'react';
import { Employee } from './EmployeeModal'; 
import { QuestionMarkCircleIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

interface EmployeeModalCFProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  employee: Employee | null;
}

const EmployeeModal_CF: React.FC<EmployeeModalCFProps> = ({ isOpen, onClose, onConfirm, employee }) => {
  const [successOpen, setSuccessOpen] = useState(false);

  if (!isOpen && !successOpen) return null;

  // Modal แสดงสำเร็จ
  const SuccessModal = () => (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-70">
      <div className="bg-white rounded-xl p-6 w-full max-w-sm mx-4 shadow-lg text-center">
        <CheckCircleIcon className="h-16 w-16 text-green-500 mx-auto mb-2" />
        <h3 className="text-xl font-semibold text-gray-800">โอนงานสำเร็จ</h3>
        <p className="text-gray-600 mt-1">ระบบได้โอนงานให้กับ {employee?.firstName} {employee?.lastName}</p>
        <div className="mt-4">
          <button
            onClick={() => {
              setSuccessOpen(false);
              onClose();
            }}
            className="px-5 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white transition"
          >
            ปิด
          </button>
        </div>
      </div>
    </div>
  );

  // Modal แสดงยืนยัน
  const ConfirmModal = () => (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-70">
      <div className="bg-white rounded-xl p-6 w-full max-w-lg mx-4 shadow-lg">
        <div className="text-center mb-4">
          <div className="flex justify-center mb-2">
            <QuestionMarkCircleIcon className="h-16 w-16 text-blue-500" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800">ยืนยัน</h3>
          <p className="text-gray-600 mt-1">คุณต้องการโอนงาน 3 Lead ให้กับ</p>
          {employee ? (
            <>
              <span className="font-medium text-gray-800">{employee.id}</span> 
              <span className="font-medium text-gray-800"> - </span>
              <span className="font-medium text-gray-800">{employee.firstName} {employee.lastName}</span>
            </>
          ) : (
            <div className="text-sm text-gray-500">ไม่พบข้อมูลพนักงาน</div>
          )}
        </div>

        <div className="border rounded p-4 mb-4 bg-gray-50">
          {employee ? (
            <>
              <div className="text-sm text-gray-600">รหัส: <span className="font-medium text-gray-800">{employee.id}</span></div>
              <div className="text-sm text-gray-600">ชื่อ-นามสกุล: <span className="font-medium text-gray-800">{employee.firstName} {employee.lastName}</span></div>
              <div className="text-sm text-gray-600">ตำแหน่ง: <span className="font-medium text-gray-800">{employee.position ?? '-'}</span></div>
              <div className="text-sm text-gray-600">โทร: <span className="font-medium text-gray-800">{employee.phone ?? '-'}</span></div>
            </>
          ) : (
            <div className="text-sm text-gray-500">ไม่พบข้อมูลพนักงาน</div>
          )}
        </div>

        <div className="flex justify-center gap-4">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg border border-gray-200 text-gray-700 bg-white hover:bg-gray-50 transition"
          >
            ยกเลิก
          </button>

          <button
            onClick={() => {
              onConfirm();   // เรียกฟังก์ชันโอนงาน
              setSuccessOpen(true); // เปิด Success Modal
            }}
            disabled={!employee}
            className={`px-5 py-2 rounded-lg text-white ${employee ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-300 cursor-not-allowed'}`}
          >
            ยืนยันโอนงาน
          </button>
        </div>
      </div>
    </div>
  );

  return successOpen ? <SuccessModal /> : <ConfirmModal />;
};

export default EmployeeModal_CF;
