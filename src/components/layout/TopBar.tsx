'use client';

import { Menu } from 'lucide-react';

interface TopBarProps {
  title?: string;
  onMenuClick?: () => void;
}

export default function TopBar({ title, onMenuClick }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center space-x-4">
          {/* Mobile menu button */}
          <button
            onClick={onMenuClick}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>

          {/* Page title */}
          {title && <h1 className="text-2xl font-bold text-gray-900">{title}</h1>}
        </div>

        {/* Right side - placeholder for user menu, notifications, etc. */}
        <div className="flex items-center space-x-4">
          {/* Can add user avatar, notifications here in future */}
        </div>
      </div>
    </header>
  );
}
