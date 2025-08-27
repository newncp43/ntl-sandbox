'use client';
import React from 'react';

interface LeadResult {
  oppId: string;
  name: string;
  phone: string;
}

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNext: (selected: LeadResult[]) => void;
}

const mockLeads: LeadResult[] = [
  { oppId: 'OPP001', name: 'สมชาย ใจดี', phone: '081-234-5678' },
  { oppId: 'OPP002', name: 'สายฝน รักเรียน', phone: '089-111-2222' },
  { oppId: 'OPP003', name: 'พงษ์พล กล้าหาญ', phone: '086-333-4444' },
  { oppId: 'OPP004', name: 'อารีย์ สุขใจ', phone: '090-555-6666' },
  { oppId: 'OPP005', name: 'ณัฐภัทร พงศ์ศรี', phone: '062-777-8888' },
  { oppId: 'OPP006', name: 'เบญจา แก้วใส', phone: '098-999-0000' },
  { oppId: 'OPP007', name: 'กิตติ สุขสำราญ', phone: '080-123-9876' },
  { oppId: 'OPP008', name: 'มาลินี ดีใจ', phone: '061-222-3333' },
  { oppId: 'OPP009', name: 'ดนัย ใจกล้า', phone: '064-111-2222' },
  { oppId: 'OPP010', name: 'ปรียา สวัสดิ์', phone: '065-333-4444' },
  { oppId: 'OPP011', name: 'ธนากร เก่งงาน', phone: '066-555-6666' },
  { oppId: 'OPP012', name: 'อัมพร เบิกบาน', phone: '067-777-8888' },
  { oppId: 'OPP013', name: 'สุพรรณี รักงาน', phone: '068-999-0000' },
  { oppId: 'OPP014', name: 'วิชัย ใจเย็น', phone: '069-123-4567' },
  { oppId: 'OPP015', name: 'นภัสสร สบายใจ', phone: '070-234-5678' },
  { oppId: 'OPP016', name: 'กาญจนา สุขสันต์', phone: '071-345-6789' },
  { oppId: 'OPP017', name: 'ธัญญา ใจดี', phone: '072-456-7890' },
  { oppId: 'OPP018', name: 'พัชรินทร์ รักงาน', phone: '073-567-8901' },
  { oppId: 'OPP019', name: 'อรทัย สุขใจ', phone: '074-678-9012' },
  { oppId: 'OPP020', name: 'ศิริพร กล้าหาญ', phone: '075-789-0123' },
  // Add more mock data as 100 data
  { oppId: 'OPP021', name: 'จิราภรณ์ สบายใจ', phone: '076-890-1234' },
  { oppId: 'OPP022', name: 'พงศ์เทพ สุขสำราญ', phone: '077-901-2345' },
  { oppId: 'OPP023', name: 'กนกวรรณ ดีใจ', phone: '078-012-3456' },
  { oppId: 'OPP024', name: 'ธนวัฒน์ ใจเย็น', phone: '079-123-4567' },
  { oppId: 'OPP025', name: 'สุพรรณิการ์ รักเรียน', phone: '080-234-5678' },
  { oppId: 'OPP026', name: 'อาทิตย์ กล้าหาญ', phone: '081-345-6789' },
  { oppId: 'OPP027', name: 'มณีรัตน์ สุขสันต์', phone: '082-456-7890' },
  { oppId: 'OPP028', name: 'พิมพ์ชนก เบิกบาน', phone: '083-567-8901' },
  { oppId: 'OPP029', name: 'ธัญญารัตน์ รักงาน', phone: '084-678-9012' },
  { oppId: 'OPP030', name: 'สมชาย ใจดี', phone: '085-789-0123' }
];

const ITEMS_PER_PAGE = 10;

