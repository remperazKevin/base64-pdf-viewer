import {ReactNode} from 'react';
import type {Metadata} from 'next';
import {Geist, Geist_Mono, Space_Grotesk} from 'next/font/google';
import {Toaster} from 'sonner';
import '@/app/globals.css';
import {TooltipProvider} from '@/components/ui/tooltip';
import {cn} from '@/lib/utils';

const spaceGrotesk = Space_Grotesk({
    subsets: ['latin'],
    variable: '--font-sans',
});

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'Base64 PDF Viewer',
    description: 'View your base64 encoded PDF files in the browser with ease.',
};

interface RootLayoutProps {
    children: ReactNode;
}

export default function RootLayout({children}: RootLayoutProps) {
    return (
        <html
            lang={'en'}
            className={cn('dark', 'h-dvh', 'antialiased', geistSans.variable, geistMono.variable, 'font-sans', spaceGrotesk.variable)}
        >
        <body className={'h-full flex flex-col py-4 min-h-0 min-w-0'}>
        <TooltipProvider>
            {children}
            <Toaster/>
        </TooltipProvider>
        </body>
        </html>
    );
}
