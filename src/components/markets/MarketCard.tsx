'use client';

import { TrendingUp, TrendingDown, Minus, Star } from 'lucide-react';

export interface MarketQuote {
    symbol: string;
    name: string;
    price: number;
    change: number;
    changePercent: number;
    currency: string;
    marketState: string;
    category: string;
    previousClose: number;
    dayHigh: number | null;
    dayLow: number | null;
}

const categoryColors: Record<string, { border: string; bg: string; text: string; badge: string }> = {
    'Indice': {
        border: 'border-amber-500/20 hover:border-amber-500/40',
        bg: 'from-amber-900/20 to-yellow-900/10',
        text: 'text-amber-400',
        badge: 'bg-amber-500/20 text-amber-300',
    },
    'Action': {
        border: 'border-blue-500/20 hover:border-blue-500/40',
        bg: 'from-blue-900/20 to-indigo-900/10',
        text: 'text-blue-400',
        badge: 'bg-blue-500/20 text-blue-300',
    },
    'Matière première': {
        border: 'border-orange-500/20 hover:border-orange-500/40',
        bg: 'from-orange-900/20 to-red-900/10',
        text: 'text-orange-400',
        badge: 'bg-orange-500/20 text-orange-300',
    },
    'Crypto': {
        border: 'border-violet-500/20 hover:border-violet-500/40',
        bg: 'from-violet-900/20 to-purple-900/10',
        text: 'text-violet-400',
        badge: 'bg-violet-500/20 text-violet-300',
    },
};

function formatPrice(price: number, currency: string): string {
    const locale = currency === 'EUR' ? 'fr-FR' : 'en-US';
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: price < 10 ? 4 : 2,
        maximumFractionDigits: price < 10 ? 4 : 2,
    }).format(price);
}

export function MarketCard({ quote, isFavorite, onToggleFavorite }: { quote: MarketQuote; isFavorite?: boolean; onToggleFavorite?: (symbol: string) => void }) {
    const isPositive = quote.change > 0;
    const isNeutral = quote.change === 0;
    const colors = categoryColors[quote.category] || categoryColors['Action'];

    const marketStateLabels: Record<string, { label: string; color: string }> = {
        'REGULAR': { label: 'Ouvert', color: 'text-emerald-400' },
        'PRE': { label: 'Pré-ouverture', color: 'text-amber-400' },
        'POST': { label: 'Après-clôture', color: 'text-blue-400' },
        'CLOSED': { label: 'Fermé', color: 'text-gray-500' },
        'PREPRE': { label: 'Pré-ouverture', color: 'text-amber-400' },
        'POSTPOST': { label: 'Fermé', color: 'text-gray-500' },
    };

    const marketState = marketStateLabels[quote.marketState] || { label: quote.marketState, color: 'text-gray-500' };

    return (
        <div
            className={`
                group relative rounded-2xl border backdrop-blur-xl p-5
                bg-gradient-to-br ${colors.bg} ${colors.border}
                transition-all duration-300
                hover:shadow-lg hover:-translate-y-1 hover:shadow-black/30
                cursor-default
            `}
        >
            {/* Glow effect on hover */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="relative z-10">
                {/* Top row: badge + favorite + market state */}
                <div className="flex items-center justify-between mb-3">
                    <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${colors.badge}`}>
                        {quote.category}
                    </span>
                    <div className="flex items-center gap-2">
                        {onToggleFavorite && (
                            <button
                                onClick={(e) => { e.stopPropagation(); onToggleFavorite(quote.symbol); }}
                                className={`p-1 rounded-full transition-all duration-300 ${isFavorite
                                        ? 'text-amber-400 hover:text-amber-300 scale-110'
                                        : 'text-gray-600 hover:text-gray-400 opacity-0 group-hover:opacity-100'
                                    }`}
                                title={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                            >
                                <Star className={`h-3.5 w-3.5 transition-all duration-300 ${isFavorite ? 'fill-amber-400' : ''}`} />
                            </button>
                        )}
                        <div className="flex items-center gap-1.5">
                            <div className={`w-1.5 h-1.5 rounded-full ${quote.marketState === 'REGULAR' ? 'bg-emerald-400 animate-pulse' : 'bg-gray-600'}`} />
                            <span className={`text-[10px] font-medium ${marketState.color}`}>
                                {marketState.label}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Name & Symbol */}
                <div className="mb-4">
                    <h3 className="text-white font-semibold text-sm truncate leading-tight" title={quote.name}>
                        {quote.name}
                    </h3>
                    <span className="text-gray-500 text-xs font-mono">{quote.symbol}</span>
                </div>

                {/* Price */}
                <div className="text-2xl font-bold text-white mb-2 tabular-nums tracking-tight">
                    {formatPrice(quote.price, quote.currency)}
                </div>

                {/* Change */}
                <div className="flex items-center gap-2">
                    <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${isNeutral
                        ? 'bg-gray-500/20 text-gray-400'
                        : isPositive
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                        {isNeutral ? (
                            <Minus className="h-3 w-3" />
                        ) : isPositive ? (
                            <TrendingUp className="h-3 w-3" />
                        ) : (
                            <TrendingDown className="h-3 w-3" />
                        )}
                        <span>{isPositive ? '+' : ''}{quote.changePercent.toFixed(2)}%</span>
                    </div>
                    <span className={`text-xs font-medium ${isNeutral ? 'text-gray-500' : isPositive ? 'text-emerald-400/70' : 'text-red-400/70'
                        }`}>
                        {isPositive ? '+' : ''}{quote.change.toFixed(2)} {quote.currency}
                    </span>
                </div>

                {/* Day range bar */}
                {quote.dayLow && quote.dayHigh && quote.dayHigh !== quote.dayLow && (
                    <div className="mt-4 pt-3 border-t border-white/5">
                        <div className="flex items-center justify-between text-[10px] text-gray-500 mb-1.5">
                            <span>{formatPrice(quote.dayLow, quote.currency)}</span>
                            <span className="text-gray-600">Jour</span>
                            <span>{formatPrice(quote.dayHigh, quote.currency)}</span>
                        </div>
                        <div className="relative h-1 bg-white/5 rounded-full overflow-hidden">
                            <div
                                className={`absolute h-full rounded-full ${isPositive ? 'bg-emerald-500/50' : 'bg-red-500/50'}`}
                                style={{
                                    left: '0%',
                                    width: `${Math.min(100, Math.max(0, ((quote.price - quote.dayLow) / (quote.dayHigh - quote.dayLow)) * 100))}%`,
                                }}
                            />
                            <div
                                className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow-sm shadow-white/30"
                                style={{
                                    left: `${Math.min(100, Math.max(0, ((quote.price - quote.dayLow) / (quote.dayHigh - quote.dayLow)) * 100))}%`,
                                    transform: 'translate(-50%, -50%)',
                                }}
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
