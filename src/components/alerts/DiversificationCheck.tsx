'use client';
import { PieChart } from 'lucide-react';

export function DiversificationCheck() {
    return (
        <div className="flex flex-col h-full items-center justify-center p-8 text-center">
            <div className="bg-amber-500/10 p-4 rounded-full mb-4">
                <PieChart className="h-8 w-8 text-amber-500" />
            </div>
            <h2 className="text-xl font-semibold text-white mb-2">Analyse de Diversification</h2>
            <p className="text-gray-400 max-w-md">
                Analyse de votre portefeuille en temps réel.
                <br />
                <span className="text-sm italic text-gray-500">(Nécesite plus de données réelles pour l'analyse)</span>
            </p>
        </div>
    );
}
