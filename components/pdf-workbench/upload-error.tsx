import {AlertCircle} from 'lucide-react';

import {Alert, AlertDescription, AlertTitle,} from '@/components/ui/alert';

export default function UploadError() {
    return (
        <div className={'flex px-4'}>
            <Alert variant={'destructive'}>
                <AlertCircle/>
                <AlertTitle>
                    Error Processing File
                </AlertTitle>
                <AlertDescription>
                    There was an error processing the file.
                    Please try again.
                </AlertDescription>
            </Alert>
        </div>
    );
}
