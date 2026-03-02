'use client';

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { TrendingUp, TrendingDown } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface AssetsTableProps {
    assets: any[];
}

export function AssetsTable({ assets }: AssetsTableProps) {
    if (assets.length === 0) {
        return (
            <div className="bg-card border border-border rounded-lg p-8">
                <div className="text-center text-gray-400">
                    Aucun actif trouvé. Importez votre fichier Linxea pour commencer.
                </div>
            </div>
        );
    }

    return (
        <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="p-6 border-b border-border">
                <h2 className="text-lg font-medium text-white">Tous les actifs</h2>
            </div>

            <Table>
                <TableHeader>
                    <TableRow className="border-b border-border hover:bg-transparent">
                        <TableHead className="text-gray-400">Actif</TableHead>
                        <TableHead className="text-right text-gray-400">Prix actuel</TableHead>
                        <TableHead className="text-right text-gray-400">Quantité</TableHead>
                        <TableHead className="text-right text-gray-400">Valeur totale</TableHead>
                        <TableHead className="text-right text-gray-400">Performance</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {assets.map((asset) => {
                        const isPositive = (asset.performance_percent || 0) >= 0;
                        return (
                            <TableRow
                                key={asset.isin}
                                className="border-b border-border/50 hover:bg-white/5 transition-colors"
                            >
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span className="font-medium text-white truncate max-w-[250px]" title={asset.name}>
                                            {asset.name}
                                        </span>
                                        <span className="text-xs text-gray-500 font-mono">{asset.isin}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex flex-col items-end">
                                        <span className="text-white">
                                            {asset.current_price ? formatCurrency(asset.current_price) : '-'}
                                        </span>
                                        <span className="text-xs text-gray-500">
                                            Moy: {formatCurrency(asset.average_price)}
                                        </span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-right text-white">{asset.quantity}</TableCell>
                                <TableCell className="text-right text-white font-semibold">
                                    {formatCurrency(asset.total_value)}
                                </TableCell>
                                <TableCell className="text-right">
                                    {asset.performance_percent !== null && asset.performance_percent !== undefined ? (
                                        <div className={`flex items-center justify-end gap-1 font-medium ${isPositive ? 'text-green' : 'text-red'
                                            }`}>
                                            {isPositive ? (
                                                <TrendingUp className="h-4 w-4" />
                                            ) : (
                                                <TrendingDown className="h-4 w-4" />
                                            )}
                                            <span>
                                                {isPositive ? '+' : ''}{Math.abs(asset.performance_percent).toFixed(2)}%
                                            </span>
                                        </div>
                                    ) : (
                                        <span className="text-gray-500">-</span>
                                    )}
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </div>
    );
}
