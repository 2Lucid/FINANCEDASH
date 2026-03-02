create table if not exists real_estate_assets (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id),
  name text not null,
  purchase_price numeric not null,
  purchase_date date not null,
  estimated_value numeric not null,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table real_estate_assets enable row level security;

-- Create policy to allow users to see only their own assets
create policy "Users can view their own real estate assets"
  on real_estate_assets for select
  using ( auth.uid() = user_id );

create policy "Users can insert their own real estate assets"
  on real_estate_assets for insert
  with check ( auth.uid() = user_id );

create policy "Users can update their own real estate assets"
  on real_estate_assets for update
  using ( auth.uid() = user_id );

create policy "Users can delete their own real estate assets"
  on real_estate_assets for delete
  using ( auth.uid() = user_id );
