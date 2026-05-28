import { Head, Link } from '@inertiajs/react';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    return (
        <>
            <Head title="Selamat Datang" />
            <div className="min-h-screen bg-slate-50 text-slate-900 relative overflow-hidden font-sans">
                
                {/* Abstract Background Blobs */}
                <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
                <div className="absolute top-[20%] right-[-10%] w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-[-10%] left-[20%] w-80 h-80 bg-teal-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
                
                {/* Navbar */}
                <header className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <ApplicationLogo className="w-12 h-12 text-[#0e3a2f] fill-current" />
                        <span className="text-2xl font-extrabold text-[#0e3a2f] tracking-tight">QURBAN APP</span>
                    </div>
                    <nav className="flex gap-4">
                        {auth.user ? (
                            <Link
                                href={route('dashboard')}
                                className="px-6 py-2.5 rounded-full bg-[#0e3a2f] text-white font-bold hover:bg-[#0a2a22] transition-colors shadow-lg shadow-emerald-900/20"
                            >
                                Buka Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="px-6 py-2.5 rounded-full border-2 border-[#0e3a2f] text-[#0e3a2f] font-bold hover:bg-slate-100 transition-colors"
                                >
                                    Masuk
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="px-6 py-2.5 rounded-full bg-[#0e3a2f] text-white font-bold hover:bg-[#0a2a22] transition-colors shadow-lg shadow-emerald-900/20 hidden sm:inline-block"
                                >
                                    Daftar Panitia
                                </Link>
                            </>
                        )}
                    </nav>
                </header>

                {/* Hero Section */}
                <main className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32 flex flex-col items-center text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 font-semibold text-sm mb-8 border border-emerald-200">
                        <span className="flex h-2 w-2 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        Sistem Informasi Qurban Terpadu 1447 H
                    </div>
                    
                    <h1 className="text-5xl md:text-7xl font-black text-[#0e3a2f] tracking-tight max-w-4xl leading-tight mb-6">
                        Kelola Qurban Lebih <span className="text-emerald-600">Mudah</span> & <span className="text-emerald-600">Transparan</span>
                    </h1>
                    
                    <p className="text-xl text-slate-600 max-w-2xl mb-12 leading-relaxed">
                        Platform manajemen kurban cerdas untuk panitia masjid. Lacak pendaftar, cetak ID card, blast WhatsApp, hingga manajemen stok daging warga dalam satu aplikasi.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            href={route('register')}
                            className="px-8 py-4 rounded-2xl bg-emerald-600 text-white font-bold text-lg hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/30 hover:-translate-y-1 flex items-center justify-center gap-2"
                        >
                            Mulai Gunakan Gratis
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                        </Link>
                    </div>

                    {/* App Preview Mockup (CSS representation) */}
                    <div className="mt-20 w-full max-w-5xl bg-white p-4 rounded-[2rem] shadow-2xl border border-slate-200 transform md:rotate-[-1deg] hover:rotate-0 transition-transform duration-500">
                        <div className="rounded-[1.5rem] overflow-hidden bg-slate-50 border border-slate-100 aspect-video flex flex-col relative">
                            {/* Fake browser header */}
                            <div className="h-10 border-b border-slate-200 flex items-center px-4 gap-2 bg-white">
                                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                                <div className="w-3 h-3 rounded-full bg-green-400"></div>
                            </div>
                            {/* Fake app content */}
                            <div className="flex-1 flex p-6 gap-6">
                                <div className="w-1/4 h-full bg-[#0e3a2f] rounded-xl hidden md:block"></div>
                                <div className="flex-1 flex flex-col gap-4">
                                    <div className="h-20 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center px-6">
                                        <div className="w-1/3 h-6 bg-slate-100 rounded-md"></div>
                                    </div>
                                    <div className="flex gap-4">
                                        <div className="h-32 flex-1 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center p-4">
                                            <div className="w-12 h-12 bg-emerald-100 rounded-full mb-2"></div>
                                            <div className="w-2/3 h-4 bg-slate-100 rounded-sm"></div>
                                        </div>
                                        <div className="h-32 flex-1 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center p-4">
                                            <div className="w-12 h-12 bg-blue-100 rounded-full mb-2"></div>
                                            <div className="w-1/2 h-4 bg-slate-100 rounded-sm"></div>
                                        </div>
                                        <div className="h-32 flex-1 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col justify-center p-4">
                                            <div className="w-12 h-12 bg-orange-100 rounded-full mb-2"></div>
                                            <div className="w-3/4 h-4 bg-slate-100 rounded-sm"></div>
                                        </div>
                                    </div>
                                    <div className="flex-1 bg-white rounded-xl border border-slate-200 p-6 flex flex-col gap-3">
                                        <div className="w-full h-8 bg-slate-100 rounded-md"></div>
                                        <div className="w-full h-8 bg-slate-50 rounded-md"></div>
                                        <div className="w-full h-8 bg-slate-100 rounded-md"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}
