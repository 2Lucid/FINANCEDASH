'use client';

import { IncomeSummary } from '@/types/income';
import { TrendingUp, Home, DollarSign, Bitcoin, Wallet, ArrowUpRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface IncomeOverviewProps {
    summary: IncomeSummary;
}

export default function IncomeOverview({ summary }: IncomeOverviewProps) {
    const cards = [
        {
            title: 'Monthly Income',
            value: summary.totalMonthly,
            icon: <DollarSign className="w-5 h-5 text-emerald-400" />,
            gradient: 'from-emerald-500/20 to-teal-500/5',
            border: 'border-emerald-500/20',
            text: 'text-emerald-400',
            subtext: `Proj. Annual: ${new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(summary.totalAnnualProjected)}`
        },
        {
            title: 'Real Estate',
            value: summary.bySource.real_estate,
            icon: <Home className="w-5 h-5 text-blue-400" />,
            gradient: 'from-blue-500/20 to-indigo-500/5',
            border: 'border-blue-500/20',
            text: 'text-blue-400',
            subtext: 'Rental Yield'
        },
        {
            title: 'Dividends',
            value: summary.bySource.stock,
            icon: <TrendingUp className="w-5 h-5 text-purple-400" />,
            gradient: 'from-purple-500/20 to-violet-500/5',
            border: 'border-purple-500/20',
            text: 'text-purple-400',
            subtext: 'Stock Markets'
        },
        {
            title: 'Staking & DeFi',
            value: summary.bySource.crypto,
            icon: <Bitcoin className="w-5 h-5 text-yellow-400" />,
            gradient: 'from-yellow-500/20 to-amber-500/5',
            border: 'border-yellow-500/20',
            text: 'text-yellow-400',
            subtext: 'Crypto Rewards'
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {cards.map((card, index) => (
                <Card
                    key={index}
                    className={`bg-gradient-to-br ${card.gradient} ${card.border} backdrop-blur-xl transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:shadow-${card.text.split('-')[1]}-500/20`}
                >
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-gray-300">
                            {card.title}
                        </CardTitle>
                        <div className={`p-2 rounded-lg bg-black/20 ${card.text}`}>
                            {card.icon}
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-white mb-1">
                            {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(card.value)}
                        </div>
                        <div className="flex items-center text-xs text-gray-400">
                            {card.subtext}
                            {index === 0 && (
                                <ArrowUpRight className="w-3 h-3 ml-1 text-emerald-400" />
                            )}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