const LeadModal: React.FC<LeadModalProps> = ({ isOpen, onClose, onNext }) => {
  const [oppId, setOppId] = React.useState('');
  const [name, setName] = React.useState('');
  const [filtered, setFiltered] = React.useState<LeadResult[]>(mockLeads);

  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(new Set());

  // sorting
  const [sortBy, setSortBy] = React.useState<keyof LeadResult | null>(null);
  const [sortOrder, setSortOrder] = React.useState<'asc' | 'desc'>('asc');

  // pagination
  const [currentPage, setCurrentPage] = React.useState(1);

  React.useEffect(() => {
    if (isOpen) {
      setOppId('');
      setName('');
      setFiltered(mockLeads);
      setSelectedIds(new Set());
      setSortBy(null);
      setSortOrder('asc');
      setCurrentPage(1);
    }
  }, [isOpen]);

  const sortList = (
    list: LeadResult[],
    column: keyof LeadResult | null,
    order: 'asc' | 'desc'
  ): LeadResult[] => {
    if (!column) return [...list];
    const sorted = [...list].sort((a, b) =>
      a[column].localeCompare(b[column], undefined, { numeric: true })
    );
    if (order === 'desc') sorted.reverse();
    return sorted;
  };

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const oppFilter = oppId.trim().toLowerCase();
    const nameFilter = name.trim().toLowerCase();

    const newFiltered = mockLeads.filter(item => {
      const matchesOpp = oppFilter ? item.oppId.toLowerCase().includes(oppFilter) : true;
      const matchesName = nameFilter ? item.name.toLowerCase().includes(nameFilter) : true;
      return matchesOpp && matchesName;
    });

    const sorted = sortList(newFiltered, sortBy, sortOrder);
    setFiltered(sorted);
    setCurrentPage(1); // reset to first page after searching
  };

  const handleClear = () => {
    setOppId('');
    setName('');
    setFiltered(sortList(mockLeads, sortBy, sortOrder));
    setSelectedIds(new Set());
    setCurrentPage(1);
  };

  const handleHeaderClick = (column: keyof LeadResult) => {
    let nextOrder: 'asc' | 'desc' = 'asc';
    if (sortBy === column) nextOrder = sortOrder === 'asc' ? 'desc' : 'asc';
    setSortBy(column);
    setSortOrder(nextOrder);
    setFiltered(prev => sortList(prev, column, nextOrder));
    setCurrentPage(1);
  };

  const toggleSelect = (oppId: string) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      if (next.has(oppId)) next.delete(oppId);
      else next.add(oppId);
      return next;
    });
  };

  // pagination helpers
  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = Math.min(startIndex + ITEMS_PER_PAGE, totalItems);
  const currentItems = filtered.slice(startIndex, endIndex);

  const allVisibleSelected = currentItems.length > 0 && currentItems.every(item => selectedIds.has(item.oppId));

  const selectAllVisible = (checked: boolean) => {
    setSelectedIds(prev => {
      const next = new Set(prev);
      currentItems.forEach(item => {
        if (checked) next.add(item.oppId);
        else next.delete(item.oppId);
      });
      return next;
    });
  };

  const gotoPrev = () => {
    setCurrentPage(p => Math.max(1, p - 1));
  };
  const gotoNext = () => {
    setCurrentPage(p => Math.min(totalPages, p + 1));
  };

  const handleNext = () => {
    const selectedArray = mockLeads.filter(item => selectedIds.has(item.oppId));
    onNext(selectedArray);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl mx-4 shadow-lg">
        {/* Header: centered and larger */}
        <div className="mb-4 text-center">
          <h2 className="text-sm md:text-2xl font-bold text-gray-800">โอนงาน</h2>
          <p className="text-sm md:text-base text-gray-600 mt-3">เลือก Lead ที่ต้องการโอน (เลือกได้หลายรายการ)</p>
          {/* <div className="text-sm text-gray-600 mt-2">
            ที่เลือกแล้ว: <span className="font-medium">{selectedIds.size}</span>
          </div> */}
        </div>

        {/* Filter row */}
        <form onSubmit={handleSearch} className="flex items-center gap-3 mb-4">
          <input
            type="text"
            name="oppId"
            placeholder="OPP ID"
            value={oppId}
            onChange={(e) => setOppId(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-300 text-sm"
          />

          <input
            type="text"
            name="name"
            placeholder="ชื่อ-นามสกุล"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-blue-300 text-sm"
          />

          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition"
          >
            ค้นหา
          </button>

        </form>

        {/* Results table (minimal style) */}
        <div className="overflow-x-auto max-h-72 overflow-y-auto border border-gray-100 rounded">
          <table className="w-full table-auto" style={{ borderCollapse: 'separate', borderSpacing: 0 }}>
            <thead>
              <tr>
                <th className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-b border-gray-100">
                  <input
                    type="checkbox"
                    checked={allVisibleSelected}
                    onChange={(e) => selectAllVisible(e.target.checked)}
                  />
                </th>
                <th
                  className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-b border-gray-100 cursor-pointer select-none"
                  onClick={() => handleHeaderClick('oppId')}
                >
                  <div className="flex items-center gap-2">
                    <span>OPP ID</span>
                    {sortBy === 'oppId' && <span className="text-xs text-gray-500">{sortOrder === 'asc' ? '▲' : '▼'}</span>}
                  </div>
                </th>
                <th
                  className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-b border-gray-100 cursor-pointer select-none"
                  onClick={() => handleHeaderClick('name')}
                >
                  <div className="flex items-center gap-2">
                    <span>ชื่อนามสกุล</span>
                    {sortBy === 'name' && <span className="text-xs text-gray-500">{sortOrder === 'asc' ? '▲' : '▼'}</span>}
                  </div>
                </th>
                <th
                  className="px-3 py-2 text-left text-xs font-medium text-gray-600 border-b border-gray-100 cursor-pointer select-none"
                  onClick={() => handleHeaderClick('phone')}
                >
                  <div className="flex items-center gap-2">
                    <span>เบอร์โทร</span>
                    {sortBy === 'phone' && <span className="text-xs text-gray-500">{sortOrder === 'asc' ? '▲' : '▼'}</span>}
                  </div>
                </th>
              </tr>
            </thead>

            <tbody>
              {currentItems.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-6 text-gray-500 text-sm">
                    ไม่พบผลลัพธ์
                  </td>
                </tr>
              ) : (
                currentItems.map((row) => {
                  const checked = selectedIds.has(row.oppId);
                  return (
                    <tr key={row.oppId} className={`hover:bg-gray-50 ${checked ? 'bg-blue-50' : ''}`}>
                      <td className="px-3 py-2 border-b border-gray-100">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleSelect(row.oppId)}
                          onClick={(e) => e.stopPropagation()}
                        />
                      </td>
                      <td className="px-3 py-2 border-b border-gray-100 text-sm">{row.oppId}</td>
                      <td className="px-3 py-2 border-b border-gray-100 text-sm">{row.name}</td>
                      <td className="px-3 py-2 border-b border-gray-100 text-sm">{row.phone}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination row under results */}
        <div className="flex items-center justify-between mt-3">
          {/* left: static text */}
          <div className="text-sm text-gray-600">
            แสดงผล {ITEMS_PER_PAGE} รายการ / หน้า
          </div>

          {/* right: page controls */}
          <div className="flex items-center gap-3 text-sm text-gray-700">
            <button
              onClick={gotoPrev}
              disabled={currentPage <= 1}
              className={`px-2 py-1 rounded border border-gray-200 ${currentPage <= 1 ? 'text-gray-300 cursor-not-allowed' : 'hover:bg-gray-100'}`}
            >
              &lt;
            </button>

            <div>
              {currentPage} จาก {totalPages}
            </div>

            <button
              onClick={gotoNext}
              disabled={currentPage >= totalPages}
              className={`px-2 py-1 rounded border border-gray-200 ${currentPage >= totalPages ? 'text-gray-300 cursor-not-allowed' : 'hover:bg-gray-100'}`}
            >
              &gt;
            </button>
          </div>
        </div>

        {/* Footer buttons: centered */}
        <div className="flex justify-center gap-3 mt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-15 py-3 border border-gray-300  rounded-lg hover:bg-gray-50 transition-colors text-sm"
          >
            ปิด
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={selectedIds.size === 0}
            className={`px-15 py-3 rounded-lg text-white text-sm transition-colors ${
              selectedIds.size === 0 ? 'bg-blue-200 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            ถัดไป
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeadModal;
