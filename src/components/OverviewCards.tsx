import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight, DollarSign, Wallet, TrendingUp } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface OverviewCardsProps {
    totalValue: number;
    totalPerformance: number;
    totalPerformancePercent: number;
    numberOfAssets: number;
    loading?: boolean;
}

export function OverviewCards({
    totalValue,
    totalPerformance,
    totalPerformancePercent,
    numberOfAssets,
    loading
}: OverviewCardsProps) {

    if (loading) {
        return (
            <div className="grid gap-6 md:grid-cols-3">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="h-32 rounded-xl bg-card/50 animate-pulse" />
                ))}
            </div>
        );
    }

    const isPositive = totalPerformance >= 0;

    return (
        <div className="grid gap-6 md:grid-cols-3">
            {/* Total Value Card */}
            <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-2xl">
                <div className="absolute top-0 right-0 p-4 opacity-20">
                    <DollarSign className="h-24 w-24" />
                </div>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 z-10">
                    <CardTitle className="text-sm font-medium text-blue-100">Valorisation Totale</CardTitle>
                    <DollarSign className="h-4 w-4 text-blue-100" />
                </CardHeader>
                <CardContent className="z-10 relative">
                    <div className="text-3xl font-bold tracking-tight">{formatCurrency(totalValue)}</div>
                    <p className="text-xs text-blue-100 mt-1">
                        Actifs sous gestion
                    </p>
                </CardContent>
            </Card>

            {/* Performance Card */}
            <Card className="relative overflow-hidden border border-white/10 bg-card/50 backdrop-blur-sm shadow-xl">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Plus/Moins-value</CardTitle>
                    {isPositive ? (
                        <TrendingUp className="h-4 w-4 text-green-500" />
                    ) : (
                        <TrendingUp className="h-4 w-4 text-red-500 transform rotate-180" />
                    )}
                </CardHeader>
                <CardContent>
                    <div className={`text-3xl font-bold tracking-tight ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                        {isPositive ? '+' : ''}{formatCurrency(totalPerformance)}
                    </div>
                    <div className="flex items-center mt-1">
                        <span className={`text-sm font-medium px-2 py-0.5 rounded-full ${isPositive ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                            {isPositive ? '+' : ''}{totalPerformancePercent.toFixed(2)}%
                        </span>
                        <span className="text-xs text-muted-foreground ml-2">depuis l'origine</span>
                    </div>
                </CardContent>
            </Card>

            {/* Assets Count Card */}
            <Card className="relative overflow-hidden border border-white/10 bg-card/50 backdrop-blur-sm shadow-xl">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">Diversification</CardTitle>
                    <Wallet className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-3xl font-bold tracking-tight">{numberOfAssets}</div>
                    <p className="text-xs text-muted-foreground mt-1">
                        Lignes en portefeuille
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
