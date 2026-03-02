alter table real_estate_assets
add column if not exists city text,
add column if not exists country text,
add column if not exists lat float,
add column if not exists lng float;
