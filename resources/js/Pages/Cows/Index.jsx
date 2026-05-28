import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Index({ cows, activeYear }) {
    const { data, setData, post, processing } = useForm({
        name: '', weight: '', group: '', price: '', year: activeYear
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('cows.store'));
    };

    return (
        <AuthenticatedLayout header="Manajemen Sapi Qurban">
            <Head title="Manajemen Sapi" />

            <div className="max-w-7xl mx-auto space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                        <h3 className="text-lg font-bold text-slate-800">Tambah Sapi Baru</h3>
                        <p className="text-sm text-slate-500 mt-1">Daftarkan sapi yang akan disembelih tahun ini.</p>
                    </div>
                    <form onSubmit={handleSubmit} className="p-6 flex flex-col md:flex-row gap-4 items-end">
                        <div className="flex-1 w-full">
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kode/Nama Sapi</label>
                            <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className="block w-full rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-emerald-500 transition-colors" required placeholder="Cth: SP-001 atau Sapi Haji Fulan" />
                        </div>
                        <button type="submit" disabled={processing} className="w-full md:w-auto inline-flex justify-center items-center py-2.5 px-6 rounded-xl shadow-sm shadow-emerald-200 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all">
                            + Tambah Sapi
                        </button>
                    </form>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <h3 className="text-lg font-bold text-slate-800">Daftar Sapi (Tahun {activeYear})</h3>
                        <span className="bg-emerald-100 text-emerald-700 py-1 px-3 rounded-full text-sm font-bold">Total: {cows.length} Ekor</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-100">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Identitas Sapi</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Status Pemotongan</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Ubah Status</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-slate-50">
                                {cows.map(cow => (
                                    <tr key={cow.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 flex-shrink-0 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xl">
                                                    🐄
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-bold text-slate-800">{cow.name}</div>
                                                    <div className="text-xs text-slate-500 mt-0.5">Terdaftar {activeYear}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full ${
                                                cow.status === 'Selesai' ? 'bg-emerald-100 text-emerald-700' :
                                                cow.status === 'Dikuliti' ? 'bg-blue-100 text-blue-700' :
                                                cow.status === 'Disembelih' ? 'bg-orange-100 text-orange-700' :
                                                'bg-slate-100 text-slate-700'
                                            }`}>
                                                {cow.status || 'Pending'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <select
                                                value={cow.status || ''}
                                                onChange={(e) => {
                                                    if(confirm('Ubah status sapi ini? Aksi ini akan mengirim notifikasi WA ke mudhohi terkait.')) {
                                                        import('@inertiajs/react').then(({ router }) => {
                                                            router.put(route('cows.update', cow.id), { status: e.target.value });
                                                        });
                                                    }
                                                }}
                                                className="block w-40 rounded-xl border-slate-200 bg-slate-50 text-sm focus:bg-white focus:border-emerald-500 focus:ring-emerald-500 transition-colors"
                                            >
                                                <option value="Pending">Pending</option>
                                                <option value="Disembelih">Disembelih</option>
                                                <option value="Dikuliti">Dikuliti</option>
                                                <option value="Selesai">Selesai</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                                {cows.length === 0 && (
                                    <tr>
                                        <td colSpan="3" className="px-6 py-12 text-center text-slate-500">
                                            Belum ada data sapi.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
