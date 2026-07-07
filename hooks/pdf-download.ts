import JSZip from 'jszip';
import {ParsedPDFRow} from '@/lib/csv/process';

export function downloadSinglePDF(pdf: ParsedPDFRow) {
    const a = document.createElement('a');
    a.href = pdf.blobUrl;
    a.download = pdf.filename;
    a.click();
}

export async function downloadZippedPDFs(pdfFiles: ParsedPDFRow[]) {
    const zip = new JSZip();

    for (const pdf of pdfFiles) {
        zip.file(pdf.filename, pdf.blob);
    }

    const zipBlob = await zip.generateAsync({
        type: 'blob',
    });

    const url = URL.createObjectURL(zipBlob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'pdf-files.zip';
    a.click();

    URL.revokeObjectURL(url);
}
