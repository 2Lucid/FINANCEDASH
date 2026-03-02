export type IncomeSourceType = 'real_estate' | 'stock' | 'crypto' | 'other';

export interface IncomeEvent {
    id: string;
    user_id: string;
    asset_type: IncomeSourceType;
    asset_identifier?: string | null;
    amount: number;
    payment_date: string; // ISO Date string
    description?: string | null;
    created_at: string;
}

export interface IncomeSummary {
    totalMonthly: number;
    totalAnnualProjected: number;
    bySource: {
        real_estate: number;
        stock: number;
        crypto: number;
        other: number;
    };
}

export interface AssetIncomeConfig {
    id: string;
    name: string;
    type: IncomeSourceType;
    expected_monthly_income: number; // calculated from rent/yield
    payment_frequency: 'monthly' | 'quarterly' | 'annually' | 'irregular';
    next_payment_date?: string;
}
