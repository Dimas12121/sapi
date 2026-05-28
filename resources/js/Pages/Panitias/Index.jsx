import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { QRCodeSVG } from 'qrcode.react';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { useState } from 'react';

export default function Index({ panitias, activeYear }) {
    const { data, setData, post, processing, reset } = useForm({
        name: '', email: '', password: '', role: 'Anggota'
    });
    
    const [generatingPDF, setGeneratingPDF] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('panitias.store'), { onSuccess: () => reset() });
    };

    const generateIDCard = async (panitia) => {
        try {
            const pdfDoc = await PDFDocument.create();
            const page = pdfDoc.addPage([204, 324]); // ID Card size ~ 54mm x 85mm
            const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
            const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

            // Background
            page.drawRectangle({
                x: 0, y: 0, width: 204, height: 324,
                color: rgb(0.95, 0.97, 0.96)
            });

            // Header Banner
            page.drawRectangle({
                x: 0, y: 250, width: 204, height: 74,
                color: rgb(0.06, 0.22, 0.18) // Deep Forest Green
            });

            page.drawText('PANITIA QURBAN', { x: 30, y: 295, size: 16, font: boldFont, color: rgb(1, 1, 1) });
            page.drawText(`Tahun ${activeYear}`, { x: 75, y: 275, size: 10, font: boldFont, color: rgb(0.6, 0.8, 0.7) });

            // Photo placeholder
            page.drawRectangle({
                x: 52, y: 130, width: 100, height: 100,
                color: rgb(0.8, 0.8, 0.8),
                borderColor: rgb(0.06, 0.22, 0.18),
                borderWidth: 2
            });
            page.drawText('FOTO', { x: 85, y: 175, size: 12, font: boldFont, color: rgb(0.5, 0.5, 0.5) });

            // Name & Role
            const nameWidth = font.widthOfTextAtSize(panitia.name, 14);
            const nameX = (204 - nameWidth) / 2;
            page.drawText(panitia.name, { x: nameX, y: 100, size: 14, font: boldFont, color: rgb(0.1, 0.1, 0.1) });
            
            const roleWidth = font.widthOfTextAtSize(panitia.role, 12);
            const roleX = (204 - roleWidth) / 2;
            page.drawText(panitia.role, { x: roleX, y: 80, size: 12, font: boldFont, color: rgb(0.06, 0.6, 0.4) });

            // Footer
            page.drawRectangle({
                x: 0, y: 0, width: 204, height: 30,
                color: rgb(0.06, 0.22, 0.18)
            });
            page.drawText('Masjid Al-Ikhlas', { x: 60, y: 10, size: 10, font: boldFont, color: rgb(1, 1, 1) });

            const pdfBytes = await pdfDoc.save();
            const blob = new Blob([pdfBytes], { type: 'application/pdf' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `IDCard_${panitia.name}.pdf`;
            link.click();
        } catch (error) {
            console.error(error);
            alert("Gagal membuat ID Card.");
        }
    };
    
    const generateSemuaIDCard = async () => {
        setGeneratingPDF(true);
        try {
            const pdfDoc = await PDFDocument.create();
            const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
            const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
            
            // A4 Size: 595.28 x 841.89
            const pageWidth = 595.28;
            const pageHeight = 841.89;
            const margin = 20;
            const cardsPerRow = 2;
            const cardsPerCol = 2;
            const cardsPerPage = cardsPerRow * cardsPerCol;
            
            const cardWidth = 204;
            const cardHeight = 324;

            let page = pdfDoc.addPage([pageWidth, pageHeight]);
            let x = 70;
            let y = pageHeight - margin - cardHeight - 20;
            let count = 0;

            for (let i = 0; i < panitias.length; i++) {
                const panitia = panitias[i];
                
                if (count > 0 && count % cardsPerPage === 0) {
                    page = pdfDoc.addPage([pageWidth, pageHeight]);
                    x = 70;
                    y = pageHeight - margin - cardHeight - 20;
                } else if (count > 0 && count % cardsPerRow === 0) {
                    x = 70;
                    y -= cardHeight + 40;
                } else if (count % cardsPerRow !== 0) {
                    x += cardWidth + 40;
                }

                // Draw Card
                // Background
                page.drawRectangle({
                    x, y, width: cardWidth, height: cardHeight,
                    color: rgb(0.95, 0.97, 0.96),
                    borderColor: rgb(0,0,0),
                    borderWidth: 1
                });

                // Header Banner
                page.drawRectangle({
                    x, y: y + 250, width: cardWidth, height: 74,
                    color: rgb(0.06, 0.22, 0.18) // Deep Forest Green
                });

                page.drawText('PANITIA QURBAN', { x: x + 30, y: y + 295, size: 16, font: boldFont, color: rgb(1, 1, 1) });
                page.drawText(`Tahun ${activeYear}`, { x: x + 75, y: y + 275, size: 10, font: boldFont, color: rgb(0.6, 0.8, 0.7) });

                // Photo placeholder
                page.drawRectangle({
                    x: x + 52, y: y + 130, width: 100, height: 100,
                    color: rgb(0.8, 0.8, 0.8),
                    borderColor: rgb(0.06, 0.22, 0.18),
                    borderWidth: 2
                });
                page.drawText('FOTO', { x: x + 85, y: y + 175, size: 12, font: boldFont, color: rgb(0.5, 0.5, 0.5) });

                // Name & Role
                const nameWidth = font.widthOfTextAtSize(panitia.name, 14);
                const nameX = x + (cardWidth - nameWidth) / 2;
                page.drawText(panitia.name, { x: nameX, y: y + 100, size: 14, font: boldFont, color: rgb(0.1, 0.1, 0.1) });
                
                const roleWidth = font.widthOfTextAtSize(panitia.role, 12);
                const roleX = x + (cardWidth - roleWidth) / 2;
                page.drawText(panitia.role, { x: roleX, y: y + 80, size: 12, font: boldFont, color: rgb(0.06, 0.6, 0.4) });

                // Footer
                page.drawRectangle({
                    x, y, width: cardWidth, height: 30,
                    color: rgb(0.06, 0.22, 0.18)
                });
                page.drawText('Masjid Al-Ikhlas', { x: x + 60, y: y + 10, size: 10, font: boldFont, color: rgb(1, 1, 1) });

                count++;
            }

            const pdfBytes = await pdfDoc.save();
            const blob = new Blob([pdfBytes], { type: 'application/pdf' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `Semua_ID_Card_Panitia_${activeYear}.pdf`;
            link.click();
        } catch (error) {
            console.error(error);
            alert("Gagal membuat PDF.");
        } finally {
            setGeneratingPDF(false);
        }
    };

    return (
        <AuthenticatedLayout header="Manajemen Panitia">
            <Head title="Manajemen Panitia" />

            <div className="max-w-7xl mx-auto space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                        <h3 className="text-lg font-bold text-slate-800">Tambah Panitia Baru</h3>
                        <p className="text-sm text-slate-500 mt-1">Tambahkan anggota panitia agar bisa mengakses sistem dan cetak ID card.</p>
                    </div>
                    <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Nama</label>
                            <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className="block w-full rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-emerald-500 transition-colors" required />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email</label>
                            <input type="email" value={data.email} onChange={e => setData('email', e.target.value)} className="block w-full rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-emerald-500 transition-colors" required />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Password</label>
                            <input type="password" value={data.password} onChange={e => setData('password', e.target.value)} className="block w-full rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-emerald-500 transition-colors" required />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Jabatan (Role)</label>
                            <select value={data.role} onChange={e => setData('role', e.target.value)} className="block w-full rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-emerald-500 transition-colors" required>
                                <option value="Ketua">Ketua</option>
                                <option value="Admin">Admin</option>
                                <option value="Anggota">Anggota</option>
                                <option value="Tim Potong">Tim Potong</option>
                            </select>
                        </div>
                        <div className="lg:col-span-4 flex justify-end">
                            <button type="submit" disabled={processing} className="inline-flex justify-center items-center py-2.5 px-6 rounded-xl shadow-sm shadow-emerald-200 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all">
                                + Simpan Panitia
                            </button>
                        </div>
                    </form>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center bg-slate-50/50 gap-4">
                        <div className="flex items-center gap-4">
                            <h3 className="text-lg font-bold text-slate-800">Daftar Panitia</h3>
                            <span className="bg-emerald-100 text-emerald-700 py-1 px-3 rounded-full text-sm font-bold">Total: {panitias.length}</span>
                        </div>
                        <button 
                            onClick={generateSemuaIDCard}
                            disabled={generatingPDF}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#0e3a2f] text-white rounded-xl shadow-lg shadow-emerald-900/20 font-bold hover:bg-[#0a2a22] transition-colors"
                        >
                            {generatingPDF ? 'Memproses...' : '🖨️ Cetak Semua ID Card (PDF)'}
                        </button>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-100">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Nama & Email</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Jabatan</th>
                                    <th className="px-6 py-4 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-slate-50">
                                {panitias.map(p => (
                                    <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 flex-shrink-0 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                                                    {p.name.substring(0, 2).toUpperCase()}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-bold text-slate-800">{p.name}</div>
                                                    <div className="text-xs text-slate-500 mt-0.5">{p.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                                                {p.role || 'Anggota'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap flex justify-center gap-3">
                                            <button onClick={() => generateIDCard(p)} className="inline-flex items-center px-3 py-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg transition-colors">
                                                Cetak ID Card
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
