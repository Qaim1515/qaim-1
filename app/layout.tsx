import './globals.css';
import type { ReactNode } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';


export const metadata = {
title: 'Zabardast Restaurant',
description: 'A modern restaurant built with Next.js 15 + Tailwind + TypeScript',
};


export default function RootLayout({ children }: { children: ReactNode }) {
return (
<html lang="en">
<body>
<Header />
<main className="min-h-[70vh]">{children}</main>
<Footer />
</body>
</html>
);
}