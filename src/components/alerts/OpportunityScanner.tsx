'use client';
import { TrendingUp } from 'lucide-react';

export function OpportunityScanner() {
    // In a real implementation, we would fetch market data here
    // const { data: marketData } = useMarketData(); 

    return (
        <div className="flex flex-col h-full items-center justify-center p-8 text-center">
            <div className="bg-violet-500/10 p-4 rounded-full mb-4">
                <TrendingUp className="h-8 w-8 text-violet-500" />
            </div>
            <h2 className="text-xl font-semibold text-white mb-2">Scanner d'Opportunités</h2>
            <p className="text-gray-400 max-w-md">
                Aucune opportunité détectée pour le moment.
                <br />
                Le scanner analyse vos favoris en continu.
            </p>
        </div>
    );
}
