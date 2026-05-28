import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { QRCodeSVG } from 'qrcode.react';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { useState } from 'react';

export default function Index({ mudhohis, activeYear, cows }) {
    const { data, setData, post, processing, reset } = useForm({
        name: '', address: '', contact: '', cow_id: '', group_number: '', year: activeYear
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('mudhohis.store'), { onSuccess: () => reset() });
    };

    const generatePDF = async (mudhohi) => {
        const pdfDoc = await PDFDocument.create();
        // A4 Landscape size
        const page = pdfDoc.addPage([842, 595]); 
        const { width, height } = page.getSize();

        const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
        const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
        const italicFont = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

        // Background Color
        page.drawRectangle({
            x: 0, y: 0, width, height,
            color: rgb(0.97, 0.99, 0.97), // Soft mint green background
        });

        // Add background image with opacity (watermark/pattern)
        try {
            const patternBytes = await fetch('/bg-pattern.png').then(res => res.arrayBuffer());
            const patternImage = await pdfDoc.embedPng(patternBytes);
            const scale = 1.0; // adjust scale as needed
            const pWidth = patternImage.width * scale;
            const pHeight = patternImage.height * scale;

            // Tile the background image
            for (let x = 0; x < width; x += pWidth) {
                for (let y = 0; y < height; y += pHeight) {
                    page.drawImage(patternImage, {
                        x, y,
                        width: pWidth,
                        height: pHeight,
                        opacity: 0.8, // Increased opacity since the image itself is highly transparent
                    });
                }
            }
        } catch (e) {
            console.log('Failed to load background pattern', e);
        }

        // Outer Border
        page.drawRectangle({
            x: 20, y: 20, width: width - 40, height: height - 40,
            borderColor: rgb(0.06, 0.46, 0.25), // Emerald 800
            borderWidth: 4,
        });

        // Inner Border
        page.drawRectangle({
            x: 30, y: 30, width: width - 60, height: height - 60,
            borderColor: rgb(0.2, 0.7, 0.4), // Emerald 500
            borderWidth: 1,
        });

        // Bismillah Image
        try {
            const bismillahBytes = await fetch('/bismillah.png?v=' + new Date().getTime()).then(res => res.arrayBuffer());
            const bismillahImage = await pdfDoc.embedPng(bismillahBytes);
            const bWidth = 220;
            const bHeight = (bismillahImage.height / bismillahImage.width) * bWidth;
            page.drawImage(bismillahImage, {
                x: (width - bWidth) / 2,
                y: height - 85 - bHeight, // Positioned at the top center
                width: bWidth,
                height: bHeight,
            });
        } catch (e) {
            console.log('Failed to load bismillah image', e);
        }

        // Header Text
        const title = 'SERTIFIKAT QURBAN';
        const titleWidth = boldFont.widthOfTextAtSize(title, 42);
        page.drawText(title, {
            x: (width - titleWidth) / 2,
            y: height - 150, // Moved down to accommodate Bismillah
            size: 42,
            font: boldFont,
            color: rgb(0.06, 0.46, 0.25),
        });

        const subTitle = `Tahun ${mudhohi.year}`;
        const subTitleWidth = font.widthOfTextAtSize(subTitle, 18);
        page.drawText(subTitle, {
            x: (width - subTitleWidth) / 2,
            y: height - 180,
            size: 18,
            font,
            color: rgb(0.4, 0.4, 0.4),
        });

        // Body Text
        const text1 = 'Diberikan Dengan Penuh Rasa Syukur Kepada:';
        const text1Width = font.widthOfTextAtSize(text1, 16);
        page.drawText(text1, {
            x: (width - text1Width) / 2,
            y: height - 260,
            size: 16,
            font,
            color: rgb(0.3, 0.3, 0.3),
        });

        // Mudhohi Name
        const nameWidth = boldFont.widthOfTextAtSize(mudhohi.name, 36);
        page.drawText(mudhohi.name, {
            x: (width - nameWidth) / 2,
            y: height - 310,
            size: 36,
            font: boldFont,
            color: rgb(0, 0, 0),
        });

        // Details
        const detailText = 'Atas partisipasinya dalam menunaikan ibadah Qurban.';
        const detailWidth = font.widthOfTextAtSize(detailText, 16);
        page.drawText(detailText, {
            x: (width - detailWidth) / 2,
            y: height - 380,
            size: 16,
            font,
            color: rgb(0.2, 0.2, 0.2),
        });

        if (mudhohi.cow) {
            const cowText = `Hewan Qurban: ${mudhohi.cow.name} (Kelompok: ${mudhohi.group_number || '-'})`;
            const cowWidth = boldFont.widthOfTextAtSize(cowText, 16);
            page.drawText(cowText, {
                x: (width - cowWidth) / 2,
                y: height - 410,
                size: 16,
                font: boldFont,
                color: rgb(0.06, 0.46, 0.25),
            });
        }

        // Prayer / Footer
        const prayText = 'Semoga amal ibadah qurban diterima Allah SWT dan menjadi tabungan di akhirat kelak.';
        const prayWidth = italicFont.widthOfTextAtSize(prayText, 16);
        page.drawText(prayText, {
            x: (width - prayWidth) / 2,
            y: 140,
            size: 16,
            font: italicFont,
            color: rgb(0.4, 0.4, 0.4),
        });

        // Signature Section
        const dateText = `Tanggal: ${new Date().toLocaleDateString('id-ID')}`;
        page.drawText(dateText, { x: width - 240, y: 100, size: 12, font });
        
        page.drawLine({
            start: { x: width - 250, y: 55 },
            end: { x: width - 80, y: 55 },
            thickness: 1,
            color: rgb(0, 0, 0),
        });
        
        const panitiaText = 'Panitia Qurban';
        page.drawText(panitiaText, { x: width - 195, y: 40, size: 12, font: boldFont });

        const pdfBytes = await pdfDoc.save();
        const blob = new Blob([pdfBytes], { type: 'application/pdf' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `Sertifikat_${mudhohi.name.replace(/\s+/g, '_')}.pdf`;
        link.click();
    };

    return (
        <AuthenticatedLayout header="Data Pendaftar (Mudhohi)">
            <Head title="Data Mudhohi" />

            <div className="max-w-7xl mx-auto space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                        <h3 className="text-lg font-bold text-slate-800">Tambah Mudhohi Baru</h3>
                        <p className="text-sm text-slate-500 mt-1">Masukkan data pendaftar qurban secara manual ke sistem.</p>
                    </div>
                    <form onSubmit={handleSubmit} className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-end">
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Nama Lengkap</label>
                            <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className="block w-full rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-emerald-500 transition-colors" required placeholder="Fulan bin Fulan" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Alamat Lengkap</label>
                            <input type="text" value={data.address} onChange={e => setData('address', e.target.value)} className="block w-full rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-emerald-500 transition-colors" placeholder="Cth: RT 01 RW 02" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">No. WhatsApp</label>
                            <input type="text" value={data.contact} onChange={e => setData('contact', e.target.value)} className="block w-full rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-emerald-500 transition-colors" placeholder="0812..." />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Pilih Sapi</label>
                            <select value={data.cow_id} onChange={e => setData('cow_id', e.target.value)} className="block w-full rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-emerald-500 transition-colors">
                                <option value="">- Pilih Sapi -</option>
                                {cows?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kelompok Sapi</label>
                            <input type="text" value={data.group_number} onChange={e => setData('group_number', e.target.value)} className="block w-full rounded-xl border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-emerald-500 transition-colors" placeholder="Misal: A, B, 1, 2" />
                        </div>
                        <div>
                            <button type="submit" disabled={processing} className="w-full inline-flex justify-center items-center py-2.5 px-4 rounded-xl shadow-sm shadow-emerald-200 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition-all">
                                + Simpan Mudhohi
                            </button>
                        </div>
                    </form>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <h3 className="text-lg font-bold text-slate-800">Daftar Mudhohi (Tahun {activeYear})</h3>
                        <span className="bg-emerald-100 text-emerald-700 py-1 px-3 rounded-full text-sm font-bold">Total: {mudhohis.length} Orang</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-100">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Nama & Kontak</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Sapi & Kelompok</th>
                                    <th className="px-6 py-4 text-center text-xs font-bold text-slate-500 uppercase tracking-wider">Aksi / QR Code</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-slate-50">
                                {mudhohis.map(m => (
                                    <tr key={m.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 flex-shrink-0 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                                                    {m.name.substring(0, 2).toUpperCase()}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-bold text-slate-800">{m.name}</div>
                                                    <div className="text-xs text-slate-500 mt-0.5 font-medium">{m.contact || '-'}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {m.cow ? (
                                                <div className="flex items-center gap-2">
                                                    <span className="px-2.5 py-1 text-xs font-bold rounded-md bg-emerald-100 text-emerald-700 border border-emerald-200">{m.cow.name}</span>
                                                    <span className="px-2.5 py-1 text-xs font-bold rounded-md bg-blue-100 text-blue-700 border border-blue-200">Kelompok: {m.group_number || '-'}</span>
                                                </div>
                                            ) : (
                                                <span className="text-sm text-slate-400 italic">Belum ditentukan</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center justify-center gap-4">
                                                <div className="p-1 bg-white border border-slate-200 rounded-lg shadow-sm">
                                                    <QRCodeSVG value={`MUDHOHI-${m.id}-${m.name}`} size={42} />
                                                </div>
                                                <button onClick={() => generatePDF(m)} className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors">
                                                    📄 PDF
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {mudhohis.length === 0 && (
                                    <tr>
                                        <td colSpan="3" className="px-6 py-12 text-center text-slate-500">
                                            Belum ada data pendaftar (mudhohi).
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
