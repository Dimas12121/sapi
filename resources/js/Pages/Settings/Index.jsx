import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Index({ settings }) {
    const { data, setData, post, processing } = useForm({
        active_year: settings.active_year || new Date().getFullYear(),
        fonnte_token: settings.fonnte_token || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('settings.store'));
    };

    return (
        <AuthenticatedLayout header="Pengaturan Sistem">
            <Head title="Pengaturan Sistem" />

            <div className="max-w-4xl mx-auto space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                        <h3 className="text-lg font-bold text-slate-800">Konfigurasi Aplikasi</h3>
                        <p className="text-sm text-slate-500 mt-1">Ubah tahun aktif qurban dan koneksi WhatsApp API.</p>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="p-6 space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Tahun Aktif Pelaksanaan Qurban</label>
                            <input 
                                type="number" 
                                value={data.active_year} 
                                onChange={e => setData('active_year', e.target.value)} 
                                className="block w-full max-w-md rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-emerald-500 transition-colors" 
                                required 
                            />
                            <p className="text-xs text-slate-500 mt-1.5">Data sapi, pendaftar, dan laporan akan difilter berdasarkan tahun ini.</p>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Fonnte API Token (WhatsApp Blast)</label>
                            <input 
                                type="text" 
                                value={data.fonnte_token} 
                                onChange={e => setData('fonnte_token', e.target.value)} 
                                className="block w-full max-w-md rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-emerald-500 transition-colors" 
                                placeholder="Masukkan Token Fonnte..."
                            />
                            <p className="text-xs text-slate-500 mt-1.5">
                                Token ini digunakan untuk mengirim pesan WA otomatis. Dapatkan dari <a href="https://fonnte.com" target="_blank" className="text-emerald-600 hover:underline">fonnte.com</a>.
                            </p>
                        </div>

                        <div className="pt-4 border-t border-slate-100">
                            <button 
                                type="submit" 
                                disabled={processing} 
                                className="inline-flex justify-center items-center py-2.5 px-6 rounded-xl shadow-sm shadow-emerald-200 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all"
                            >
                                {processing ? 'Menyimpan...' : 'Simpan Pengaturan'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
