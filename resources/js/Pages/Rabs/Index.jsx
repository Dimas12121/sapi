import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, usePage } from '@inertiajs/react';

export default function Index({ rabs, activeYear }) {
    const { data, setData, post, processing, reset } = useForm({
        description: '',
        amount: '',
        type: 'income',
        year: activeYear
    });

    const { flash } = usePage().props;

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('rabs.store'), {
            onSuccess: () => reset('description', 'amount')
        });
    };

    const handleDelete = (id) => {
        if(confirm('Apakah Anda yakin ingin menghapus transaksi ini?')) {
            import('@inertiajs/react').then(({ router }) => {
                router.delete(route('rabs.destroy', id));
            });
        }
    };

    const totalPemasukan = rabs.filter(r => r.type === 'income').reduce((sum, r) => sum + Number(r.amount), 0);
    const totalPengeluaran = rabs.filter(r => r.type === 'expense').reduce((sum, r) => sum + Number(r.amount), 0);
    const saldo = totalPemasukan - totalPengeluaran;

    return (
        <AuthenticatedLayout header="Laporan RAB Keuangan">
            <Head title="Keuangan" />
            
            <div className="max-w-7xl mx-auto space-y-6">
                {flash?.success && (
                    <div className="bg-emerald-100 border border-emerald-300 text-emerald-800 px-6 py-4 rounded-2xl shadow-sm font-bold text-sm flex items-center gap-3">
                        <span>✅</span> {flash.success}
                    </div>
                )}

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
                        <h4 className="text-sm font-bold text-slate-500 uppercase">Total Pemasukan</h4>
                        <div className="mt-2 flex items-baseline gap-2">
                            <span className="text-2xl font-black text-emerald-600">Rp {totalPemasukan.toLocaleString('id-ID')}</span>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
                        <h4 className="text-sm font-bold text-slate-500 uppercase">Total Pengeluaran</h4>
                        <div className="mt-2 flex items-baseline gap-2">
                            <span className="text-2xl font-black text-red-600">Rp {totalPengeluaran.toLocaleString('id-ID')}</span>
                        </div>
                    </div>
                    <div className="bg-[#0e3a2f] p-6 rounded-2xl shadow-lg border border-[#0a2e25] flex flex-col justify-between">
                        <h4 className="text-sm font-bold text-emerald-300 uppercase">Saldo Akhir</h4>
                        <div className="mt-2 flex items-baseline gap-2">
                            <span className="text-3xl font-black text-white">Rp {saldo.toLocaleString('id-ID')}</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Add Transaction Form */}
                    <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden h-max">
                        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                            <h3 className="text-lg font-bold text-slate-800">Catat Transaksi</h3>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">Tipe Transaksi</label>
                                <select 
                                    value={data.type} 
                                    onChange={e => setData('type', e.target.value)}
                                    className="block w-full rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-emerald-500 transition-colors"
                                >
                                    <option value="income">Pemasukan (+)</option>
                                    <option value="expense">Pengeluaran (-)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">Deskripsi</label>
                                <input 
                                    type="text" 
                                    value={data.description} 
                                    onChange={e => setData('description', e.target.value)}
                                    placeholder="Cth: Beli Kantong Kresek"
                                    className="block w-full rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-emerald-500 transition-colors"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-slate-700 mb-1">Jumlah (Rp)</label>
                                <input 
                                    type="number" 
                                    value={data.amount} 
                                    onChange={e => setData('amount', e.target.value)}
                                    placeholder="Cth: 150000"
                                    className="block w-full rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-emerald-500 transition-colors"
                                    required
                                />
                            </div>
                            <button 
                                type="submit" 
                                disabled={processing}
                                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-sm shadow-emerald-200 transition-all disabled:opacity-70"
                            >
                                {processing ? 'Menyimpan...' : 'Simpan Transaksi'}
                            </button>
                        </form>
                    </div>

                    {/* Table View */}
                    <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                            <h3 className="text-lg font-bold text-slate-800">Rincian Anggaran (Tahun {activeYear})</h3>
                            <span className="bg-emerald-100 text-emerald-700 py-1 px-3 rounded-full text-sm font-bold">Total Record: {rabs.length}</span>
                        </div>
                        
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-slate-100">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Tanggal</th>
                                        <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Deskripsi</th>
                                        <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Jumlah (Rp)</th>
                                        <th className="px-6 py-4 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-slate-50">
                                    {rabs.map(r => (
                                        <tr key={r.id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                                {new Date(r.created_at).toLocaleDateString('id-ID')}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-bold text-slate-800">{r.description}</div>
                                                <div className="text-xs text-slate-400 mt-1">{r.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right">
                                                <div className={`text-sm font-bold ${r.type === 'income' ? 'text-emerald-600' : 'text-red-600'}`}>
                                                    {r.type === 'income' ? '+' : '-'} {Number(r.amount).toLocaleString('id-ID')}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                <button 
                                                    onClick={() => handleDelete(r.id)}
                                                    className="text-red-500 hover:text-red-700 font-bold text-sm transition-colors"
                                                >
                                                    Hapus
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {rabs.length === 0 && (
                                        <tr>
                                            <td colSpan="4" className="px-6 py-12 text-center text-slate-500">
                                                Belum ada data transaksi.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
