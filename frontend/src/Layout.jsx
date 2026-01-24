import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
    Menu,
    X,
    ChevronRight,
    GraduationCap,
    LayoutDashboard,
    BookOpen,
    Users,
    LogOut
} from 'lucide-react';
import { cn } from "@/lib/utils";

const menuItems = [
    { path: '/dashboard', name: 'စီမံခန့်ခွဲမှုဇယား', icon: LayoutDashboard },
    { path: '/students', name: '‌ကျောင်းသားများ', icon: GraduationCap },
    { path: '/courses', name: 'သင်တန်းသားများ', icon: BookOpen },
    { path: '/users', name: 'အသုံးပြုသူများ', icon: Users },
    { path: null, name: 'အပြင်ထွက်မယ်', icon: LogOut }
];

export default function Layout() {
    const location = useLocation();
    const currentPageName = location.pathname;
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const textColor = "#FF9B00";

    return (
        <div className="fixed inset-0 z-0">
            {/* Green Glass Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/30 via-teal-800/20 to-green-900/30 backdrop-blur-3xl">
                {/* <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-blob animation-delay-2000" /> */}
            </div>

            {/* Mobile Overlay */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={cn(
                    "fixed top-0 left-0 h-full z-50 transition-all duration-300",
                    sidebarOpen ? "w-64" : "w-30",
                    mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
                )}
            >
                <div className="h-full m-3 rounded-2xl bg-[#0F2D28]/85 backdrop-blur-xl border border-[#2EE6C5]/20 shadow-2xl flex flex-col">
                    {/* Logo */}
                    <div className="p-6 border-b border-[#2EE6C5]/20">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2EE6C5] to-[#5AF0D2] flex items-center justify-center">
                                <GraduationCap className="w-5 h-5 text-black" />
                            </div>
                            {sidebarOpen && (
                                <span className="text-lg font-semibold" style={{ color: textColor }} >
                                    SoftGuide
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 p-4 space-y-2">
                        {menuItems.map(item => {
                            const isActive = currentPageName === item.path;

                            return (
                                <Link
                                    key={item.name}
                                    to={item.path}
                                    onClick={() => setMobileOpen(false)}
                                    className={cn(
                                        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative",
                                        isActive
                                            ? "bg-gradient-to-r from-[#344F1F]/20 to-[#2B451A]/50 border border-[#344F1F]/40"
                                            : "hover:bg-white/5"
                                    )}
                                    style={{ color: textColor }}
                                >
                                    {isActive && (
                                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-full" style={{ background: textColor }} />
                                    )}
                                    <item.icon className="w-5 h-5 flex-shrink-0 transition-colors" style={{ color: textColor }} />
                                   {sidebarOpen && (
                                    <div className="flex items-center w-full">
                                        <span className="font-medium">{item.name}</span>
                                        {isActive && <ChevronRight className="w-4 h-4 ml-auto" style={{ color: textColor }} />}
                                    </div>
                                    )}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Collapse Button - Desktop */}
                    <div className="p-4 border-t border-white/10 hidden lg:block">
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl hover:bg-white/5 transition-all"
                            style={{ color: textColor }}
                        >
                            <Menu className="w-5 h-5" style={{ color: textColor }} />
                            {sidebarOpen && <span className="text-sm">ပိတ်ရန်</span>}
                        </button>
                    </div>
                </div>
            </aside>
                

            {/* Main Content */}
            <div className={cn(
                "transition-all duration-300 min-h-screen relative z-10",
                sidebarOpen ? "lg:pl-64" : "lg:pl-20"
            )}>        
                {/* Page Content */}
                <main className="p-3 pt-8">
                {/* Header */}
                <header className="sticky top-0 z-30 mx-3 mt-3 px-4">
                    {/* <div className="rounded-2xl bg-gradient-to-br from-emerald-900/5 via-teal-800/10 to-green-900/20 backdrop-blur-2xl border border-[#2EE6C5]/20"> */}
                    <div className="rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10">
                        <div className="px-3 py-1.5 flex items-center justify-between">
 
                            {/* Logo */}
                            <div className="flex items-end gap-2">
                                {/* <span className="font-semibold text-base" style={{ color: textColor }}>သင်တန်းသားများ</span>် */}
                            </div>
 
                            {/* Mobile Menu */}
                            <button
                                onClick={() => setMobileOpen(true)}
                                className="lg:hidden p-2 rounded-xl hover:bg-white/20 transition-all"
                                style={{ color: textColor }}
                            >
                                <Menu className="w-5 h-5" style={{ color: textColor }} />
                            </button>
 
                            {/* Avatar */}
                            <div className="relative">
                                <button
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                    className="w-9 h-9 rounded-full overflow-hidden border-2 border-white/30 shadow-lg backdrop-blur-sm"
                                >
                                    <img
                                        src="https://randomuser.me/api/portraits/men/75.jpg"
                                        alt="User avatar"
                                        className="w-full h-full object-cover"
                                    />
                                </button>
{/*  
                                {dropdownOpen && (
                                    <div className="absolute right-0 mt-2 w-32 bg-gradient-to-b from-emerald-900/90 to-teal-800/90 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl text-sm text-white/90">
                                        <button
                                            onClick={() => setDropdownOpen(false)}
                                            className="w-full text-left px-4 py-2 hover:bg-white/10 rounded-t-xl transition-colors"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                )} */}
                            </div>
                        </div>
                    </div>
                </header>
                    {/* <div className="rounded-2xl bg-gradient-to-br from-emerald-900/20 via-teal-800/15 to-green-900/25 backdrop-blur-xl border border-white/20 shadow-xl min-h-[calc(100vh-120px)]"> */}
                        <div className="p-8">
                            <Outlet />
                        </div>
                    {/* </div> */}
                </main>
            </div>
            {/* Tailwind Animations */}
            <style>
                {`
                @keyframes blob {
                    0%, 100% { transform: translate(0px, 0px) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                }
                .animate-blob {
                    animation: blob 8s infinite;
                }
                .animation-delay-2000 { animation-delay: 2s; }
                .animation-delay-4000 { animation-delay: 4s; }
                
                /* Glass effect enhancement */
                .glass-effect {
                    background: rgba(16, 185, 129, 0.15);
                    backdrop-filter: blur(20px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }
                `}
            </style>
        </div>
    );
}