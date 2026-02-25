import React from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, BookOpen, ClipboardCheck, Library, User, CheckCircle, AlertCircle } from 'lucide-react';
import { clsx } from 'clsx';

export const Shell = () => {
    const location = useLocation();
    const isDashboard = location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/history') || location.pathname.startsWith('/results');

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: BookOpen, label: 'Practice', path: '/practice' },
        { icon: ClipboardCheck, label: 'Assessments', path: '/assessments' },
        { icon: Library, label: 'Resources', path: '/resources' },
        { icon: User, label: 'Profile', path: '/profile' },
        { icon: Library, label: 'History', path: '/history' },
    ];

    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Top Bar - KodNest DS */}
            <header className="top-bar">
                <div className="flex items-center gap-16">
                    <span className="font-serif text-24 font-bold tracking-tight">KODNEST</span>
                    <span className="w-1 h-24 bg-[#E5E5E5]" />
                    <span className="text-14 text-[#666]">Premium Build System</span>
                </div>

                <div className="flex items-center gap-16 text-14 font-medium">
                    <span className="text-[#666]">Step 03 / 05</span>
                    <div className="px-12 py-4 bg-accent/10 text-accent border border-accent/20 rounded-full text-12">
                        SHIPPED
                    </div>
                </div>
            </header>

            <div className="flex flex-1">
                {/* Sidebar */}
                <aside className="w-[240px] border-r border-[#E5E5E5] bg-white flex flex-col">
                    <div className="p-24 border-b border-[#E5E5E5]">
                        <h2 className="font-serif text-20">Placement Prep</h2>
                    </div>
                    <nav className="p-16 space-y-4 flex-1">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) => clsx(
                                    "flex items-center gap-12 px-16 py-12 text-14 font-medium transition-all duration-150 ease-in-out",
                                    isActive ? "bg-accent text-white" : "text-[#666] hover:bg-[#F5F5F5]"
                                )}
                            >
                                <item.icon size={18} />
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>
                    <div className="p-24 border-t border-[#E5E5E5] flex items-center gap-12">
                        <div className="w-32 h-32 bg-accent/10 rounded-full flex items-center justify-center text-accent font-bold text-12">
                            JD
                        </div>
                        <div className="text-12">
                            <p className="font-bold">John Doe</p>
                            <p className="text-[#666]">Premium Member</p>
                        </div>
                    </div>
                </aside>

                <main className="flex-1 flex flex-col overflow-auto pb-64">
                    <Outlet />
                </main>
            </div>

            {/* Proof Footer - KodNest DS */}
            <footer className="proof-footer">
                <div className="flex items-center justify-between gap-40">
                    <div className="flex items-center gap-24">
                        <div className="flex items-center gap-8">
                            <CheckCircle size={16} className="text-success" />
                            <span className="text-12 font-medium">UI BUILT</span>
                        </div>
                        <div className="flex items-center gap-8">
                            <CheckCircle size={16} className="text-success" />
                            <span className="text-12 font-medium">LOGIC WORKING</span>
                        </div>
                        <div className="flex items-center gap-8">
                            <div className="w-16 h-16 border border-[#CCC] rounded-sm" />
                            <span className="text-12 font-medium">TEST PASSED</span>
                        </div>
                        <div className="flex items-center gap-8">
                            <div className="w-16 h-16 border border-[#CCC] rounded-sm" />
                            <span className="text-12 font-medium">DEPLOYED</span>
                        </div>
                    </div>
                    <div className="flex-1 max-w-[400px]">
                        <input
                            type="text"
                            placeholder="Enter proof ID or status..."
                            className="w-full bg-[#F5F5F5] border border-[#E5E5E5] px-12 py-8 text-12 outline-none focus:border-accent"
                        />
                    </div>
                </div>
            </footer>
        </div>
    );
};
