import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Home from "@/app/page";

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'Telegram Mini App',
    description: 'Image Viewer',
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ru">
            <body>
                <Home/>
            </body>
        </html>
    );
}
