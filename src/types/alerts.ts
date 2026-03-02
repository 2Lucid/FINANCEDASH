export type AlertType = 'price' | 'diversification' | 'opportunity' | 'weekly_report';
export type ConditionType = 'above' | 'below' | 'percent_change_24h';

export interface Alert {
    id: string;
    user_id: string;
    type: AlertType;
    target_asset_symbol?: string | null;
    condition_type?: ConditionType | null;
    threshold_value?: number | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
}

export type CreateAlertParams = Omit<Alert, 'id' | 'user_id' | 'created_at' | 'updated_at'>;
