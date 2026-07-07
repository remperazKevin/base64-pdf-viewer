'use client';

import {FileQuestionMark} from 'lucide-react';

import {Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle,} from '@/components/ui/empty';
import {ScrollArea} from '@/components/ui/scroll-area';

import {ParsedPDFRow} from '@/lib/csv/process';

interface Props {
    pdf: ParsedPDFRow | null;
}

export default function PDFPreview(
    {
        pdf,
    }: Props
) {
    if (!pdf) {
        return (
            <Empty className={'ring-1 ring-foreground/10'}>
                <EmptyHeader>
                    <EmptyMedia variant={'icon'}>
                        <FileQuestionMark/>
                    </EmptyMedia>
                    <EmptyTitle>
                        No PDF Selected
                    </EmptyTitle>
                    <EmptyDescription>
                        Select a PDF file to view its contents.
                    </EmptyDescription>
                </EmptyHeader>
            </Empty>
        );
    }

    return (
        <ScrollArea className={'flex-1 flex flex-col min-h-0 min-w-0 ring-1 ring-foreground/10'}>
            {/* TODO: Replace iframe with custom PDF viewer */}
            <iframe
                src={`${pdf.blobUrl}#toolbar=0`}
                title={pdf.filename}
                className={'w-full h-full'}
            />
        </ScrollArea>
    );
}
