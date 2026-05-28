import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, usePage } from '@inertiajs/react';
import { useState, useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

export default function Index({ activeYear, recentClaims }) {
    const { data, setData, post, processing, reset } = useForm({
        unique_id: ''
    });
    const { errors, flash } = usePage().props;
    const inputRef = useRef(null);
    const [scannerActive, setScannerActive] = useState(false);

    useEffect(() => {
        if (!scannerActive && inputRef.current) {
            inputRef.current.focus();
        }
    }, [scannerActive]);

    useEffect(() => {
        let html5QrCode;
        let isProcessing = false;

        if (scannerActive) {
            if (!window.isSecureContext) {
                alert("Kamera tidak dapat diakses! Browser memblokir akses kamera pada koneksi HTTP (tidak aman). Silakan akses aplikasi melalui HTTPS atau localhost.");
                setScannerActive(false);
                return;
            }

            import('html5-qrcode').then(({ Html5Qrcode }) => {
                html5QrCode = new Html5Qrcode("reader");
                
                // Coba gunakan kamera belakang (environment) terlebih dahulu
                const startCamera = (cameraConfig) => {
                    html5QrCode.start(
                        cameraConfig, 
                        { fps: 10, qrbox: { width: 250, height: 250 } },
                        (decodedText) => {
                            if (isProcessing) return;
                            isProcessing = true;
                            
                            setData('unique_id', decodedText);
                            
                            if (html5QrCode.isScanning) {
                                html5QrCode.stop().then(() => {
                                    setScannerActive(false);
                                    import('@inertiajs/react').then(({ router }) => {
                                        router.post(route('scanner.claim'), { unique_id: decodedText }, {
                                            preserveScroll: true,
                                            onFinish: () => {
                                                reset('unique_id');
                                                isProcessing = false;
                                            }
                                        });
                                    });
                                }).catch(err => {
                                    console.error(err);
                                    setScannerActive(false);
                                });
                            }
                        },
                        (errorMessage) => {
                            // ignore background scan errors
                        }
                    ).catch((err) => {
                        console.error("Gagal memulai kamera dengan config:", cameraConfig, err);
                        // Jika gagal menggunakan kamera belakang, coba kamera depan (laptop default)
                        if (cameraConfig.facingMode === "environment") {
                            console.log("Mencoba fallback ke kamera depan (laptop)...");
                            startCamera({ facingMode: "user" });
                        } else {
                            alert("Kamera gagal dimulai. Pastikan perangkat memiliki kamera dan izin akses sudah diberikan di browser Anda.");
                            setScannerActive(false);
                        }
                    });
                };

                // Mulai dengan preferensi kamera belakang
                startCamera({ facingMode: "environment" });
            });
        }

        return () => {
            if (html5QrCode && html5QrCode.isScanning) {
                html5QrCode.stop().then(() => {
                    html5QrCode.clear();
                }).catch(console.error);
            }
        };
    }, [scannerActive]);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('scanner.claim'), {
            onSuccess: () => reset('unique_id'),
            preserveScroll: true
        });
    };

    return (
        <AuthenticatedLayout header="Scanner Distribusi Daging">
            <Head title="Scanner Distribusi" />

            <div className="max-w-4xl mx-auto space-y-6">
                
                {/* Alert Messages */}
                {flash?.success && (
                    <div className="bg-emerald-100 border border-emerald-300 text-emerald-800 px-6 py-4 rounded-2xl shadow-sm font-bold text-lg flex items-center gap-3 animate-bounce-short">
                        <span>✅</span> {flash.success}
                    </div>
                )}
                {errors.message && (
                    <div className="bg-red-100 border border-red-300 text-red-800 px-6 py-4 rounded-2xl shadow-sm font-bold text-lg flex items-center gap-3">
                        <span>❌</span> {errors.message}
                    </div>
                )}

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-8 text-center bg-[#0e3a2f] text-white flex justify-between items-center">
                        <div className="text-left">
                            <h2 className="text-3xl font-black mb-2 tracking-tight">SCAN KUPON WARGA</h2>
                            <p className="text-[#a3b8b0]">Sistem Anti-Dobel Klaim Distribusi Daging (Tahun {activeYear})</p>
                        </div>
                        <button 
                            type="button"
                            onClick={() => setScannerActive(!scannerActive)}
                            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-4 rounded-xl shadow-lg border border-emerald-500 transition-colors"
                        >
                            {scannerActive ? '🚫 Tutup Kamera' : '📷 Buka Kamera'}
                        </button>
                    </div>
                    
                    <div className="p-8 flex flex-col items-center">
                        <div className="w-full max-w-lg">
                            {scannerActive ? (
                                <div id="reader" className="w-full bg-slate-50 border-2 border-slate-200 rounded-2xl overflow-hidden mb-6"></div>
                            ) : null}

                            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                                <label className="text-center font-bold text-slate-600 text-sm">
                                    Masukkan ID Unik Kupon (Manual atau via Barcode Scanner Eksternal)
                                </label>
                                <input 
                                    ref={inputRef}
                                    type="text" 
                                    value={data.unique_id}
                                    onChange={e => setData('unique_id', e.target.value)}
                                    placeholder="Contoh: M-123"
                                    className="block w-full text-center text-4xl font-black uppercase py-4 rounded-2xl border-4 border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-0 transition-colors"
                                    required={!scannerActive}
                                    autoFocus
                                    disabled={processing || scannerActive}
                                />
                                <button 
                                    type="submit"
                                    disabled={processing || scannerActive || !data.unique_id}
                                    className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xl rounded-2xl shadow-lg shadow-emerald-600/30 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {processing ? 'Memproses...' : 'KLAIM DAGING'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* History Section */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                        <h3 className="text-lg font-bold text-slate-800">Riwayat Pengambilan Terakhir</h3>
                    </div>
                    <div className="p-0">
                        {recentClaims.length > 0 ? (
                            <ul className="divide-y divide-slate-100">
                                {recentClaims.map(claim => (
                                    <li key={claim.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="h-10 w-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center font-bold">
                                                ✓
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-800">{claim.name}</p>
                                                <p className="text-sm text-slate-500">{claim.rt_rw || 'Tidak ada RT/RW'} • M-{claim.id}</p>
                                            </div>
                                        </div>
                                        <div className="text-sm font-semibold text-emerald-600">
                                            Selesai
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="p-8 text-center text-slate-500">
                                Belum ada daging yang diserahkan.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
