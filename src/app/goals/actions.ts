'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function getGoals() {
    const supabase = await createClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
        redirect('/login');
    }

    const { data, error } = await supabase
        .from('financial_goals')
        .select('*')
        .eq('user_id', user.id)
        .order('target_date', { ascending: true });

    if (error) {
        console.error('Error fetching goals:', error);
        return [];
    }

    return data;
}

export async function addGoal(prevState: any, formData: FormData) {
    const supabase = await createClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
        return { message: 'Unauthorized' };
    }

    const title = formData.get('title') as string;
    const targetAmount = parseFloat(formData.get('targetAmount') as string);
    const targetDate = formData.get('targetDate') as string;
    const currentAmount = parseFloat(formData.get('currentAmount') as string) || 0;

    if (!title || isNaN(targetAmount) || !targetDate) {
        return { message: 'Incomplete data' };
    }

    const { error } = await supabase
        .from('financial_goals')
        .insert({
            user_id: user.id,
            title,
            target_amount: targetAmount,
            target_date: targetDate,
            current_amount: currentAmount,
        });

    if (error) {
        console.error('Error adding goal:', error);
        return { message: 'Error adding goal' };
    }

    revalidatePath('/goals');
    return { message: 'Goal added successfully', success: true };
}

export async function deleteGoal(goalId: string) {
    const supabase = await createClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
        return { message: 'Unauthorized' };
    }

    const { error } = await supabase
        .from('financial_goals')
        .delete()
        .eq('id', goalId)
        .eq('user_id', user.id);

    if (error) {
        console.error('Error deleting goal:', error);
        return { message: 'Error deleting goal' };
    }

    revalidatePath('/goals');
    return { message: 'Goal deleted successfully', success: true };
}
