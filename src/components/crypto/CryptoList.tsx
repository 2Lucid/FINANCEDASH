"use client"

import { useState, Fragment } from "react"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Trash2, TrendingUp, TrendingDown, ChevronDown, ChevronRight, CornerDownRight } from "lucide-react"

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
    const [expandedSymbols, setExpandedSymbols] = useState<Set<string>>(new Set());

    const toggleExpand = (symbol: string, e: React.MouseEvent) => {
        // Prevent expanding/collapsing when clicking the delete button (if there were any in the parent row)
        const target = e.target as HTMLElement;
        if (target.closest('button')) return;

        setExpandedSymbols(prev => {
            const newSet = new Set(prev);
            if (newSet.has(symbol)) {
                newSet.delete(symbol);
            } else {
                newSet.add(symbol);
            }
            return newSet;
        });
    };

    if (assets.length === 0) {
        return (
            <div className="text-center py-16">
                <div className="text-6xl mb-4">🪙</div>
                <p className="text-gray-400 text-lg">Aucun actif crypto pour le moment</p>
                <p className="text-gray-500 text-sm mt-2">Ajoutez votre premier actif pour commencer</p>
            </div>
        )
    }

    const groupedAssets = assets.reduce((acc, asset) => {
        if (!acc[asset.symbol]) {
            acc[asset.symbol] = {
                symbol: asset.symbol,
                name: asset.name,
                totalQuantity: 0,
                totalInvested: 0,
                currentPrice: asset.current_price,
                transactions: [],
            };
        }
        acc[asset.symbol].transactions.push(asset);
        acc[asset.symbol].totalQuantity += asset.quantity;
        acc[asset.symbol].totalInvested += asset.quantity * asset.purchase_price;
        return acc;
    }, {} as Record<string, {
        symbol: string;
        name: string;
        totalQuantity: number;
        totalInvested: number;
        currentPrice?: number;
        transactions: CryptoAsset[];
    }>);

    const groupedArray = Object.values(groupedAssets).map(group => {
        const averagePurchasePrice = group.totalQuantity > 0 ? group.totalInvested / group.totalQuantity : 0;
        const totalValue = group.currentPrice ? group.totalQuantity * group.currentPrice : 0;
        const performanceValue = totalValue - group.totalInvested;
        const performancePercent = group.totalInvested > 0 ? (performanceValue / group.totalInvested) * 100 : 0;

        return {
            ...group,
            averagePurchasePrice,
            totalValue,
            performanceValue,
            performancePercent,
            isPositive: performanceValue >= 0,
        };
    }).sort((a, b) => (b.totalValue || 0) - (a.totalValue || 0));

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
                        <TableHead className="text-violet-300/80 font-semibold text-right">Quantité Total</TableHead>
                        <TableHead className="text-violet-300/80 font-semibold text-right">PRU (DCA)</TableHead>
                        <TableHead className="text-violet-300/80 font-semibold text-right">Prix actuel</TableHead>
                        <TableHead className="text-violet-300/80 font-semibold text-right">Valeur</TableHead>
                        <TableHead className="text-violet-300/80 font-semibold text-right">P&L Global</TableHead>
                        <TableHead className="text-violet-300/80 font-semibold text-right">Achats</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {groupedArray.map((group) => {
                        const isExpanded = expandedSymbols.has(group.symbol);
                        const isPositive = group.isPositive;

                        return (
                            <Fragment key={group.symbol}>
                                <TableRow
                                    className={`border-b border-violet-500/5 hover:bg-violet-500/10 transition-colors duration-200 cursor-pointer ${isExpanded ? 'bg-violet-500/5' : ''}`}
                                    onClick={(e) => toggleExpand(group.symbol, e)}
                                >
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            {isExpanded ? <ChevronDown className="h-4 w-4 text-violet-400" /> : <ChevronRight className="h-4 w-4 text-gray-400" />}
                                            <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${getGradientForSymbol(group.symbol)} flex items-center justify-center shadow-lg`}>
                                                <span className="text-white text-lg font-bold">{getCryptoIcon(group.symbol)}</span>
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-white">{group.name}</span>
                                                <span className="text-xs text-gray-500 font-mono">{group.symbol}</span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right text-white font-medium">
                                        {group.totalQuantity.toLocaleString('fr-FR', { maximumFractionDigits: 6 })}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <span className="bg-violet-500/20 text-violet-300 font-bold px-2.5 py-1 rounded-md border border-violet-500/30">
                                            {formatCurrency(group.averagePurchasePrice)}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right text-white font-medium">
                                        {group.currentPrice ? formatCurrency(group.currentPrice) : (
                                            <span className="text-gray-500">—</span>
                                        )}
                                    </TableCell>
                                    <TableCell className="text-right font-bold text-white">
                                        {group.totalValue ? formatCurrency(group.totalValue) : '—'}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex flex-col items-end gap-0.5">
                                            <div className={`flex items-center gap-1 ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                                                {isPositive ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
                                                <span className="font-semibold">
                                                    {group.performanceValue ? formatCurrency(Math.abs(group.performanceValue)) : '—'}
                                                </span>
                                            </div>
                                            <span className={`text-xs font-medium ${isPositive ? 'text-emerald-400/70' : 'text-red-400/70'}`}>
                                                {group.performancePercent ? formatPercent(group.performancePercent) : '—'}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right text-gray-400 text-sm pr-4">
                                        {group.transactions.length} achat{group.transactions.length > 1 ? 's' : ''}
                                    </TableCell>
                                </TableRow>

                                {isExpanded && group.transactions.map((tx) => {
                                    const isTxPositive = (tx.performance_value || 0) >= 0;
                                    return (
                                        <TableRow
                                            key={tx.id}
                                            className="border-b border-violet-500/5 bg-black/20 hover:bg-black/40 transition-colors"
                                        >
                                            <TableCell className="pl-14">
                                                <div className="flex items-center gap-2 text-sm text-gray-400">
                                                    <CornerDownRight className="h-4 w-4 text-violet-500/50" />
                                                    {new Date(tx.purchase_date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })}
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right text-gray-400 text-sm">
                                                {tx.quantity.toLocaleString('fr-FR', { maximumFractionDigits: 6 })}
                                            </TableCell>
                                            <TableCell className="text-right text-gray-400 text-sm">
                                                {formatCurrency(tx.purchase_price)}
                                            </TableCell>
                                            <TableCell className="text-right text-gray-500 text-sm">—</TableCell>
                                            <TableCell className="text-right text-gray-400 text-sm">
                                                {tx.total_value ? formatCurrency(tx.total_value) : '—'}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <div className="flex flex-col items-end gap-0.5 opacity-80">
                                                    <div className={`flex items-center gap-1 ${isTxPositive ? 'text-emerald-400' : 'text-red-400'}`}>
                                                        <span className="text-sm font-medium">
                                                            {tx.performance_value ? formatCurrency(Math.abs(tx.performance_value)) : '—'}
                                                        </span>
                                                    </div>
                                                    <span className={`text-[10px] font-medium ${isTxPositive ? 'text-emerald-400/70' : 'text-red-400/70'}`}>
                                                        {tx.performance_percent ? formatPercent(tx.performance_percent) : '—'}
                                                    </span>
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                {onDelete && (
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                                                        onClick={() => onDelete(tx.id)}
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </Fragment>
                        );
                    })}
                </TableBody>
            </Table>
        </div>
    )
}
