import {FileSpreadsheet} from 'lucide-react';

import {Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle,} from '@/components/ui/empty';
import {Progress} from '@/components/ui/progress';
import {Spinner} from '@/components/ui/spinner';

interface Props {
    state: 'uploading' | 'processing';
    progress: number;
}

export default function UploadProcessing(
    {
        state,
        progress,
    }: Props
) {
    return (
        <div className={'flex-1 flex px-4'}>
            <Empty className={'border'}>
                <EmptyHeader>
                    <EmptyMedia variant={'icon'}>
                        {state === 'uploading'
                            ? <Spinner/>
                            : <FileSpreadsheet/>
                        }
                    </EmptyMedia>

                    <EmptyTitle>
                        {state === 'uploading'
                            ? 'Uploading File'
                            : 'Processing File'
                        }
                    </EmptyTitle>

                    <EmptyDescription>
                        {state === 'uploading'
                            ? 'Please wait while the file is being uploaded.'
                            : 'The file is being processed. This may take a few minutes.'
                        }
                    </EmptyDescription>
                </EmptyHeader>

                <EmptyContent>
                    <Progress
                        className={'w-full'}
                        value={progress}
                        max={100}
                    />
                </EmptyContent>
            </Empty>
        </div>
    );
}
