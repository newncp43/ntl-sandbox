// EmployeeModal.tsx (ปรับปรุง)
'use client';
import React from 'react';
import EmployeeModal_CF from './EmployeeModal_CF';

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  position?: string;
  phone?: string;
}

interface EmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTransfer: (employee: Employee | null) => void;
}

const mockEmployees: Employee[] = [
  { id: 'EMP001', firstName: 'สมชาย', lastName: 'ใจดี', position: 'Sales', phone: '081-111-1111' },
  { id: 'EMP002', firstName: 'สายฝน', lastName: 'รัตน', position: 'Sales', phone: '089-222-2222' },
  { id: 'EMP003', firstName: 'พงษ์พล', lastName: 'กล้าหาญ', position: 'Senior', phone: '086-333-3333' },
  { id: 'EMP004', firstName: 'อารีย์', lastName: 'สุขใจ', position: 'Junior', phone: '090-444-4444' },
  { id: 'EMP005', firstName: 'ณัฐภัทร', lastName: 'พงศ์ศรี', position: 'Sales', phone: '062-555-5555' },
];

const EmployeeModal: React.FC<EmployeeModalProps> = ({ isOpen, onClose, onTransfer }) => {
  const [code, setCode] = React.useState('');
  const [firstName, setFirstName] = React.useState('');
  const [lastName, setLastName] = React.useState('');
  const [list, setList] = React.useState<Employee[]>(mockEmployees);
  const [selectedId, setSelectedId] = React.useState<string | null>(null);

  // new: state สำหรับเปิด modal ยืนยัน
  const [showConfirm, setShowConfirm] = React.useState(false);

  React.useEffect(() => {
    if (isOpen) {
      setCode('');
      setFirstName('');
      setLastName('');
      setList(mockEmployees);
      setSelectedId(null);
      setShowConfirm(false);
    }
  }, [isOpen]);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const c = code.trim().toLowerCase();
    const f = firstName.trim().toLowerCase();
    const l = lastName.trim().toLowerCase();

    const filtered = mockEmployees.filter(emp => {
      const matchCode = c ? emp.id.toLowerCase().includes(c) : true;
      const matchF = f ? emp.firstName.toLowerCase().includes(f) : true;
      const matchL = l ? emp.lastName.toLowerCase().includes(l) : true;
      return matchCode && matchF && matchL;
    });
    setList(filtered);
  };

  const handleClear = () => {
    setCode('');
    setFirstName('');
    setLastName('');
    setList(mockEmployees);
    setSelectedId(null);
  };

  const handleSelect = (id: string) => {
    setSelectedId(id);
  };

  // เมื่อกดปุ่ม "โอนงาน" ใน modal นี้ ให้เปิด confirmation modal แทนส่งทันที
  const openConfirm = () => {
    if (!selectedId) return;
    setShowConfirm(true);
  };

  // เมื่อยืนยันจริง ๆ ใน confirmation modal
  const confirmTransfer = () => {
    const emp = list.find(e => e.id === selectedId) ?? null;
    onTransfer(emp);
    setShowConfirm(false);
    onClose(); // ปิด employee modal ด้วย (ถ้าต้องการ)
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-60">
        <div className="bg-white rounded-xl p-6 w-full max-w-5xl mx-4 shadow-lg">
          <div className="text-start mb-6">
            <h3 className="text-2xl font-semibold text-gray-800">โอนงานให้พนักงาน</h3>
            {/* <p className="text-gray-600 mt-1">กรุณาเลือกพนักงานที่จะโอน lead ให้</p> */}
          </div>

          <div className="bg-gray-50 rounded-lg p-4 mb-2">
            <form onSubmit={handleSearch} className="flex items-center gap-4">
              <div className="flex-1 flex gap-4">
                <input
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-300"
                  placeholder="รหัสพนักงาน"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                />
                <input
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-300"
                  placeholder="ชื่อ"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
                <input
                  className="flex-1 px-4 py-3 border border-gray-200 rounded-lg text-sm focus:ring-1 focus:ring-blue-300"
                  placeholder="นามสกุล"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>

              <div className="ml-auto flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleClear}
                  className="px-4 py-2 rounded-lg border border-blue-200 text-blue-600 bg-white text-sm hover:bg-blue-50 transition"
                >
                  เคลียร์
                </button>

                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700 transition"
                >
                  ค้นหา
                </button>
              </div>
            </form>
          </div>

          <div className="flex justify-between items-center mb-2 p-2">
            <div className="text-2xl">รายการค้นหา</div>
            <div className="text-sm text-gray-500">ผลการค้นหา <span className='text-blue-500'>{list.length}</span> รายการ</div>
          </div>

          <div className="max-h-64 overflow-y-auto border border-gray-100 rounded">
            <table className="w-full table-auto">
              <thead className="sticky top-0 bg-white">
                <tr className="text-sm text-gray-600">
                  <th className="px-4 py-3 text-left"></th>
                  <th className="px-4 py-3 text-left">รหัสพนักงาน</th>
                  <th className="px-4 py-3 text-left">ชื่อ</th>
                  <th className="px-4 py-3 text-left">นามสกุล</th>
                  <th className="px-4 py-3 text-left">ทีม</th>
                </tr>
              </thead>
              <tbody>
                {list.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-6 text-gray-500">ไม่พบพนักงาน</td>
                  </tr>
                ) : (
                  list.map(emp => {
                    const checked = emp.id === selectedId;
                    return (
                      <tr key={emp.id} className={`text-sm ${checked ? 'bg-blue-50' : 'hover:bg-gray-50'}`}>
                        <td className="px-4 py-3 border-t border-gray-100">
                          <input
                            type="radio"
                            name="selectedEmployee"
                            checked={checked}
                            onChange={() => handleSelect(emp.id)}
                          />
                        </td>
                        <td className="px-4 py-3 border-t border-gray-100">{emp.id}</td>
                        <td className="px-4 py-3 border-t border-gray-100">{emp.firstName}</td>
                        <td className="px-4 py-3 border-t border-gray-100">{emp.lastName}</td>
                        <td className="px-4 py-3 border-t border-gray-100">{emp.position}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="flex justify-center gap-4 mt-5">
            <button
              onClick={onClose}
              className="px-6 py-3 border border-blue-300 rounded-lg text-blue-600 bg-white hover:bg-blue-50 transition"
            >
              ยกเลิก
            </button>

            {/* เปลี่ยน: กดแล้วเปิด confirm modal */}
            <button
              onClick={openConfirm}
              disabled={!selectedId}
              className={`px-6 py-3 rounded-lg text-white ${selectedId ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-300 cursor-not-allowed'}`}
            >
              โอนงาน
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation modal */}
      <EmployeeModal_CF
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={confirmTransfer}
        employee={list.find(e => e.id === selectedId) ?? null}
      />
    </>
  );
};

export default EmployeeModal;
