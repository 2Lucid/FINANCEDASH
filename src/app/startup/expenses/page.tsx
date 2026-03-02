'use client';

import { Sidebar } from '@/components/Sidebar';
import { Receipt, ArrowDownRight, TrendingDown, Server, Palette, Megaphone, Building2, Coffee, Wifi } from 'lucide-react';

interface Expense {
    id: number;
    name: string;
    category: string;
    amount: number;
    date: string;
    icon: React.ElementType;
    color: string;
    recurring: boolean;
}

const expenses: Expense[] = [
    { id: 1, name: 'AWS Hosting', category: 'Infrastructure', amount: 420, date: '10 Fév 2026', icon: Server, color: '#f97316', recurring: true },
    { id: 2, name: 'Figma Pro', category: 'Design', amount: 45, date: '8 Fév 2026', icon: Palette, color: '#ec4899', recurring: true },
    { id: 3, name: 'Google Ads', category: 'Marketing', amount: 800, date: '5 Fév 2026', icon: Megaphone, color: '#6366f1', recurring: true },
    { id: 4, name: 'Coworking Space', category: 'Bureau', amount: 1200, date: '1 Fév 2026', icon: Building2, color: '#10b981', recurring: true },
    { id: 5, name: 'Team Lunch', category: 'Divers', amount: 85, date: '31 Jan 2026', icon: Coffee, color: '#f59e0b', recurring: false },
    { id: 6, name: 'Vercel Pro', category: 'Infrastructure', amount: 20, date: '28 Jan 2026', icon: Server, color: '#f97316', recurring: true },
    { id: 7, name: 'Fibre Office', category: 'Bureau', amount: 60, date: '25 Jan 2026', icon: Wifi, color: '#10b981', recurring: true },
    { id: 8, name: 'LinkedIn Ads', category: 'Marketing', amount: 500, date: '20 Jan 2026', icon: Megaphone, color: '#6366f1', recurring: false },
];

const categories = [
    { name: 'Infrastructure', total: 440, color: '#f97316', percent: 18 },
    { name: 'Marketing', total: 1300, color: '#6366f1', percent: 53 },
    { name: 'Bureau', total: 1260, color: '#10b981', percent: 22 },
    { name: 'Design', total: 45, color: '#ec4899', percent: 2 },
    { name: 'Divers', total: 85, color: '#f59e0b', percent: 5 },
];

