'use client';

import { IncomeEvent } from '@/types/income';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, TrendingUp, Home, Bitcoin, CircleDollarSign, ArrowRight } from 'lucide-react';

interface IncomeCalendarProps {
    events: IncomeEvent[];
}

export default function IncomeCalendar({ events }: IncomeCalendarProps) {
    // Group events by month
    const groupedEvents = events.reduce((acc, event) => {
        const date = new Date(event.payment_date);
        const monthKey = date.toLocaleString('default', { month: 'long', year: 'numeric' });
        if (!acc[monthKey]) acc[monthKey] = [];
        acc[monthKey].push(event);
        return acc;
    }, {} as Record<string, IncomeEvent[]>);

    const sortedMonths = Object.keys(groupedEvents).sort((a, b) => {
        const dateA = new Date(a);
        const dateB = new Date(b);
        return dateB.getTime() - dateA.getTime(); // Descending order
    });

    const getIcon = (type: string) => {
        switch (type) {
            case 'real_estate': return <Home className="w-4 h-4 text-blue-400" />;
            case 'stock': return <TrendingUp className="w-4 h-4 text-purple-400" />;
            case 'crypto': return <Bitcoin className="w-4 h-4 text-yellow-400" />;
            default: return <CircleDollarSign className="w-4 h-4 text-emerald-400" />;
        }
    };

    const getGradient = (type: string) => {
        switch (type) {
            case 'real_estate': return 'from-blue-500/20 to-blue-500/5 border-blue-500/20';
            case 'stock': return 'from-purple-500/20 to-purple-500/5 border-purple-500/20';
            case 'crypto': return 'from-yellow-500/20 to-yellow-500/5 border-yellow-500/20';
            default: return 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/20';
        }
    };

    return (
        <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-xl h-full shadow-xl flex flex-col">
            <CardHeader className="border-b border-gray-800/50 pb-4">
                <CardTitle className="text-lg font-medium text-gray-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-indigo-400" />
                        Payment History
                    </div>
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-y-auto pr-2 mt-4 space-y-6 custom-scrollbar" style={{ maxHeight: '600px' }}>
                {events.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center h-full">
                        <div className="w-16 h-16 bg-gray-800/50 rounded-full flex items-center justify-center mb-4">
                            <Calendar className="w-8 h-8 text-gray-600" />
                        </div>
                        <p className="text-gray-400 font-medium">No income events yet</p>
                        <p className="text-sm text-gray-500 mt-1">Add your first dividend or rent payment</p>
                    </div>
                ) : (
                    sortedMonths.map((month) => (
                        <div key={month} className="relative">
                            <div className="sticky top-0 bg-gray-900/95 backdrop-blur-sm py-2 px-3 z-10 border-b border-gray-800/50 mb-3 flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">{month}</h4>
                            </div>
                            <div className="space-y-3 pl-2">
                                {groupedEvents[month].map((event) => (
                                    <div
                                        key={event.id}
                                        className={`group relative overflow-hidden flex items-center justify-between p-3 rounded-xl border bg-gradient-to-r ${getGradient(event.asset_type)} hover:bg-gray-800/50 transition-all duration-300 hover:scale-[1.02] cursor-default`}
                                    >
                                        <div className="flex items-center gap-4 z-10">
                                            <div className={`p-2 rounded-lg bg-black/40 backdrop-blur-sm shadow-inner`}>
                                                {getIcon(event.asset_type)}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-100">{event.asset_identifier || 'Unknown Asset'}</p>
                                                <p className="text-xs text-gray-400 flex items-center gap-1">
                                                    {new Date(event.payment_date).toLocaleDateString()}
                                                    {event.description && (
                                                        <>
                                                            <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                                                            <span className="truncate max-w-[150px]">{event.description}</span>
                                                        </>
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 z-10">
                                            <span className="text-sm font-bold text-white bg-black/20 px-3 py-1 rounded-full border border-white/5">
                                                +{new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(event.amount)}
                                            </span>
                                        </div>
                                        {/* Hover Effect */}
                                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </CardContent>
        </Card>
    );
}
