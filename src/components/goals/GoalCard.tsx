'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, Target, Calendar, CheckCircle2, TrendingUp, Sparkles } from 'lucide-react';
import { deleteGoal } from '@/app/goals/actions';
import { useTransition } from 'react';

interface Goal {
    id: string;
    title: string;
    target_amount: number;
    current_amount: number | null;
    target_date: string;
}

interface GoalCardProps {
    goal: Goal;
    totalPatrimony?: number;
}

export function GoalCard({ goal, totalPatrimony = 0 }: GoalCardProps) {
    const [isPending, startTransition] = useTransition();

    const current = goal.current_amount || 0;
    const progress = Math.min(100, Math.max(0, (current / goal.target_amount) * 100));
    const isCompleted = progress >= 100;

    const handleDelete = () => {
        if (confirm('Voulez-vous vraiment supprimer cet objectif ?')) {
            startTransition(async () => {
                await deleteGoal(goal.id);
            });
        }
    };

    return (
        <div className="group relative">
            {/* Animated Glow Effect on Hover */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-2xl opacity-20 group-hover:opacity-75 transition duration-500 blur-md group-hover:blur-lg"></div>

            <Card className="relative bg-[#0b0c15]/90 backdrop-blur-xl border-white/5 hover:border-white/10 transition-all duration-300 overflow-hidden shadow-xl">
                {/* Subtle sheen reflection */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3 relative z-10">
                    <CardTitle className="text-base font-bold text-white flex items-center gap-3">
                        <div className={`p-2.5 rounded-xl transition-all duration-300 ${isCompleted ? 'bg-green-500/20 text-green-400 shadow-[0_0_15px_-3px_rgba(34,197,94,0.3)]' : 'bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 group-hover:shadow-[0_0_15px_-3px_rgba(59,130,246,0.3)]'}`}>
                            {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : <Target className="h-4 w-4" />}
                        </div>
                        <span className="tracking-wide">{goal.title}</span>
                    </CardTitle>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-gray-600 hover:text-red-400 hover:bg-red-500/10 transition-all opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0"
                        onClick={handleDelete}
                        disabled={isPending}
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </CardHeader>

                <CardContent className="relative z-10">
                    <div className="flex justify-between items-end mb-4">
                        <div>
                            <div className="text-3xl font-bold text-white tracking-tight drop-shadow-md">
                                {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(current)}
                            </div>
                            <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">Épargne actuelle</div>
                        </div>
                        <div className="text-right">
                            <div className="text-sm font-medium text-gray-400">
                                / {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(goal.target_amount)}
                            </div>
                            <div className="text-[10px] text-gray-600 font-bold uppercase tracking-widest mt-1">Cible</div>
                        </div>
                    </div>

                    {/* Laser Progress Bar */}
                    <div className="relative h-2 w-full bg-gray-900/80 rounded-full overflow-hidden mb-5 box-content border border-white/5">
                        <div
                            className={`absolute h-full rounded-full transition-all duration-1000 ease-out ${isCompleted ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 'bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-500'}`}
                            style={{ width: `${progress}%` }}
                        >
                            {/* Animated Shine/Glow inside bar */}
                            <div className="absolute inset-0 bg-white/30 animate-[shimmer_2s_infinite]"></div>
                            {/* End of bar glow */}
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-4 bg-white/80 blur-[4px]"></div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5 text-gray-400 bg-white/5 px-2.5 py-1.5 rounded-md border border-white/5">
                            <Calendar className="h-3 w-3" />
                            {new Date(goal.target_date).toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' })}
                        </div>

                        <div className={`px-2.5 py-1.5 rounded-md font-bold flex items-center gap-1.5 border ${isCompleted
                            ? 'bg-green-500/10 text-green-400 border-green-500/20 shadow-[0_0_10px_-3px_rgba(34,197,94,0.2)]'
                            : 'bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-[0_0_10px_-3px_rgba(59,130,246,0.2)]'
                            }`}>
                            {isCompleted ? <Sparkles className="h-3 w-3" /> : <TrendingUp className="h-3 w-3" />}
                            {progress.toFixed(1)}%
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
