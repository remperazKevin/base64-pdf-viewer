'use client';

import {ChangeEvent, useEffect, useRef, useState} from 'react';

import UploadCard from '@/components/pdf-workbench/upload-card';
import UploadEmpty from '@/components/pdf-workbench/upload-empty';
import UploadProcessing from '@/components/pdf-workbench/upload-processing';
import UploadError from '@/components/pdf-workbench/upload-error';
import PDFList from '@/components/pdf-workbench/pdf-list';
import PDFPreview from '@/components/pdf-workbench/pdf-preview';

import {ParsedPDFRow, processCSV} from '@/lib/csv/process';

export default function PDFWorkbench() {
    const [attachmentState, setAttachmentState] = useState<'idle' | 'uploading' | 'processing' | 'error' | 'done'>('idle');

    const [file, setFile] = useState<File | null>(null);
    const [progress, setProgress] = useState(0);

    const [pdfFiles, setPDFFiles] = useState<ParsedPDFRow[]>([]);
    const [selectedPDFFile, setSelectedPDFFile] =
        useState<ParsedPDFRow | null>(null);

    const hiddenFileInputRef = useRef<HTMLInputElement>(null);

    const triggerFileUpload = () => {
        hiddenFileInputRef.current?.click();
    };

    const onFileSelected = async (
        e: ChangeEvent<HTMLInputElement>,
    ) => {
        const file = e.target.files?.[0];
        setAttachmentState('uploading');
        if (!file) {
            setAttachmentState('error');
            return;
        }
        setAttachmentState('processing');
        try {
            setProgress(0);
            const csvRecords = await processCSV(file, setProgress);
            setProgress(100);
            setFile(file);
            setPDFFiles(csvRecords);
            setSelectedPDFFile(csvRecords[0] ?? null);
            setAttachmentState('done');
        } catch (err) {
            console.error(err);
            setAttachmentState('error');
        } finally {
            e.target.value = '';
        }
    };

    useEffect(() => {
        return () => {
            pdfFiles.forEach(pdf =>
                URL.revokeObjectURL(pdf.blobUrl),
            );
        };
    }, [pdfFiles]);

    return (
        <>
            <input
                ref={hiddenFileInputRef}
                type={'file'}
                accept={'.csv,text/csv'}
                hidden
                onChange={onFileSelected}
            />
            <div className={'flex-1 flex flex-col gap-4 min-h-0 min-w-0'}>
                <UploadCard
                    attachmentState={attachmentState}
                    file={file}
                    onUpload={triggerFileUpload}
                />
                {attachmentState === 'idle' && (
                    <UploadEmpty/>
                )}
                {(attachmentState === 'uploading' ||
                    attachmentState === 'processing') && (
                    <UploadProcessing
                        state={attachmentState}
                        progress={progress}
                    />
                )}
                {attachmentState === 'error' && (
                    <UploadError/>
                )}
                {attachmentState === 'done' && file && (
                    <div className={'flex-1 flex gap-4 px-4 min-h-0'}>
                        <PDFList
                            pdfFiles={pdfFiles}
                            selectedPDFFile={selectedPDFFile}
                            onSelect={setSelectedPDFFile}
                        />

                        <PDFPreview pdf={selectedPDFFile}/>
                    </div>
                )}
            </div>
        </>
    );
}
