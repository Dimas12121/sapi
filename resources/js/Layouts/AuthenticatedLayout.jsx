import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import { useState } from 'react';

export default function AuthenticatedLayout({ user, header, children }) {
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    const SidebarLink = ({ href, active, icon, children }) => (
        <Link
            href={href}
            className={`flex items-center px-4 py-3 my-1 rounded-xl transition-colors duration-200 ${
                active 
                    ? 'bg-emerald-600/20 text-emerald-400 font-semibold' 
                    : 'text-[#a3b8b0] hover:bg-white/5 hover:text-white'
            }`}
        >
            <span className="mr-3">{icon}</span>
            {children}
        </Link>
    );

    const SidebarGroup = ({ title }) => (
        <div className="px-4 mt-6 mb-2 text-xs font-bold tracking-wider text-[#6b8c80] uppercase">
            {title}
        </div>
    );

    return (
        <div className="min-h-screen bg-[#f3f7f5] flex">
            {/* Sidebar (Desktop) */}
            <aside className="hidden lg:flex w-72 flex-col bg-[#0e3a2f] border-r border-[#0a2e25] h-screen sticky top-0 shadow-2xl z-20">
                <div className="flex items-center justify-center h-20 border-b border-[#134d3f] px-6">
                    <Link href="/" className="flex items-center gap-3">
                        <ApplicationLogo className="h-10 w-10 text-emerald-500 fill-current" />
                        <span className="text-xl font-bold text-white tracking-wide">QURBAN APP</span>
                    </Link>
                </div>

                <div className="flex-1 overflow-y-auto px-4 py-4 scrollbar-hide">
                    <SidebarGroup title="DASHBOARD" />
                    <SidebarLink href={route('dashboard')} active={route().current('dashboard')} icon="📊">
                        Dashboard Utama
                    </SidebarLink>

                    <SidebarGroup title="DATA MASTER" />
                    <SidebarLink href={route('cows.index')} active={route().current('cows.*')} icon="🐄">
                        Data Sapi
                    </SidebarLink>

                    <SidebarGroup title="MANAJEMEN QURBAN" />
                    <SidebarLink href={route('panitias.index')} active={route().current('panitias.*')} icon="👔">
                        Manajemen Panitia
                    </SidebarLink>
                    <SidebarLink href={route('mudhohis.index')} active={route().current('mudhohis.*')} icon="💳">
                        Pendaftar (Mudhohi)
                    </SidebarLink>
                    <SidebarLink href={route('mustahiqs.index')} active={route().current('mustahiqs.*')} icon="🎟️">
                        Data Warga (Mustahiq)
                    </SidebarLink>
                    <SidebarLink href={route('scanner.index')} active={route().current('scanner.*')} icon="📷">
                        Scanner Distribusi
                    </SidebarLink>

                    <SidebarGroup title="LAPORAN & KAS" />
                    <SidebarLink href={route('rabs.index')} active={route().current('rabs.*')} icon="💰">
                        Laporan RAB
                    </SidebarLink>

                    <SidebarGroup title="SISTEM" />
                    <SidebarLink href={route('settings.index')} active={route().current('settings.*')} icon="⚙️">
                        Pengaturan Sistem
                    </SidebarLink>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-h-screen">
                {/* Top Navbar */}
                <header className="bg-white border-b border-slate-200 h-20 flex items-center justify-between px-8 shadow-sm sticky top-0 z-10">
                    <div className="flex items-center gap-4">
                        <h2 className="text-xl font-bold text-slate-800 tracking-tight">
                            {header}
                        </h2>
                    </div>
                    
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
                            <div className="h-8 w-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>
                            <span className="text-sm font-semibold text-slate-700">{user?.name}</span>
                        </div>
                        <Link href={route('logout')} method="post" as="button" className="text-sm font-medium text-red-500 hover:text-red-700 transition-colors">
                            Keluar
                        </Link>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-8 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
