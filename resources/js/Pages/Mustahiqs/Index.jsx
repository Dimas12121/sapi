import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import * as XLSX from 'xlsx';
import { useRef, useState } from 'react';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import QRCode from 'qrcode';

export default function Index({ mustahiqs, activeYear }) {
    const fileInput = useRef(null);
    const [importing, setImporting] = useState(false);
    const [generatingPDF, setGeneratingPDF] = useState(false);

    const generateSemuaKupon = async () => {
        setGeneratingPDF(true);
        try {
            const pdfDoc = await PDFDocument.create();
            const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
            const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
            
            // A4 Size: 595.28 x 841.89
            const pageWidth = 595.28;
            const pageHeight = 841.89;
            const margin = 20;
            const cardsPerRow = 2;
            const cardsPerCol = 4;
            const cardsPerPage = cardsPerRow * cardsPerCol;

            const cardWidth = (pageWidth - (margin * 2) - 10) / 2;
            const cardHeight = (pageHeight - (margin * 2) - 30) / 4;

            let page = pdfDoc.addPage([pageWidth, pageHeight]);
            let x = margin;
            let y = pageHeight - margin - cardHeight;
            let count = 0;

            for (let i = 0; i < mustahiqs.length; i++) {
                const m = mustahiqs[i];
                
                if (count > 0 && count % cardsPerPage === 0) {
                    page = pdfDoc.addPage([pageWidth, pageHeight]);
                    x = margin;
                    y = pageHeight - margin - cardHeight;
                } else if (count > 0 && count % cardsPerRow === 0) {
                    x = margin;
                    y -= cardHeight + 10;
                } else if (count % cardsPerRow !== 0) {
                    x += cardWidth + 10;
                }

                // Draw Card Boundary
                page.drawRectangle({
                    x, y,
                    width: cardWidth,
                    height: cardHeight,
                    borderColor: rgb(0.06, 0.22, 0.18), // Deep Forest Green (#0e3a2f)
                    borderWidth: 2,
                    color: rgb(0.95, 0.97, 0.96) // Soft Background
                });
                
                // Draw Header
                page.drawRectangle({
                    x, y: y + cardHeight - 30,
                    width: cardWidth,
                    height: 30,
                    color: rgb(0.06, 0.22, 0.18)
                });
                
                page.drawText(`KUPON QURBAN ${activeYear}`, {
                    x: x + 10, y: y + cardHeight - 20,
                    size: 14, font: boldFont, color: rgb(1, 1, 1)
                });

                // Content
                page.drawText(`NAMA   :`, { x: x + 10, y: y + cardHeight - 60, size: 10, font: boldFont, color: rgb(0,0,0) });
                page.drawText(`${m.name}`, { x: x + 60, y: y + cardHeight - 60, size: 12, font: boldFont, color: rgb(0.06, 0.44, 0.3) });

                page.drawText(`RT/RW :`, { x: x + 10, y: y + cardHeight - 80, size: 10, font: boldFont, color: rgb(0,0,0) });
                page.drawText(`${m.rt_rw || '-'}`, { x: x + 60, y: y + cardHeight - 80, size: 10, font: font, color: rgb(0,0,0) });

                page.drawText(`ID UNIK: M-${m.id}`, { x: x + 10, y: y + cardHeight - 110, size: 10, font, color: rgb(0.4, 0.4, 0.4) });

                // Generate and Embed QR Code - INCREASE RESOLUTION
                const qrDataUri = await QRCode.toDataURL(`M-${m.id}`, { 
                    margin: 2, 
                    width: 300,
                    errorCorrectionLevel: 'H'
                });
                const qrImageBytes = await fetch(qrDataUri).then(res => res.arrayBuffer());
                const qrImage = await pdfDoc.embedPng(qrImageBytes);

                page.drawImage(qrImage, {
                    x: x + cardWidth - 95,
                    y: y + 10,
                    width: 80,
                    height: 80,
                });

                // Footer Note
                page.drawText('Harap dibawa saat', {
                    x: x + 10, y: y + 25, size: 8, font, color: rgb(0.8, 0, 0)
                });
                page.drawText('pengambilan daging.', {
                    x: x + 10, y: y + 15, size: 8, font, color: rgb(0.8, 0, 0)
                });

                count++;
            }

            const pdfBytes = await pdfDoc.save();
            const blob = new Blob([pdfBytes], { type: 'application/pdf' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `Kupon_Warga_${activeYear}.pdf`;
            link.click();
        } catch (error) {
            console.error("Failed to generate PDF:", error);
            alert("Gagal mencetak PDF.");
        } finally {
            setGeneratingPDF(false);
        }
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setImporting(true);
        const reader = new FileReader();
        reader.onload = (evt) => {
            const bstr = evt.target.result;
            const wb = XLSX.read(bstr, { type: 'binary' });
            const wsname = wb.SheetNames[0];
            const ws = wb.Sheets[wsname];
            const data = XLSX.utils.sheet_to_json(ws);
            
            // Expected columns: Name, RT_RW
            const formattedData = data.map(row => ({
                name: row['Name'] || row['Nama'] || row['name'] || row['nama'],
                rt_rw: row['RT_RW'] || row['RT/RW'] || row['rt_rw'] || ''
            })).filter(row => row.name);

            router.post(route('mustahiqs.import'), { data: formattedData, year: activeYear }, {
                onFinish: () => {
                    setImporting(false);
                    fileInput.current.value = '';
                }
            });
        };
        reader.readAsBinaryString(file);
    };

    return (
        <AuthenticatedLayout header="Penerima Daging (Mustahiq)">
            <Head title="Penerima Daging" />

            <div className="max-w-7xl mx-auto space-y-6">
                
                {/* Import Section */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mb-6 flex flex-col md:flex-row gap-6 items-center justify-between">
                    <div>
                        <h3 className="text-lg font-bold text-slate-800 mb-1">Import Data Warga (Excel)</h3>
                        <p className="text-sm text-slate-500">Pastikan file Excel memiliki kolom: <strong className="text-slate-700">Nama</strong> dan <strong className="text-slate-700">RT/RW</strong>.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <input 
                            type="file" 
                            accept=".xlsx, .xls" 
                            ref={fileInput} 
                            onChange={handleFileUpload} 
                            className="block w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 transition-colors cursor-pointer" 
                            disabled={importing} 
                        />
                        {importing && <span className="text-sm font-semibold text-emerald-600 animate-pulse">Memproses...</span>}
                    </div>
                </div>

                {/* Data List */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row gap-4 justify-between items-center bg-slate-50/50">
                        <div className="flex items-center gap-4">
                            <h3 className="text-lg font-bold text-slate-800">Daftar Penerima Daging</h3>
                            <span className="bg-emerald-100 text-emerald-700 py-1 px-3 rounded-full text-sm font-bold">Total: {mustahiqs.length} Warga</span>
                        </div>
                        <button 
                            onClick={generateSemuaKupon}
                            disabled={mustahiqs.length === 0 || generatingPDF}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-[#0e3a2f] text-white rounded-xl shadow-lg shadow-emerald-900/20 font-bold hover:bg-[#0a2a22] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {generatingPDF ? 'Memproses PDF...' : '🖨️ Cetak Semua Kupon (PDF)'}
                        </button>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-100">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Warga</th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Alamat / RT RW</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-slate-50">
                                {mustahiqs.map(m => (
                                    <tr key={m.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 flex-shrink-0 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                                                    {m.name.substring(0, 2).toUpperCase()}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-bold text-slate-800">{m.name}</div>
                                                    <div className="text-xs text-slate-500 mt-0.5">ID: M-{m.id}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                                                {m.rt_rw || 'Tidak ada data'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {mustahiqs.length === 0 && (
                                    <tr>
                                        <td colSpan="2" className="px-6 py-12 text-center text-slate-500">
                                            Belum ada data penerima. Silakan import file Excel.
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
