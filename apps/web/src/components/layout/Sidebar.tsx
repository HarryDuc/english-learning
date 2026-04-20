'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  BookOpen,
  Languages,
  Volume2,
  FileText,
  Route,
  Bot,
  PenSquare,
  ClipboardCheck,
  Gamepad2,
  Medal,
  Puzzle,
  Coins,
  Video,
  Map,
  BarChart3,
  Users,
  Trophy,
  WifiOff,
  Activity,
  Menu,
  X,
  User,
  Settings,
} from 'lucide-react';
import { useState } from 'react';

const navigation = [
  { name: 'Bảng điều khiển', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Khóa học', href: '/courses', icon: BookOpen },
  { name: 'Huấn luyện viên AI', href: '/ai-coach', icon: Bot },
  { name: 'Trò chơi nhỏ', href: '/mini-games', icon: Puzzle },
  { name: 'Chế độ đối kháng', href: '/battle', icon: Gamepad2 },
  { name: 'Giải đấu', href: '/tournament', icon: Medal },
  { name: 'Cửa hàng & Xu', href: '/shop', icon: Coins },
  { name: 'Phân tích', href: '/analytics', icon: BarChart3 },
  { name: 'Cộng đồng', href: '/community', icon: Users },
  { name: 'Bảng xếp hạng', href: '/leaderboard', icon: Trophy },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile menu button */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Menu className="w-6 h-6" />
        )}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 z-40 transform transition-transform duration-300 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full p-6">
          {/* Logo */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              SpeakFlow
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
              Learn Languages
            </p>
          </div>

          {/* Navigation - scrollable */}
          <nav className="flex-1 space-y-2 overflow-y-auto custom-scrollbar pr-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
          <Link
            href="/profile"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors mt-2"
          >
            <Settings className="w-5 h-5" />
            <span>Cài đặt</span>
          </Link>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
}

