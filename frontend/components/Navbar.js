'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', emoji: '🏠' },
  { href: '/reminders', label: 'Reminders', emoji: '⏰' },
  { href: '/ai-messages', label: 'AI', emoji: '🤖' },
  { href: '/settings', label: 'Settings', emoji: '⚙️' },
];

export default function Navbar({ user }) {
  const pathname = usePathname();

  return (
    <nav className="bg-white border-b border-navy/10 sticky top-0 z-50 backdrop-blur-md max-md:fixed max-md:bottom-0 max-md:top-auto max-md:left-0 max-md:right-0 max-md:border-b-0 max-md:border-t">
      <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between max-md:justify-center">
        {/* Logo - hidden on mobile */}
        <Link href="/dashboard" className="flex items-center gap-2 no-underline max-md:hidden">
          <span className="text-3xl">💧</span>
          <span className="text-xl font-bold bg-gradient-to-r from-aqua to-coral bg-clip-text text-transparent">
            AquaChopper
          </span>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-2 max-md:justify-around max-md:w-full">
          {NAV_ITEMS.map(({ href, label, emoji }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl no-underline font-medium transition-all duration-150 relative max-md:flex-col max-md:gap-1 max-md:px-2 ${
                pathname === href ? 'text-aqua' : 'text-navy hover:bg-aqua/10'
              }`}
            >
              <span className="text-lg">{emoji}</span>
              <span className="text-sm max-md:text-xs">{label}</span>
              {pathname === href && (
                <motion.div 
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-aqua rounded-full max-md:-bottom-1 max-md:top-auto"
                  layoutId="activeNav"
                />
              )}
            </Link>
          ))}
        </div>

        {/* User Avatar - hidden on mobile */}
        <div className="flex items-center max-md:hidden">
          {user && (
            <div className="w-9 h-9 flex items-center justify-center bg-gradient-to-br from-aqua to-aqua-dark text-white font-semibold rounded-full text-sm">
              {user.name?.[0]?.toUpperCase() || '👤'}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
