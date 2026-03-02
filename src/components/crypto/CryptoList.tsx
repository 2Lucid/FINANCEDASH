"use client"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Trash2, TrendingUp, TrendingDown } from "lucide-react"

export interface CryptoAsset {
    id: string;
    symbol: string;
    name: string;
    quantity: number;
    purchase_price: number;
    purchase_date: string;
    current_price?: number;
    total_value?: number;
    performance_value?: number;
    performance_percent?: number;
}

interface CryptoListProps {
    assets: CryptoAsset[];
    onDelete?: (id: string) => void;
}

// Map symbols to emojis / icons for visual flair
const CRYPTO_ICONS: Record<string, string> = {
    'BTC': '₿',
    'ETH': 'Ξ',
    'SOL': '◎',
    'ADA': '₳',
    'XRP': '✕',
    'DOGE': 'Ð',
}

function getCryptoIcon(symbol: string): string {
    const base = symbol.replace('-EUR', '').replace('-USD', '');
    return CRYPTO_ICONS[base] || '◆';
}

function getGradientForSymbol(symbol: string): string {
    const base = symbol.replace('-EUR', '').replace('-USD', '');
    const gradients: Record<string, string> = {
        'BTC': 'from-amber-500 to-orange-600',
        'ETH': 'from-indigo-500 to-purple-600',
        'SOL': 'from-violet-500 to-fuchsia-600',
        'ADA': 'from-blue-500 to-cyan-600',
        'DOT': 'from-pink-500 to-rose-600',
        'AVAX': 'from-red-500 to-rose-600',
        'MATIC': 'from-purple-500 to-indigo-600',
        'LINK': 'from-blue-500 to-indigo-600',
        'XRP': 'from-gray-400 to-gray-600',
        'DOGE': 'from-yellow-400 to-amber-500',
    }
    return gradients[base] || 'from-violet-500 to-blue-600';
}

export function CryptoList({ assets, onDelete }: CryptoListProps) {
    if (assets.length === 0) {
        return (
            <div className="text-center py-16">
                <div className="text-6xl mb-4">🪙</div>
                <p className="text-gray-400 text-lg">Aucun actif crypto pour le moment</p>
                <p className="text-gray-500 text-sm mt-2">Ajoutez votre premier actif pour commencer</p>
            </div>
        )
    }

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency',
            currency: 'EUR',
            minimumFractionDigits: 2
        }).format(value);
    }

    const formatPercent = (value: number) => {
        return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
    }

    return (
        <div className="bg-gradient-to-br from-[#1a1b2e]/80 to-[#0f1020]/80 backdrop-blur-xl rounded-2xl overflow-hidden">
            <Table>
                <TableHeader>
                    <TableRow className="border-b border-violet-500/10 hover:bg-transparent">
                        <TableHead className="text-violet-300/80 font-semibold">Actif</TableHead>
                        <TableHead className="text-violet-300/80 font-semibold text-right">Quantité</TableHead>
                        <TableHead className="text-violet-300/80 font-semibold text-right">Prix d'achat</TableHead>
                        <TableHead className="text-violet-300/80 font-semibold text-right">Prix actuel</TableHead>
                        <TableHead className="text-violet-300/80 font-semibold text-right">Valeur</TableHead>
                        <TableHead className="text-violet-300/80 font-semibold text-right">P&L</TableHead>
                        <TableHead className="text-violet-300/80 font-semibold text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {assets.map((asset) => {
                        const isPositive = (asset.performance_value || 0) >= 0;
                        return (
                            <TableRow
                                key={asset.id}
                                className="border-b border-violet-500/5 hover:bg-violet-500/5 transition-colors duration-200"
                            >
                                <TableCell>
                                    <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${getGradientForSymbol(asset.symbol)} flex items-center justify-center shadow-lg`}>
                                            <span className="text-white text-lg font-bold">{getCryptoIcon(asset.symbol)}</span>
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-white">{asset.name}</span>
                                            <span className="text-xs text-gray-500 font-mono">{asset.symbol}</span>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell className="text-right text-white font-medium">
                                    {asset.quantity}
                                </TableCell>
                                <TableCell className="text-right text-gray-300">
                                    {formatCurrency(asset.purchase_price)}
                                </TableCell>
                                <TableCell className="text-right text-white font-medium">
                                    {asset.current_price ? formatCurrency(asset.current_price) : (
                                        <span className="text-gray-500">—</span>
                                    )}
                                </TableCell>
                                <TableCell className="text-right font-bold text-white">
                                    {asset.total_value ? formatCurrency(asset.total_value) : '—'}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex flex-col items-end gap-0.5">
                                        <div className={`flex items-center gap-1 ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                                            {isPositive ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                                            <span className="font-semibold">
                                                {asset.performance_value ? formatCurrency(Math.abs(asset.performance_value)) : '—'}
                                            </span>
                                        </div>
                                        <span className={`text-xs font-medium ${isPositive ? 'text-emerald-400/70' : 'text-red-400/70'}`}>
                                            {asset.performance_percent ? formatPercent(asset.performance_percent) : '—'}
                                        </span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-right">
                                    {onDelete && (
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8 text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                                            onClick={() => onDelete(asset.id)}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    )}
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </div>
    )
}
