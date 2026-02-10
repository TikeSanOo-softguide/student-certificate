import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from './utils';
import {
  LayoutDashboard,
  GraduationCap,
  BookOpen,
  Users,
  Menu,
  X,
  Bell,
  Search,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard, page: 'Dashboard' },
  { name: 'Students', icon: GraduationCap, page: 'Students' },
  { name: 'Courses', icon: BookOpen, page: 'Courses' },
  { name: 'Users', icon: Users, page: 'Users' },
];

export default function Layout({ children, currentPageName }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
      {/* Background elements */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/5 blur-3xl" />
      </div>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-50 h-full transition-all duration-300 ease-out',
          sidebarOpen ? 'w-64' : 'w-20',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="m-3 flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 shadow-2xl shadow-blue-500/5 backdrop-blur-xl">
          {/* Logo */}
          <div className="border-b border-white/10 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 shadow-lg shadow-blue-500/30">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              {sidebarOpen && (
                <span className="text-lg font-semibold tracking-tight text-white">EduPanel</span>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-2 p-4">
            {menuItems.map((item) => {
              const isActive = currentPageName === item.page;
              return (
                <Link
                  key={item.name}
                  to={createPageUrl(item.page)}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'group relative flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200',
                    isActive
                      ? 'border border-blue-400/20 bg-gradient-to-r from-blue-500/20 to-cyan-500/10 text-white'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  )}
                >
                  {isActive && (
                    <div className="absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-full bg-gradient-to-b from-blue-400 to-cyan-400" />
                  )}
                  <item.icon
                    className={cn(
                      'h-5 w-5 flex-shrink-0 transition-colors',
                      isActive ? 'text-blue-400' : 'group-hover:text-blue-400'
                    )}
                  />
                  {sidebarOpen && (
                    <>
                      <span className="font-medium">{item.name}</span>
                      {isActive && <ChevronRight className="ml-auto h-4 w-4 text-blue-400" />}
                    </>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Collapse Button - Desktop */}
          <div className="hidden border-t border-white/10 p-4 lg:block">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-slate-400 transition-all hover:bg-white/5 hover:text-white"
            >
              <Menu className="h-5 w-5" />
              {sidebarOpen && <span className="text-sm">Collapse</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div
        className={cn(
          'min-h-screen transition-all duration-300',
          sidebarOpen ? 'lg:pl-64' : 'lg:pl-20'
        )}
      >
        {/* App Bar */}
        <header className="sticky top-0 z-30 mx-3 mt-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 shadow-lg backdrop-blur-xl">
            <div className="flex items-center justify-between gap-4 px-6 py-4">
              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileOpen(true)}
                className="rounded-xl p-2 text-slate-400 transition-all hover:bg-white/10 hover:text-white lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>

              {/* Search Bar */}
              <div className="hidden max-w-md flex-1 sm:block">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search anything..."
                    className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-11 pr-4 text-white placeholder-slate-500 transition-all focus:border-blue-500/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  />
                </div>
              </div>

              {/* Right Actions */}
              <div className="flex items-center gap-3">
                <button className="relative rounded-xl p-2.5 text-slate-400 transition-all hover:bg-white/10 hover:text-white">
                  <Bell className="h-5 w-5" />
                  <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-500 ring-2 ring-slate-900" />
                </button>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 font-semibold text-white shadow-lg shadow-blue-500/20">
                  A
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-3 pt-6">{children}</main>
      </div>
    </div>
  );
}
