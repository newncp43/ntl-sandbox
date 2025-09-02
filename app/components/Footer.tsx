'use client';
import React, { useEffect, useRef, useState, CSSProperties } from 'react';

interface FooterProps {
  parentId?: string;
  onHomeClick?: () => void;
  onSearchClick?: () => void;
  onFavoriteClick?: () => void;
  onProfileClick?: () => void;
  onSettingsClick?: () => void;
}

const Footer: React.FC<FooterProps> = ({
  parentId = 'rightColumn',
  onHomeClick = () => console.log('Home clicked'),
  onSearchClick = () => console.log('Search clicked'),
  onFavoriteClick = () => console.log('Favorite clicked'),
  onProfileClick = () => console.log('Profile clicked'),
  onSettingsClick = () => console.log('Settings clicked'),
}) => {
  const elRef = useRef<HTMLDivElement | null>(null);
  const [style, setStyle] = useState<CSSProperties>({
    position: 'fixed',
    bottom: 0,
    left: 0,
    width: '100%',
    paddingBottom: 'env(safe-area-inset-bottom)',
  });

  useEffect(() => {
    let ro: ResizeObserver | null = null;

    const update = () => {
      const p = document.getElementById(parentId);
      if (!p) {
        setStyle({
          position: 'fixed',
          bottom: 0,
          left: 0,
          width: '100%',
          paddingBottom: 'env(safe-area-inset-bottom)',
        });
        return;
      }
      const rect = p.getBoundingClientRect();
      setStyle({
        position: 'fixed',
        bottom: 0,
        left: `${rect.left}px`,
        width: `${rect.width}px`,
        paddingBottom: 'env(safe-area-inset-bottom)',
      });
    };

    update();
    const parent = document.getElementById(parentId);
    if (parent && 'ResizeObserver' in window) {
      ro = new ResizeObserver(() => update());
      ro.observe(parent);
    }

    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);

    return () => {
      if (ro && parent) ro.unobserve(parent);
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [parentId]);

  return (
    <div ref={elRef} style={style} className="z-50" aria-hidden={false}>
      <footer className="bg-white border-gray-200">
        <div className="flex gap-2 items-center py-3 h-16">
          {/* Each button takes equal space */}
          <button
            aria-label="หน้าแรก"
            onClick={onHomeClick}
            className="flex-1 py-2 px-3 rounded-md text-sm font-medium bg-white border border-gray-200 hover:bg-gray-50 transition"
          >
            Reassign
          </button>

          <button
            aria-label="ค้นหา"
            onClick={onSearchClick}
            className="flex-1 py-2 px-3 rounded-md text-sm font-medium bg-white border border-gray-200 hover:bg-gray-50 transition"
          >
            เพิ่ม OPP
          </button>

          <button
            aria-label="ที่ชื่นชอบ"
            onClick={onFavoriteClick}
            className="flex-1 py-2 px-3 rounded-md text-sm font-medium bg-white border border-gray-200 hover:bg-gray-50 transition"
          >
           ยกเลิกงาน
          </button>

          <button
            aria-label="โปรไฟล์"
            onClick={onProfileClick}
            className="flex-1 py-2 px-3 rounded-md text-sm font-medium bg-white border border-gray-200 hover:bg-gray-50 transition"
          >
            ติดตาม
          </button>

          <button
            aria-label="ตั้งค่า"
            onClick={onSettingsClick}
            className="flex-1 py-2 px-3 rounded-md text-sm font-medium bg-white border border-gray-200 hover:bg-gray-50 transition"
          >
            ส่งสาขา
          </button>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
