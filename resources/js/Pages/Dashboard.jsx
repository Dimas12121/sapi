import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ activeYear, totalCows, totalMudhohi, mustahiqClaimed, mustahiqTotal }) {
    const percentage = mustahiqTotal > 0 ? Math.round((mustahiqClaimed / mustahiqTotal) * 100) : 0;

    return (
        <AuthenticatedLayout header="Dashboard Utama">
            <Head title="Dashboard" />

            <div className="max-w-7xl mx-auto space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800">Selamat Datang, Panitia! 👋</h1>
                        <p className="text-slate-500 mt-2">Berikut adalah ringkasan data pelaksanaan Qurban tahun {activeYear}.</p>
                    </div>
                    <div className="hidden md:block">
                        <div className="bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full font-semibold border border-emerald-100">
                            Tahun Aktif: {activeYear}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* Widget: Sapi */}
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl">🐄</div>
                        <div>
                            <h3 className="text-sm font-semibold text-slate-500 tracking-wider uppercase mb-1">Total Sapi</h3>
                            <div className="flex items-end gap-3 mt-2">
                                <p className="text-5xl font-extrabold text-[#0e3a2f]">{totalCows}</p>
                                <span className="text-slate-400 font-medium mb-1">Ekor</span>
                            </div>
                        </div>
                    </div>

                    {/* Widget: Mudhohi */}
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl">💳</div>
                        <div>
                            <h3 className="text-sm font-semibold text-slate-500 tracking-wider uppercase mb-1">Total Mudhohi</h3>
                            <div className="flex items-end gap-3 mt-2">
                                <p className="text-5xl font-extrabold text-emerald-600">{totalMudhohi}</p>
                                <span className="text-slate-400 font-medium mb-1">Orang</span>
                            </div>
                        </div>
                    </div>

                    {/* Widget: Progres Distribusi */}
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col justify-between hover:shadow-md transition-shadow">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-500 tracking-wider uppercase mb-1">Distribusi Daging</h3>
                            <div className="flex items-end gap-2 mt-2">
                                <p className="text-4xl font-extrabold text-blue-600">{mustahiqClaimed}</p>
                                <span className="text-xl font-bold text-slate-300">/ {mustahiqTotal}</span>
                            </div>
                        </div>
                        <div className="mt-5">
                            <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2">
                                <span>Progres</span>
                                <span>{percentage}%</span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-3">
                                <div className="bg-blue-500 h-3 rounded-full transition-all duration-1000" style={{ width: `${percentage}%` }}></div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
