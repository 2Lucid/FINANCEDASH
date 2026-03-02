'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Upload, LineChart, Home, Bitcoin, Newspaper, BarChart3, LogOut, User, Target, Bell, Wallet, Users, TrendingUp, Receipt, Rocket } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';

const navigation = [
    { name: 'Synthèse', href: '/', icon: LayoutDashboard },
    { name: 'Import', href: '/upload', icon: Upload },
    { name: 'Immobilier', href: '/real-estate', icon: Home },
    { name: 'Crypto', href: '/crypto', icon: Bitcoin },
    { name: 'Marchés', href: '/markets', icon: BarChart3 },
    { name: 'Dividendes', href: '/passive-income', icon: Wallet },
    { name: 'Alertes', href: '/alerts', icon: Bell },
    { name: 'Objectifs', href: '/goals', icon: Target },
    { name: 'Actualités', href: '/news', icon: Newspaper },
];

const startupNavigation = [
    { name: 'Tableau de bord Startup', href: '/startup', icon: Rocket },
    { name: 'Équipe', href: '/startup/team', icon: Users },
    { name: 'Levée de fonds', href: '/startup/fundraising', icon: TrendingUp },
    { name: 'Dépenses', href: '/startup/expenses', icon: Receipt },
];

export function Sidebar() {
    const pathname = usePathname();
    const [userEmail, setUserEmail] = useState<string | null>(null);
    const [accountType, setAccountType] = useState<string | null>(null);

    useEffect(() => {
        const supabase = createClient();
        async function getUser() {
            const { data: { user } } = await supabase.auth.getUser();
            if (user) {
                setUserEmail(user.email ?? null);
                // Fetch profile to get account_type
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('account_type')
                    .eq('id', user.id)
                    .single();
                setAccountType(profile?.account_type || 'personal');
            }
        }
        getUser();
    }, []);

    const currentNavigation = accountType === 'startup'
        ? [...navigation, ...startupNavigation]
        : navigation;

    return (
        <div className="fixed left-0 top-0 h-screen w-64 bg-sidebar border-r border-border flex flex-col overflow-y-auto">
            {/* Logo */}
            <div className="p-6 border-b border-border flex-shrink-0">
                <Link href="/" className="flex items-center gap-2">
                    <div className="h-8 w-8 bg-gradient-to-br from-violet-500 to-pink-500 rounded-lg flex items-center justify-center">
                        <LineChart className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-xl font-semibold text-white">Linxea</span>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1">
                {currentNavigation.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                ? 'bg-white/10 text-white'
                                : 'text-gray-400 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            <Icon className="h-5 w-5" />
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* User & Logout */}
            <div className="p-4 border-t border-border space-y-3">
                {userEmail && (
                    <div className="flex items-center gap-3 px-2">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                            <User className="h-4 w-4 text-white" />
                        </div>
                        <div className="min-w-0">
                            <div className="text-sm text-white font-medium truncate">
                                {userEmail}
                            </div>
                            <div className="text-xs text-gray-500">Client</div>
                        </div>
                    </div>
                )}
                <form action="/auth/signout" method="post">
                    <button
                        type="submit"
                        className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors w-full text-sm"
                    >
                        <LogOut className="h-4 w-4" />
                        <span className="font-medium">Déconnexion</span>
                    </button>
                </form>
            </div>
        </div>
    );
}
