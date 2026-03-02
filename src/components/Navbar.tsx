import Link from 'next/link';
import { LineChart, Upload, Newspaper } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
                <div className="flex items-center gap-8">
                    <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
                        <div className="h-8 w-8 bg-gradient-to-tr from-blue-600 to-violet-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                            <LineChart className="h-5 w-5 text-white" />
                        </div>
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                            LinxeaDash
                        </span>
                    </Link>
                    <div className="hidden md:flex items-center gap-6 text-sm font-medium">
                        <Link href="/" className="transition-colors hover:text-white text-muted-foreground">
                            Vue d'ensemble
                        </Link>
                        <Link href="/upload" className="transition-colors hover:text-white text-muted-foreground">
                            Importer
                        </Link>
                        <Link href="/news" className="transition-colors hover:text-white text-muted-foreground">
                            News
                        </Link>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Link href="/upload">
                        <Button size="sm" variant="secondary" className="gap-2 bg-white/10 hover:bg-white/20 border border-white/10 text-white backdrop-blur-sm transition-all">
                            <Upload className="h-4 w-4" />
                            <span className="hidden sm:inline">Importer</span>
                        </Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
}