export default function ExpensesPage() {
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
    const recurringTotal = expenses.filter(e => e.recurring).reduce((sum, e) => sum + e.amount, 0);

    return (
        <div className="flex min-h-screen bg-black">
            <Sidebar />
            <main className="flex-1 ml-64 p-8">
                <div className="startup-header">
                    <div>
                        <h1 className="startup-page-title">Dépenses</h1>
                        <p className="startup-page-subtitle">Suivi de vos dépenses mensuelles</p>
                    </div>
                    <button className="expense-add-btn">
                        <Receipt size={16} />
                        Ajouter une dépense
                    </button>
                </div>

                {/* Summary Cards */}
                <div className="expense-summary">
                    <div className="expense-summary-card main">
                        <TrendingDown size={22} className="expense-summary-icon" />
                        <div>
                            <div className="expense-summary-label">Total ce mois</div>
                            <div className="expense-summary-value">
                                {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(totalExpenses)}
                            </div>
                        </div>
                    </div>
                    <div className="expense-summary-card">
                        <div>
                            <div className="expense-summary-label">Récurrentes</div>
                            <div className="expense-summary-value small">
                                {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(recurringTotal)}
                                <span className="expense-summary-sub">/mois</span>
                            </div>
                        </div>
                    </div>
                    <div className="expense-summary-card">
                        <div>
                            <div className="expense-summary-label">Burn Rate</div>
                            <div className="expense-summary-value small">
                                €8,200
                                <span className="expense-summary-sub">/mois</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="expense-grid">
                    {/* Categories */}
                    <div className="expense-card">
                        <h2 className="expense-card-title">Par catégorie</h2>
                        <div className="expense-categories">
                            {categories.map((cat) => (
                                <div key={cat.name} className="expense-category">
                                    <div className="expense-cat-header">
                                        <div className="expense-cat-info">
                                            <div className="expense-cat-dot" style={{ background: cat.color }} />
                                            <span className="expense-cat-name">{cat.name}</span>
                                        </div>
                                        <div className="expense-cat-amounts">
                                            <span className="expense-cat-total">
                                                {new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(cat.total)}
                                            </span>
                                            <span className="expense-cat-percent">{cat.percent}%</span>
                                        </div>
                                    </div>
                                    <div className="expense-cat-bar">
                                        <div className="expense-cat-fill" style={{ width: `${cat.percent}%`, background: cat.color }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Expense List */}
                    <div className="expense-card">
                        <h2 className="expense-card-title">Dernières dépenses</h2>
                        <div className="expense-list">
                            {expenses.map((expense) => {
                                const Icon = expense.icon;
                                return (
                                    <div key={expense.id} className="expense-item">
                                        <div className="expense-item-icon" style={{ background: `${expense.color}15`, color: expense.color }}>
                                            <Icon size={18} />
                                        </div>
                                        <div className="expense-item-info">
                                            <div className="expense-item-name">{expense.name}</div>
                                            <div className="expense-item-cat">
                                                {expense.category}
                                                {expense.recurring && <span className="expense-recurring-badge">Récurrent</span>}
                                            </div>
                                        </div>
                                        <div className="expense-item-right">
                                            <div className="expense-item-amount">
                                                <ArrowDownRight size={14} />
                                                -{new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(expense.amount)}
                                            </div>
                                            <div className="expense-item-date">{expense.date}</div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </main>

            <style jsx>{`
                .startup-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 32px;
                }

                .startup-page-title {
                    font-size: 32px;
                    font-weight: 700;
                    color: white;
                    margin: 0 0 4px 0;
                    letter-spacing: -0.02em;
                }

                .startup-page-subtitle {
                    font-size: 14px;
                    color: #6b7280;
                    margin: 0;
                }

                .expense-add-btn {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    padding: 10px 20px;
                    border-radius: 12px;
                    background: linear-gradient(135deg, #f97316, #ec4899);
                    color: white;
                    font-size: 14px;
                    font-weight: 600;
                    border: none;
                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .expense-add-btn:hover {
                    transform: translateY(-1px);
                    box-shadow: 0 8px 25px rgba(249, 115, 22, 0.3);
                }

                .expense-summary {
                    display: grid;
                    grid-template-columns: 1.5fr 1fr 1fr;
                    gap: 16px;
                    margin-bottom: 24px;
                }

                .expense-summary-card {
                    background: rgba(255, 255, 255, 0.02);
                    border: 1px solid rgba(255, 255, 255, 0.06);
                    border-radius: 16px;
                    padding: 24px;
                    display: flex;
                    align-items: center;
                    gap: 16px;
                }

                .expense-summary-card.main {
                    background: linear-gradient(135deg, rgba(239, 68, 68, 0.06), rgba(249, 115, 22, 0.04));
                    border-color: rgba(239, 68, 68, 0.12);
                }

                .expense-summary-icon {
                    color: #ef4444;
                }

                .expense-summary-label {
                    font-size: 12px;
                    color: #6b7280;
                    font-weight: 500;
                    margin-bottom: 4px;
                }

                .expense-summary-value {
                    font-size: 28px;
                    font-weight: 700;
                    color: white;
                    letter-spacing: -0.02em;
                }

                .expense-summary-value.small {
                    font-size: 22px;
                }

                .expense-summary-sub {
                    font-size: 14px;
                    color: #6b7280;
                    font-weight: 400;
                    margin-left: 2px;
                }

                .expense-grid {
                    display: grid;
                    grid-template-columns: 1fr 1.5fr;
                    gap: 20px;
                }

                .expense-card {
                    background: rgba(255, 255, 255, 0.02);
                    border: 1px solid rgba(255, 255, 255, 0.06);
                    border-radius: 16px;
                    padding: 24px;
                }

                .expense-card-title {
                    font-size: 16px;
                    font-weight: 600;
                    color: white;
                    margin: 0 0 20px 0;
                }

                .expense-categories {
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                }

                .expense-cat-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 6px;
                }

                .expense-cat-info {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .expense-cat-dot {
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                }

                .expense-cat-name {
                    font-size: 13px;
                    color: #d1d5db;
                    font-weight: 500;
                }

                .expense-cat-amounts {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .expense-cat-total {
                    font-size: 13px;
                    color: white;
                    font-weight: 600;
                }

                .expense-cat-percent {
                    font-size: 11px;
                    color: #6b7280;
                }

                .expense-cat-bar {
                    height: 4px;
                    background: rgba(255, 255, 255, 0.04);
                    border-radius: 2px;
                    overflow: hidden;
                }

                .expense-cat-fill {
                    height: 100%;
                    border-radius: 2px;
                    transition: width 0.6s ease;
                }

                .expense-list {
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                }

                .expense-item {
                    display: flex;
                    align-items: center;
                    gap: 14px;
                    padding: 12px;
                    border-radius: 10px;
                    transition: background 0.15s ease;
                }

                .expense-item:hover {
                    background: rgba(255, 255, 255, 0.02);
                }

                .expense-item-icon {
                    width: 38px;
                    height: 38px;
                    border-radius: 10px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                }

                .expense-item-info {
                    flex: 1;
                    min-width: 0;
                }

                .expense-item-name {
                    font-size: 14px;
                    font-weight: 500;
                    color: white;
                }

                .expense-item-cat {
                    font-size: 12px;
                    color: #6b7280;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-top: 2px;
                }

                .expense-recurring-badge {
                    font-size: 10px;
                    padding: 1px 6px;
                    border-radius: 4px;
                    background: rgba(249, 115, 22, 0.1);
                    color: #f97316;
                    font-weight: 500;
                }

                .expense-item-right {
                    text-align: right;
                    flex-shrink: 0;
                }

                .expense-item-amount {
                    display: flex;
                    align-items: center;
                    gap: 4px;
                    font-size: 14px;
                    font-weight: 600;
                    color: #ef4444;
                    justify-content: flex-end;
                }

                .expense-item-date {
                    font-size: 11px;
                    color: #4b5563;
                    margin-top: 2px;
                }

                @media (max-width: 1024px) {
                    .expense-summary { grid-template-columns: 1fr; }
                    .expense-grid { grid-template-columns: 1fr; }
                }

                @media (max-width: 768px) {
                    .startup-main {
                        margin-left: 0;
                        padding: 20px;
                    }
                }
            `}</style>
        </div>
    );
}
