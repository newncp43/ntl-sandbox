'use client';
import React from 'react';
import { Employee } from './EmployeeModal'; // ถ้าใช้ไฟล์เดียวกัน ให้ลบทิ้ง หรือ ปรับ path ตามโครงโปรเจค

interface EmployeeModalCFProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  employee: Employee | null;
}

const EmployeeModal_CF: React.FC<EmployeeModalCFProps> = ({ isOpen, onClose, onConfirm, employee }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-70">
      <div className="bg-white rounded-xl p-6 w-full max-w-lg mx-4 shadow-lg">
        <div className="text-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800">ยืนยันการโอนงาน</h3>
          <p className="text-gray-600 mt-1">กรุณาตรวจสอบข้อมูลก่อนยืนยัน</p>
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
            onClick={onConfirm}
            disabled={!employee}
            className={`px-5 py-2 rounded-lg text-white ${employee ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-300 cursor-not-allowed'}`}
          >
            ยืนยันโอนงาน
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeModal_CF;
