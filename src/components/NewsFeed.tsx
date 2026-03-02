'use client';

import { useEffect, useState } from 'react';
import { Newspaper, ExternalLink, Clock, RefreshCw, TrendingUp, Bitcoin, Sparkles } from 'lucide-react';

interface NewsItem {
    title: string;
    link: string;
    description: string;
    pubDate: string;
    source: string;
    category: 'finance' | 'crypto';
}

type Tab = 'all' | 'finance' | 'crypto';

const TABS: { key: Tab; label: string; icon: React.ComponentType<{ className?: string }>; color: string; glow: string }[] = [
    { key: 'all', label: 'Tout', icon: Sparkles, color: 'from-violet-500 to-purple-500', glow: 'violet' },
    { key: 'finance', label: 'Finance', icon: TrendingUp, color: 'from-cyan-500 to-blue-500', glow: 'cyan' },
    { key: 'crypto', label: 'Crypto', icon: Bitcoin, color: 'from-amber-500 to-orange-500', glow: 'amber' },
];

export function NewsFeed({ fullWidth = false }: { fullWidth?: boolean }) {
    const [news, setNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [activeTab, setActiveTab] = useState<Tab>('all');

    useEffect(() => {
        fetchNews(activeTab);
    }, [activeTab]);

    const fetchNews = async (category: Tab) => {
        try {
            setRefreshing(true);
            setLoading(true);
            const response = await fetch(`/api/news?category=${category}`);
            const result = await response.json();
            if (result.success) setNews(result.data);
        } catch (err) {
            console.error('Error fetching news:', err);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    const formatDate = (dateString: string) => {
        try {
            const date = new Date(dateString);
            const now = new Date();
            const diffMs = now.getTime() - date.getTime();
            const diffMins = Math.floor(diffMs / 60000);
            const diffHours = Math.floor(diffMins / 60);
            const diffDays = Math.floor(diffHours / 24);
            if (diffMins < 60) return `${diffMins}min`;
            if (diffHours < 24) return `${diffHours}h`;
            if (diffDays < 7) return `${diffDays}j`;
            return date.toLocaleDateString('fr-FR', { month: 'short', day: 'numeric' });
        } catch {
            return '';
        }
    };

    const categoryBadge = (cat: 'finance' | 'crypto') => {
        if (cat === 'crypto') {
            return (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-[0_0_8px_rgba(245,158,11,0.1)]">
                    <Bitcoin className="h-2.5 w-2.5" />
                    Crypto
                </span>
            );
        }
        return (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-[0_0_8px_rgba(6,182,212,0.1)]">
                <TrendingUp className="h-2.5 w-2.5" />
                Finance
            </span>
        );
    };

    const activeTabData = TABS.find(t => t.key === activeTab)!;

    return (
        <div className="relative rounded-2xl overflow-hidden">
            {/* Gradient border effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.08] to-transparent p-px pointer-events-none" />

            <div className="relative bg-black/40 backdrop-blur-xl rounded-2xl border border-white/[0.06]">
                {/* Header */}
                <div className="px-6 pt-5 pb-0">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2.5">
                            <div className="relative">
                                <div className={`absolute inset-0 bg-gradient-to-r ${activeTabData.color} rounded-lg blur opacity-40`} />
                                <div className={`relative p-1.5 bg-gradient-to-r ${activeTabData.color} rounded-lg`}>
                                    <Newspaper className="h-4 w-4 text-white" />
                                </div>
                            </div>
                            <h2 className="text-sm font-semibold text-white tracking-wide">Actualités</h2>
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        </div>
                        <button
                            onClick={() => fetchNews(activeTab)}
                            disabled={refreshing}
                            className="group relative p-2 rounded-lg transition-all duration-300 hover:bg-white/[0.05] disabled:opacity-50"
                            title="Rafraîchir"
                        >
                            <RefreshCw className={`h-4 w-4 text-gray-500 group-hover:text-white transition-colors ${refreshing ? 'animate-spin' : ''}`} />
                        </button>
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-1.5 pb-0">
                        {TABS.map((tab) => {
                            const Icon = tab.icon;
                            const isActive = activeTab === tab.key;
                            return (
                                <button
                                    key={tab.key}
                                    onClick={() => setActiveTab(tab.key)}
                                    className="relative flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-t-xl transition-all duration-300"
                                    style={{
                                        color: isActive ? '#fff' : '#6b7280',
                                        background: isActive ? 'rgba(255,255,255,0.05)' : 'transparent',
                                    }}
                                >
                                    {isActive && (
                                        <div
                                            className={`absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r ${tab.color} rounded-full`}
                                            style={{ boxShadow: `0 0 10px 2px rgba(139,92,246,0.3)` }}
                                        />
                                    )}
                                    <Icon className={`h-3.5 w-3.5 transition-all duration-300 ${isActive ? 'scale-110' : ''}`} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Separator with glow */}
                <div className="relative h-px">
                    <div className="absolute inset-0 bg-white/[0.06]" />
                    <div className={`absolute left-0 w-1/3 h-px bg-gradient-to-r ${activeTabData.color} opacity-50`} />
                </div>

                {/* News Grid / List */}
                {fullWidth ? (
                    // Grid layout for full-width page
                    <div className={`p-6 ${loading ? '' : 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4'}`}>
                        {loading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                                {Array.from({ length: 9 }).map((_, i) => (
                                    <div key={i} className="animate-pulse rounded-xl bg-white/[0.02] border border-white/[0.04] p-5">
                                        <div className="h-3 bg-gray-800/50 rounded-full w-16 mb-3" />
                                        <div className="h-4 bg-gray-800/50 rounded w-full mb-2" />
                                        <div className="h-4 bg-gray-800/50 rounded w-4/5 mb-3" />
                                        <div className="h-3 bg-gray-800/50 rounded w-full mb-1" />
                                        <div className="h-3 bg-gray-800/50 rounded w-2/3 mb-4" />
                                        <div className="h-3 bg-gray-800/50 rounded w-1/3" />
                                    </div>
                                ))}
                            </div>
                        ) : news.length === 0 ? (
                            <div className="col-span-full py-16 text-center">
                                <Newspaper className="h-12 w-12 text-gray-700 mx-auto mb-3" />
                                <p className="text-gray-500 text-sm">Aucune actualité disponible</p>
                            </div>
                        ) : (
                            news.map((item, index) => (
                                <a
                                    key={index}
                                    href={item.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative flex flex-col rounded-xl bg-white/[0.02] border border-white/[0.06] p-5 transition-all duration-300 hover:bg-white/[0.04] hover:border-white/[0.1] hover:shadow-[0_0_30px_rgba(139,92,246,0.05)]"
                                    style={{ animationDelay: `${index * 50}ms` }}
                                >
                                    {/* Hover glow */}
                                    <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-violet-500/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                                    <div className="relative flex-1">
                                        <div className="flex items-center justify-between mb-3">
                                            {categoryBadge(item.category)}
                                            <ExternalLink className="h-3.5 w-3.5 text-gray-700 group-hover:text-violet-400 transition-colors" />
                                        </div>

                                        <h3 className="text-sm font-semibold text-white/90 group-hover:text-white transition-colors line-clamp-2 mb-2 leading-relaxed">
                                            {item.title}
                                        </h3>

                                        {item.description && (
                                            <p className="text-xs text-gray-500 line-clamp-2 mb-4 leading-relaxed">
                                                {item.description}
                                            </p>
                                        )}
                                    </div>

                                    <div className="relative flex items-center justify-between pt-3 border-t border-white/[0.04]">
                                        <span className="text-[11px] text-gray-600 font-medium">{item.source}</span>
                                        {item.pubDate && (
                                            <span className="flex items-center gap-1 text-[11px] text-gray-600">
                                                <Clock className="h-3 w-3" />
                                                {formatDate(item.pubDate)}
                                            </span>
                                        )}
                                    </div>
                                </a>
                            ))
                        )}
                    </div>
                ) : (
                    // List layout for dashboard sidebar
                    <div className="divide-y divide-white/[0.04] max-h-[600px] overflow-y-auto scrollbar-thin">
                        {loading ? (
                            Array.from({ length: 5 }).map((_, i) => (
                                <div key={i} className="px-6 py-4 animate-pulse">
                                    <div className="h-3 bg-gray-800/50 rounded-full w-14 mb-2" />
                                    <div className="h-4 bg-gray-800/50 rounded w-5/6 mb-2" />
                                    <div className="h-3 bg-gray-800/50 rounded w-3/4 mb-2" />
                                    <div className="h-3 bg-gray-800/50 rounded w-1/4" />
                                </div>
                            ))
                        ) : news.length === 0 ? (
                            <div className="px-6 py-12 text-center">
                                <Newspaper className="h-10 w-10 text-gray-700 mx-auto mb-3" />
                                <p className="text-gray-500 text-sm">Aucune actualité disponible</p>
                            </div>
                        ) : (
                            news.map((item, index) => (
                                <a
                                    key={index}
                                    href={item.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative flex items-start gap-3 px-6 py-4 transition-all duration-200 hover:bg-white/[0.02]"
                                >
                                    {/* Left accent line on hover */}
                                    <div className={`absolute left-0 top-2 bottom-2 w-0.5 rounded-full bg-gradient-to-b ${item.category === 'crypto' ? 'from-amber-500 to-orange-500' : 'from-cyan-500 to-blue-500'} opacity-0 group-hover:opacity-100 transition-opacity`} />

                                    <div className="flex-1 min-w-0">
                                        {activeTab === 'all' && (
                                            <div className="mb-1.5">{categoryBadge(item.category)}</div>
                                        )}
                                        <h3 className="text-sm font-medium text-white/90 group-hover:text-white transition-colors line-clamp-2 leading-relaxed">
                                            {item.title}
                                        </h3>
                                        {item.description && (
                                            <p className="text-xs text-gray-500/80 mt-1 line-clamp-1">
                                                {item.description}
                                            </p>
                                        )}
                                        <div className="flex items-center gap-3 mt-2">
                                            <span className="text-[11px] text-gray-600 font-medium">{item.source}</span>
                                            {item.pubDate && (
                                                <span className="flex items-center gap-1 text-[11px] text-gray-600">
                                                    <Clock className="h-3 w-3" />
                                                    {formatDate(item.pubDate)}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <ExternalLink className="h-3.5 w-3.5 text-gray-700 group-hover:text-violet-400 mt-1 shrink-0 transition-colors" />
                                </a>
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
