'use client';
import { FileText } from 'lucide-react';

export function WeeklyReportPreview() {
    return (
        <div className="flex flex-col h-full items-center justify-center p-8 text-center">
            <div className="bg-emerald-500/10 p-4 rounded-full mb-4">
                <FileText className="h-8 w-8 text-emerald-500" />
            </div>
            <h2 className="text-xl font-semibold text-white mb-2">Rapports Hebdomadaires</h2>
            <p className="text-gray-400 max-w-md">
                Aucun rapport disponible pour le moment.
                <br />
                Le premier rapport sera généré lundi prochain.
            </p>
        </div>
    );
}
