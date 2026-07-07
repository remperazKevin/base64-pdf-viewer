import {FileQuestionMark} from 'lucide-react';

import {Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle,} from '@/components/ui/empty';

export default function UploadEmpty() {
    return (
        <div className={'flex-1 flex px-4'}>
            <Empty className={'border'}>
                <EmptyHeader>
                    <EmptyMedia variant={'icon'}>
                        <FileQuestionMark/>
                    </EmptyMedia>
                    <EmptyTitle>
                        No File Uploaded
                    </EmptyTitle>
                    <EmptyDescription>
                        Upload a CSV file to view its contents.
                    </EmptyDescription>
                </EmptyHeader>
            </Empty>
        </div>
    );
}
