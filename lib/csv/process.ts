import Papa from 'papaparse';

export interface ParsedPDFRow {
    filename: string;
    blob: Blob;
    blobUrl: string;
}

export async function processCSV(
    file: File,
    onProgress?: (progress: number) => void,
): Promise<ParsedPDFRow[]> {
    // Stage 1 - Read the CSV file
    onProgress?.(5);

    const text = await file.text();

    // Stage 2 - Parse the CSV
    onProgress?.(20);

    const {data, errors, meta} = Papa.parse<Record<string, string>>(text, {
        header: true,
        skipEmptyLines: true,
        delimiter: ',',
    });

    if (errors.length) {
        throw new Error(errors[0].message);
    }

    const headers = meta.fields ?? [];

    if (!headers.length) {
        throw new Error('CSV contains no headers.');
    }

    // Stage 3 - Detect the PDF and filename columns
    onProgress?.(40);

    let pdfColumn: string | undefined;
    let filenameColumn: string | undefined;

    for (const header of headers) {
        const sample = data
            .map(row => row[header]?.trim())
            .find(Boolean);

        if (!sample) continue;

        // Data URI PDF
        if (sample.startsWith('data:application/pdf;base64,')) {
            pdfColumn = header;
            continue;
        }

        // Raw Base64 PDF
        if (sample.startsWith('JVBERi0')) {
            pdfColumn = header;
            continue;
        }

        // Filename
        if (sample.toLowerCase().endsWith('.pdf')) {
            filenameColumn = header;
        }
    }

    // If there is only one column, assume it is the PDF column.
    if (!pdfColumn && headers.length === 1) {
        pdfColumn = headers[0];
    }

    if (!pdfColumn) {
        throw new Error(
            'Unable to locate a column containing Base64 PDF data.'
        );
    }

    // Stage 4 - Process every row
    onProgress?.(50);

    const results: ParsedPDFRow[] = [];

    for (let index = 0; index < data.length; index++) {
        const row = data[index];

        const base64 = row[pdfColumn]?.trim() ?? '';

        if (!base64) {
            throw new Error(`Row ${index + 2} contains an empty PDF value.`);
        }

        let filename = filenameColumn
            ? row[filenameColumn]?.trim()
            : '';

        if (!filename) {
            filename = `document-${index + 1}.pdf`;
        }

        if (!filename.toLowerCase().endsWith('.pdf')) {
            filename += '.pdf';
        }

        const blob = createPDFBlob(base64);

        results.push({
            filename,
            blob,
            blobUrl: URL.createObjectURL(blob),
        });

        // Update progress from 50% -> 100%
        onProgress?.(
            50 + ((index + 1) / data.length) * 50
        );
    }

    // Stage 5 - Finished
    onProgress?.(100);

    return results;
}

function createPDFBlob(base64: string): Blob {
    const encoded = base64.startsWith('data:')
        ? base64.substring(base64.indexOf(',') + 1)
        : base64;

    const binary = atob(encoded);
    const bytes = new Uint8Array(binary.length);

    for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
    }

    return new Blob([bytes], {
        type: 'application/pdf',
    });
}
