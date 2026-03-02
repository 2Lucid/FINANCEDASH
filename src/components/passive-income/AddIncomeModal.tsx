'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Loader2 } from 'lucide-react';
import { IncomeSourceType } from '@/types/income';

interface AddIncomeModalProps {
    onSuccess: () => void;
}

export default function AddIncomeModal({ onSuccess }: AddIncomeModalProps) {
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        asset_type: 'stock' as IncomeSourceType,
        asset_identifier: '',
        amount: '',
        payment_date: new Date().toISOString().split('T')[0],
        description: ''
    });

    const supabase = createClient();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { data: { user } } = await supabase.auth.getUser();

            if (!user) {
                throw new Error("User not authenticated");
            }

            const { error } = await supabase
                .from('passive_income_events')
                .insert([
                    {
                        user_id: user.id,
                        asset_type: formData.asset_type,
                        asset_identifier: formData.asset_identifier,
                        amount: parseFloat(formData.amount),
                        payment_date: formData.payment_date,
                        description: formData.description
                    }
                ]);

            if (error) throw error;

            setFormData({
                asset_type: 'stock',
                asset_identifier: '',
                amount: '',
                payment_date: new Date().toISOString().split('T')[0],
                description: ''
            });
            setOpen(false);
            onSuccess();
        } catch (error) {
            console.error('Error adding income:', error);
            alert('Failed to add income event');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/20 transition-all duration-300 hover:scale-105">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Income
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-gray-950 border-gray-800 text-gray-100">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                        Add Passive Income
                    </DialogTitle>
                    <DialogDescription className="text-gray-400">
                        Record a new dividend payment or passive income event manually.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Type</label>
                        <select
                            className="w-full flex h-10 w-full rounded-md border border-gray-800 bg-gray-900 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-white"
                            value={formData.asset_type}
                            onChange={(e) => setFormData({ ...formData, asset_type: e.target.value as IncomeSourceType })}
                            required
                        >
                            <option value="stock">Stock / Dividend</option>
                            <option value="real_estate">Real Estate Rent</option>
                            <option value="crypto">Crypto Staking</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Asset Name (e.g. AAPL, Bitcoin)</label>
                        <Input
                            value={formData.asset_identifier}
                            onChange={(e) => setFormData({ ...formData, asset_identifier: e.target.value })}
                            placeholder="Identifier"
                            required
                            className="bg-gray-900 border-gray-800 text-white focus:border-emerald-500/50"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Amount (€)</label>
                            <Input
                                type="number"
                                step="0.01"
                                value={formData.amount}
                                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                                placeholder="0.00"
                                required
                                className="bg-gray-900 border-gray-800 text-white focus:border-emerald-500/50"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Date</label>
                            <Input
                                type="date"
                                value={formData.payment_date}
                                onChange={(e) => setFormData({ ...formData, payment_date: e.target.value })}
                                required
                                className="bg-gray-900 border-gray-800 text-white focus:border-emerald-500/50"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Description (Optional)</label>
                        <Input
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            placeholder="Notes..."
                            className="bg-gray-900 border-gray-800 text-white focus:border-emerald-500/50"
                        />
                    </div>

                    <DialogFooter className="mt-6">
                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                'Add Income'
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
