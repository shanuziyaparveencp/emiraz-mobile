import { MapPin, Menu } from 'lucide-react';

interface HeaderProps {
  location?: string;
  onMenuClick?: () => void;
}

export default function Header({ location = 'Marina, Dubai', onMenuClick }: HeaderProps) {
  return (
    <div className="bg-white px-4 py-3 flex items-center justify-between">
      <button className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 shadow-sm">
        <MapPin size={18} className="text-gray-700" />
        <span className="text-sm font-medium text-gray-800">{location}</span>
        <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="ml-1">
          <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      <button
        onClick={onMenuClick}
        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
      >
        <Menu size={24} className="text-gray-700" />
      </button>
    </div>
  );
}
