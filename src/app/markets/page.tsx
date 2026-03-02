'use client';

import { useEffect, useState, useCallback } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { MarketCard, MarketQuote } from '@/components/markets/MarketCard';
import { Search, RefreshCw, TrendingUp, BarChart3, Sparkles, Globe, Star } from 'lucide-react';

const CATEGORIES = [
    { key: 'all', label: 'Tous', icon: Globe },
    { key: 'favorites', label: '⭐ Favoris', icon: Star },
    { key: 'Indice', label: 'Indices', icon: BarChart3 },
    { key: 'Action', label: 'Actions', icon: TrendingUp },
    { key: 'Matière première', label: 'Matières premières', icon: Sparkles },
    { key: 'Crypto', label: 'Crypto', icon: Sparkles },
];

const FAVORITES_STORAGE_KEY = 'linxea-market-favorites';

function loadFavorites(): Set<string> {
    if (typeof window === 'undefined') return new Set();
    try {
        const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
        return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch { return new Set(); }
}

function saveFavorites(favorites: Set<string>) {
    try {
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify([...favorites]));
    } catch { /* ignore */ }
}

export default function MarketsPage() {
    const [quotes, setQuotes] = useState<MarketQuote[]>([]);
    const [searchResults, setSearchResults] = useState<MarketQuote[]>([]);
    const [loading, setLoading] = useState(true);
    const [searching, setSearching] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('all');
    const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
    const [refreshing, setRefreshing] = useState(false);
    const [favorites, setFavorites] = useState<Set<string>>(new Set());

    // Load favorites from localStorage on mount
    useEffect(() => {
        setFavorites(loadFavorites());
    }, []);

    const toggleFavorite = useCallback((symbol: string) => {
        setFavorites(prev => {
            const next = new Set(prev);
            if (next.has(symbol)) next.delete(symbol);
            else next.add(symbol);
            saveFavorites(next);
            return next;
        });
    }, []);

    const fetchMarketData = useCallback(async (isRefresh = false) => {
        try {
            if (isRefresh) setRefreshing(true);
            else setLoading(true);

            const res = await fetch('/api/markets');
            const data = await res.json();

            if (Array.isArray(data)) {
                setQuotes(data);
                setLastUpdate(new Date());
            }
        } catch (error) {
            console.error('Failed to fetch market data:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    // Fetch on mount
    useEffect(() => {
        fetchMarketData();
    }, [fetchMarketData]);

    // Auto-refresh every 60 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            fetchMarketData(true);
        }, 60000);
        return () => clearInterval(interval);
    }, [fetchMarketData]);

    // Search Yahoo Finance
    useEffect(() => {
        if (searchQuery.length < 2) {
            setSearchResults([]);
            setSearching(false);
            return;
        }

        const timeout = setTimeout(async () => {
            setSearching(true);
            try {
                const res = await fetch(`/api/markets?q=${encodeURIComponent(searchQuery)}`);
                const data = await res.json();
                if (Array.isArray(data)) {
                    setSearchResults(data);
                }
            } catch (error) {
                console.error('Search failed:', error);
            } finally {
                setSearching(false);
            }
        }, 400);

        return () => clearTimeout(timeout);
    }, [searchQuery]);

    // Filter quotes by category and local search
    const filteredQuotes = quotes.filter(q => {
        const matchesCategory = activeCategory === 'all' || activeCategory === 'favorites'
            ? (activeCategory === 'favorites' ? favorites.has(q.symbol) : true)
            : q.category === activeCategory;
        const matchesSearch = searchQuery.length < 2 ||
            q.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            q.symbol.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Sort: favorites first, then alphabetical
    const sortedQuotes = [...filteredQuotes].sort((a, b) => {
        const aFav = favorites.has(a.symbol) ? 0 : 1;
        const bFav = favorites.has(b.symbol) ? 0 : 1;
        if (aFav !== bFav) return aFav - bFav;
        return a.name.localeCompare(b.name);
    });

    // Determine which quotes to display
    const displayQuotes = searchQuery.length >= 2 && searchResults.length > 0
        ? searchResults
        : sortedQuotes;

    // Stats
    const gainers = quotes.filter(q => q.changePercent > 0).length;
    const losers = quotes.filter(q => q.changePercent < 0).length;
    const bestPerformer = quotes.length > 0
        ? quotes.reduce((best, q) => q.changePercent > best.changePercent ? q : best, quotes[0])
        : null;

    return (
        <div className="flex min-h-screen bg-black overflow-hidden relative">
            {/* Animated background */}
            <div className="fixed inset-0 bg-gradient-to-br from-emerald-900/10 via-black to-amber-900/10 pointer-events-none" />
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-600/5 via-transparent to-transparent pointer-events-none" />
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-amber-600/5 via-transparent to-transparent pointer-events-none" />

            {/* Grid pattern */}
            <div className="fixed inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />

            <Sidebar />

            <main className="flex-1 ml-64 p-8 relative z-10">
                {/* Hero Section */}
                <div className="relative mb-10 overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-900/20 via-teal-900/15 to-amber-900/20 border border-emerald-500/15 backdrop-blur-xl shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/5 to-amber-600/5 animate-pulse" />

                    {/* Floating orbs */}
                    <div className="absolute -top-20 -right-20 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl" />
                    <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl" />

                    <div className="relative p-8 lg:p-12">
                        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-emerald-400">
                                    <BarChart3 className="h-5 w-5" />
                                    <span className="text-sm font-medium uppercase tracking-wider">Salle des Marchés</span>
                                </div>
                                <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-400 bg-clip-text text-transparent">
                                    Marchés en Direct
                                </h1>
                                <p className="text-gray-400 text-lg max-w-xl">
                                    Suivez les indices, actions, matières premières et cryptomonnaies en temps réel
                                </p>
                            </div>

                            {/* Quick stats */}
                            <div className="flex items-center gap-6">
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-white">{quotes.length}</div>
                                    <div className="text-xs text-gray-500 mt-1">Valeurs</div>
                                </div>
                                <div className="h-10 w-px bg-white/10" />
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-emerald-400">{gainers}</div>
                                    <div className="text-xs text-gray-500 mt-1">En hausse</div>
                                </div>
                                <div className="h-10 w-px bg-white/10" />
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-red-400">{losers}</div>
                                    <div className="text-xs text-gray-500 mt-1">En baisse</div>
                                </div>
                            </div>
                        </div>

                        {/* Best performer ticker */}
                        {bestPerformer && (
                            <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-3">
                                <span className="text-xs text-gray-500">Meilleure perf. du jour:</span>
                                <span className="text-sm font-semibold text-white">{bestPerformer.name}</span>
                                <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded-full">
                                    +{bestPerformer.changePercent.toFixed(2)}%
                                </span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Search & Filters Bar */}
                <div className="flex flex-col lg:flex-row gap-4 mb-8">
                    {/* Search */}
                    <div className="relative flex-1 max-w-lg">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Rechercher une valeur, un ticker, un indice..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 bg-white/[0.03] border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500/40 focus:bg-white/[0.05] transition-all duration-200 text-sm backdrop-blur-sm"
                        />
                        {searching && (
                            <div className="absolute right-4 top-1/2 -translate-y-1/2">
                                <RefreshCw className="h-4 w-4 text-emerald-400 animate-spin" />
                            </div>
                        )}
                    </div>

                    {/* Category tabs */}
                    <div className="flex items-center gap-1.5 bg-white/[0.02] rounded-xl p-1 border border-white/5">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat.key}
                                onClick={() => setActiveCategory(cat.key)}
                                className={`px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${activeCategory === cat.key
                                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                    : 'text-gray-500 hover:text-gray-300 hover:bg-white/5 border border-transparent'
                                    }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>

                    {/* Refresh button */}
                    <button
                        onClick={() => fetchMarketData(true)}
                        disabled={refreshing}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all duration-200 text-sm"
                    >
                        <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
                        <span className="hidden sm:inline">Actualiser</span>
                    </button>
                </div>

                {/* Last update */}
                {lastUpdate && (
                    <div className="text-xs text-gray-600 mb-4">
                        Dernière mise à jour: {lastUpdate.toLocaleTimeString('fr-FR')}
                        {' · '}Actualisation automatique toutes les 60s
                    </div>
                )}

                {/* Loading state */}
                {loading && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {Array.from({ length: 12 }).map((_, i) => (
                            <div
                                key={i}
                                className="rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm p-5 animate-pulse"
                            >
                                <div className="flex justify-between mb-3">
                                    <div className="h-4 w-16 bg-white/5 rounded-full" />
                                    <div className="h-4 w-12 bg-white/5 rounded-full" />
                                </div>
                                <div className="h-4 w-32 bg-white/5 rounded mb-1" />
                                <div className="h-3 w-20 bg-white/5 rounded mb-4" />
                                <div className="h-7 w-28 bg-white/5 rounded mb-2" />
                                <div className="h-5 w-24 bg-white/5 rounded-full" />
                            </div>
                        ))}
                    </div>
                )}

                {/* Market Cards Grid */}
                {!loading && (
                    <>
                        {displayQuotes.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                                    <Search className="h-7 w-7 text-gray-600" />
                                </div>
                                <h3 className="text-lg font-semibold text-gray-400 mb-2">
                                    Aucun résultat
                                </h3>
                                <p className="text-gray-600 text-sm max-w-md">
                                    {searchQuery.length >= 2
                                        ? `Aucune valeur trouvée pour "${searchQuery}". Essayez un autre terme de recherche.`
                                        : 'Aucune valeur disponible dans cette catégorie.'
                                    }
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                {displayQuotes.map((quote) => (
                                    <MarketCard
                                        key={quote.symbol}
                                        quote={quote}
                                        isFavorite={favorites.has(quote.symbol)}
                                        onToggleFavorite={toggleFavorite}
                                    />
                                ))}
                            </div>
                        )}
                    </>
                )}
            </main>
        </div>
    );
}
