'use client';

import {Check, FileSpreadsheet, Upload, X} from 'lucide-react';

import {
    Attachment,
    AttachmentContent,
    AttachmentDescription,
    AttachmentMedia,
    AttachmentTitle,
    AttachmentTrigger,
} from '@/components/ui/attachment';
import {Spinner} from '@/components/ui/spinner';

import {formatFileSize} from '@/lib/file/size-formatter';

interface Props {
    attachmentState:
        | 'idle'
        | 'uploading'
        | 'processing'
        | 'error'
        | 'done';
    file: File | null;
    onUpload: () => void;
}

export default function UploadCard(
    {
        attachmentState,
        file,
        onUpload,
    }: Props
) {
    return (
        <div className={'flex px-4'}>
            <Attachment
                className={'flex-1'}
                state={attachmentState}
            >
                <AttachmentMedia>
                    {attachmentState === 'idle' && <Upload/>}
                    {attachmentState === 'uploading' && (<Spinner/>)}
                    {attachmentState === 'processing' && (<FileSpreadsheet/>)}
                    {attachmentState === 'error' && <X/>}
                    {attachmentState === 'done' && <Check/>}
                </AttachmentMedia>
                <AttachmentContent>
                    <AttachmentTitle>
                        {file ? file.name : 'Upload CSV'}
                    </AttachmentTitle>
                    <AttachmentDescription>
                        {attachmentState === 'idle' && 'Upload the CSV file to view the PDF.'}
                        {attachmentState === 'uploading' && 'Uploading...'}
                        {attachmentState === 'processing' && 'Processing...'}
                        {attachmentState === 'error' && 'Upload failed. Try again.'}
                        {attachmentState === 'done' && `Uploaded · ${formatFileSize(file?.size ?? 0)}`}
                    </AttachmentDescription>
                </AttachmentContent>
                <AttachmentTrigger onClick={onUpload}/>
            </Attachment>
        </div>
    );
}
