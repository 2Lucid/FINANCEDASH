-- Create financial_goals table
create table if not exists public.financial_goals (
    id uuid default gen_random_uuid() primary key,
    user_id uuid references auth.users(id) on delete cascade not null,
    title text not null,
    target_amount numeric not null,
    target_date date not null,
    current_amount numeric default 0,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS Policies
alter table public.financial_goals enable row level security;

create policy "Users can view their own goals"
on public.financial_goals for select
using (auth.uid() = user_id);

create policy "Users can insert their own goals"
on public.financial_goals for insert
with check (auth.uid() = user_id);

create policy "Users can update their own goals"
on public.financial_goals for update
using (auth.uid() = user_id);

create policy "Users can delete their own goals"
on public.financial_goals for delete
using (auth.uid() = user_id);
