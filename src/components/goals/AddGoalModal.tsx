'use client';

import { useState, useTransition } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Target, Sparkles, Wallet } from 'lucide-react';
import { addGoal } from '@/app/goals/actions';

export function AddGoalModal() {
    const [open, setOpen] = useState(false);
    const [isPending, startTransition] = useTransition();

    const handleSubmit = async (formData: FormData) => {
        startTransition(async () => {
            const result = await addGoal(null, formData);
            if (result.success) {
                setOpen(false);
            } else {
                alert('Erreur lors de l\'ajout de l\'objectif');
            }
        });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="relative overflow-hidden bg-white/5 border border-white/10 hover:bg-white/10 text-white shadow-[0_0_20px_-5px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_-5px_rgba(59,130,246,0.5)] transition-all duration-300 group">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <Plus className="mr-2 h-4 w-4 text-blue-400 group-hover:scale-110 transition-transform" />
                    <span className="relative z-10">Nouvel Objectif</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#0b0c15]/95 backdrop-blur-2xl border-white/10 text-white sm:max-w-md shadow-2xl overflow-hidden">
                {/* Background Glow */}
                <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-blue-500/5 blur-[100px] pointer-events-none"></div>

                <DialogHeader className="relative z-10">
                    <DialogTitle className="flex items-center gap-3 text-xl font-bold">
                        <div className="p-2.5 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl border border-white/5 shadow-inner">
                            <Target className="h-5 w-5 text-blue-400" />
                        </div>
                        Définir un nouvel objectif
                    </DialogTitle>
                </DialogHeader>

                <form action={handleSubmit} className="space-y-6 py-4 relative z-10">
                    <div className="space-y-2 group">
                        <label htmlFor="title" className="text-xs font-bold uppercase tracking-wider text-gray-400 pl-1 group-focus-within:text-blue-400 transition-colors">Titre de l'objectif</label>
                        <div className="relative">
                            <Input
                                id="title"
                                name="title"
                                placeholder="Ex: Résidence principale, Vacances..."
                                required
                                className="bg-[#1a1b26]/50 border-white/10 text-white placeholder:text-gray-600 focus-visible:ring-blue-500/30 focus-visible:border-blue-500/50 h-12 rounded-xl pl-11 shadow-inner focus:bg-[#1a1b26] transition-all"
                            />
                            <Sparkles className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 group-focus-within:text-blue-400 transition-colors" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-5">
                        <div className="space-y-2 group">
                            <label htmlFor="targetAmount" className="text-xs font-bold uppercase tracking-wider text-gray-400 pl-1 group-focus-within:text-green-400 transition-colors">Cible (€)</label>
                            <div className="relative">
                                <Input
                                    id="targetAmount"
                                    name="targetAmount"
                                    type="number"
                                    placeholder="100 000"
                                    required
                                    className="bg-[#1a1b26]/50 border-white/10 text-white placeholder:text-gray-600 focus-visible:ring-green-500/30 focus-visible:border-green-500/50 h-12 rounded-xl pl-11 shadow-inner focus:bg-[#1a1b26] transition-all"
                                />
                                <Target className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 group-focus-within:text-green-400 transition-colors" />
                            </div>
                        </div>
                        <div className="space-y-2 group">
                            <label htmlFor="currentAmount" className="text-xs font-bold uppercase tracking-wider text-gray-400 pl-1 group-focus-within:text-blue-400 transition-colors">Épargné (€)</label>
                            <div className="relative">
                                <Input
                                    id="currentAmount"
                                    name="currentAmount"
                                    type="number"
                                    placeholder="10 000"
                                    className="bg-[#1a1b26]/50 border-white/10 text-white placeholder:text-gray-600 focus-visible:ring-blue-500/30 focus-visible:border-blue-500/50 h-12 rounded-xl pl-11 shadow-inner focus:bg-[#1a1b26] transition-all"
                                />
                                <Wallet className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500 group-focus-within:text-blue-400 transition-colors" />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2 group">
                        <label htmlFor="targetDate" className="text-xs font-bold uppercase tracking-wider text-gray-400 pl-1 group-focus-within:text-purple-400 transition-colors">Date Cible</label>
                        <Input
                            id="targetDate"
                            name="targetDate"
                            type="date"
                            required
                            className="bg-[#1a1b26]/50 border-white/10 text-white placeholder:text-gray-600 focus-visible:ring-purple-500/30 focus-visible:border-purple-500/50 h-12 rounded-xl shadow-inner focus:bg-[#1a1b26] transition-all [color-scheme:dark]"
                        />
                    </div>

                    <div className="pt-2">
                        <Button
                            type="submit"
                            disabled={isPending}
                            className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white border-0 shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] rounded-xl font-bold tracking-wide"
                        >
                            {isPending ? (
                                <div className="flex items-center gap-2">
                                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                    Création en cours...
                                </div>
                            ) : (
                                'Créer l\'objectif'
                            )}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
