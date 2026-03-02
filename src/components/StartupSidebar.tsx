'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Users, TrendingUp, Receipt, LogOut, User, Rocket } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';

const navigation = [
    { name: 'Dashboard', href: '/startup', icon: LayoutDashboard },
    { name: 'Équipe', href: '/startup/team', icon: Users },
    { name: 'Levée de fonds', href: '/startup/fundraising', icon: TrendingUp },
    { name: 'Dépenses', href: '/startup/expenses', icon: Receipt },
];

export function StartupSidebar() {
    const pathname = usePathname();
    const [userEmail, setUserEmail] = useState<string | null>(null);
    const [fullName, setFullName] = useState<string | null>(null);

    useEffect(() => {
        const supabase = createClient();
        supabase.auth.getUser().then(({ data: { user } }) => {
            setUserEmail(user?.email ?? null);
            setFullName(user?.user_metadata?.full_name ?? null);
        });
    }, []);

    return (
        <div className="startup-sidebar">
            {/* Logo */}
            <div className="startup-sidebar-logo">
                <Link href="/startup" className="startup-sidebar-logo-link">
                    <div className="startup-sidebar-logo-icon">
                        <Rocket className="startup-sidebar-rocket" />
                    </div>
                    <span className="startup-sidebar-brand">Lucid</span>
                    <span className="startup-sidebar-badge">Startup</span>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="startup-sidebar-nav">
                {navigation.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`startup-sidebar-link ${isActive ? 'active' : ''}`}
                        >
                            <Icon className="startup-sidebar-link-icon" />
                            <span className="startup-sidebar-link-text">{item.name}</span>
                            {isActive && <div className="startup-sidebar-active-dot" />}
                        </Link>
                    );
                })}
            </nav>

            {/* User & Logout */}
            <div className="startup-sidebar-footer">
                {userEmail && (
                    <div className="startup-sidebar-user">
                        <div className="startup-sidebar-avatar">
                            <User className="startup-sidebar-avatar-icon" />
                        </div>
                        <div className="startup-sidebar-user-info">
                            <div className="startup-sidebar-user-name">
                                {fullName || userEmail}
                            </div>
                            <div className="startup-sidebar-user-role">Founder</div>
                        </div>
                    </div>
                )}
                <form action="/auth/signout" method="post">
                    <button
                        type="submit"
                        className="startup-sidebar-logout"
                    >
                        <LogOut className="startup-sidebar-logout-icon" />
                        <span>Déconnexion</span>
                    </button>
                </form>
            </div>

            <style jsx>{`
                .startup-sidebar {
                    position: fixed;
                    left: 0;
                    top: 0;
                    height: 100vh;
                    width: 260px;
                    background: linear-gradient(180deg, #0a0a0a 0%, #0d0d12 100%);
                    border-right: 1px solid rgba(255, 255, 255, 0.06);
                    display: flex;
                    flex-direction: column;
                    z-index: 50;
                }

                .startup-sidebar-logo {
                    padding: 24px 20px;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
                }

                .startup-sidebar-logo-link {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    text-decoration: none;
                }

                .startup-sidebar-logo-icon {
                    height: 40px;
                    width: 40px;
                    background: linear-gradient(135deg, #f97316, #ec4899);
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 0 20px rgba(249, 115, 22, 0.3);
                }

                .startup-sidebar-rocket {
                    height: 22px;
                    width: 22px;
                    color: white;
                }

                .startup-sidebar-brand {
                    font-size: 22px;
                    font-weight: 700;
                    color: white;
                    letter-spacing: -0.02em;
                }

                .startup-sidebar-badge {
                    font-size: 10px;
                    font-weight: 600;
                    color: #f97316;
                    background: rgba(249, 115, 22, 0.12);
                    padding: 2px 8px;
                    border-radius: 20px;
                    letter-spacing: 0.05em;
                    text-transform: uppercase;
                }

                .startup-sidebar-nav {
                    flex: 1;
                    padding: 16px 12px;
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }

                .startup-sidebar-link {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 12px 16px;
                    border-radius: 12px;
                    color: #9ca3af;
                    text-decoration: none;
                    font-size: 14px;
                    font-weight: 500;
                    transition: all 0.2s ease;
                    position: relative;
                }

                .startup-sidebar-link:hover {
                    color: white;
                    background: rgba(255, 255, 255, 0.04);
                }

                .startup-sidebar-link.active {
                    color: white;
                    background: linear-gradient(135deg, rgba(249, 115, 22, 0.12), rgba(236, 72, 153, 0.08));
                    border: 1px solid rgba(249, 115, 22, 0.15);
                }

                .startup-sidebar-link-icon {
                    height: 20px;
                    width: 20px;
                    flex-shrink: 0;
                }

                .startup-sidebar-link-text {
                    flex: 1;
                }

                .startup-sidebar-active-dot {
                    width: 6px;
                    height: 6px;
                    border-radius: 50%;
                    background: #f97316;
                    box-shadow: 0 0 8px rgba(249, 115, 22, 0.5);
                }

                .startup-sidebar-footer {
                    padding: 16px;
                    border-top: 1px solid rgba(255, 255, 255, 0.06);
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }

                .startup-sidebar-user {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 0 8px;
                }

                .startup-sidebar-avatar {
                    height: 36px;
                    width: 36px;
                    border-radius: 50%;
                    background: linear-gradient(135deg, #f97316, #ec4899);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }

                .startup-sidebar-avatar-icon {
                    height: 18px;
                    width: 18px;
                    color: white;
                }

                .startup-sidebar-user-info {
                    min-width: 0;
                }

                .startup-sidebar-user-name {
                    font-size: 13px;
                    font-weight: 600;
                    color: white;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                }

                .startup-sidebar-user-role {
                    font-size: 11px;
                    color: #f97316;
                    font-weight: 500;
                }

                .startup-sidebar-logout {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 10px 16px;
                    border-radius: 12px;
                    color: #9ca3af;
                    background: none;
                    border: none;
                    font-size: 13px;
                    font-weight: 500;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    width: 100%;
                }

                .startup-sidebar-logout:hover {
                    color: #ef4444;
                    background: rgba(239, 68, 68, 0.08);
                }

                .startup-sidebar-logout-icon {
                    height: 16px;
                    width: 16px;
                }
            `}</style>
        </div>
    );
}
