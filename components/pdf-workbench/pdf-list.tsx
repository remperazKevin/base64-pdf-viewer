'use client';

import {Download, Eye} from 'lucide-react';

import {Button} from '@/components/ui/button';
import {ButtonGroup} from '@/components/ui/button-group';
import {Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle,} from '@/components/ui/card';
import {Item, ItemActions, ItemContent, ItemGroup, ItemTitle,} from '@/components/ui/item';
import {ScrollArea} from '@/components/ui/scroll-area';
import {Tooltip, TooltipContent, TooltipTrigger,} from '@/components/ui/tooltip';

import {downloadSinglePDF, downloadZippedPDFs} from '@/hooks/pdf-download';
import {ParsedPDFRow} from '@/lib/csv/process';
import {cn} from '@/lib/utils';

interface Props {
    pdfFiles: ParsedPDFRow[];
    selectedPDFFile: ParsedPDFRow | null;
    onSelect: (pdf: ParsedPDFRow) => void;
}

export default function PDFList(
    {
        pdfFiles,
        selectedPDFFile,
        onSelect,
    }: Props
) {
    return (
        <Card className={'w-full max-w-sm'}>
            <CardHeader>
                <CardTitle>
                    PDF Files
                </CardTitle>
                <CardDescription>
                    {pdfFiles.length} file{pdfFiles.length !== 1 ? 's' : ''} found
                </CardDescription>
                <CardAction>
                    <Tooltip>
                        <TooltipTrigger
                            render={
                                <Button
                                    size={'sm'}
                                    onClick={() => downloadZippedPDFs(pdfFiles)}
                                >
                                    <Download/>
                                    Download ZIP
                                </Button>
                            }
                        />
                        <TooltipContent>
                            Download all PDF files
                        </TooltipContent>
                    </Tooltip>
                </CardAction>
            </CardHeader>
            <CardContent className={'flex-1 flex flex-col min-h-0 min-w-0'}>
                <ScrollArea className={'flex-1 min-h-0 min-w-0'}>
                    <ItemGroup>
                        {pdfFiles.map((pdf) => (
                            <Item
                                key={pdf.filename}
                                variant={
                                    selectedPDFFile?.filename === pdf.filename
                                        ? 'muted'
                                        : 'outline'
                                }
                                className={cn(
                                    selectedPDFFile?.filename === pdf.filename &&
                                    'border-border'
                                )}
                            >
                                <ItemContent>
                                    <ItemTitle>
                                        {pdf.filename}
                                    </ItemTitle>
                                </ItemContent>
                                <ItemActions>
                                    <ButtonGroup>
                                        <Tooltip>
                                            <TooltipTrigger
                                                render={
                                                    <Button
                                                        size={'icon'}
                                                        variant={'secondary'}
                                                        onClick={() => onSelect(pdf)}
                                                    >
                                                        <Eye/>
                                                    </Button>
                                                }
                                            />
                                            <TooltipContent>
                                                View PDF
                                            </TooltipContent>
                                        </Tooltip>
                                        <Tooltip>
                                            <TooltipTrigger
                                                render={
                                                    <Button
                                                        size={'icon'}
                                                        variant={'secondary'}
                                                        onClick={() =>
                                                            downloadSinglePDF(pdf)
                                                        }
                                                    >
                                                        <Download/>
                                                    </Button>
                                                }
                                            />
                                            <TooltipContent>
                                                Download this PDF
                                            </TooltipContent>
                                        </Tooltip>
                                    </ButtonGroup>
                                </ItemActions>
                            </Item>
                        ))}
                    </ItemGroup>
                </ScrollArea>
            </CardContent>
        </Card>
    );
}
