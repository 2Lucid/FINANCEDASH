export interface LinxeaRow {
    // Old test format
    'Libellé du support'?: string;
    'Code ISIN'?: string;
    'Quantité'?: string;
    'Prix de revient'?: string;
    'Valeur atteinte'?: string;

    // Real Linxea export format
    'ISIN'?: string;
    'Nom du support'?: string;
    'Nbre de parts'?: string | number;
    'Prix de Revient Moyen'?: string | number;
    'Catégorie'?: string;
    'Dernière cotation'?: string | number;
    'Somme en Compte'?: string | number;
    'Plus ou Moins Value'?: string | number;

    // Allow any other fields
    [key: string]: any;
}

export interface Asset {
    id: string;
    user_id: string | null;
    isin: string;
    name: string;
    quantity: number;
    average_price: number;
    current_value?: number;
    last_price?: number;
    last_price_update?: string;
    price_source?: 'yahoo' | 'manual' | 'estimated' | 'cached';
    category: string | null;
    created_at: string;
    updated_at: string;
}

export interface RealEstateAsset {
    id: string;
    user_id: string | null;
    name: string;
    purchase_price: number;
    purchase_date: string;
    estimated_value: number;
    description?: string;
    created_at: string;
    updated_at: string;
}
