import { supabase } from './supabase';

/**
 * Fetches all items from the flowers table
 */
export const getProducts = async () => {
    const { data, error } = await supabase
        .from('flowers')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
};

/**
 * Creates a new flower product
 */
export const createProduct = async (productData) => {
    // If this new product is trending, unmark others first
    if (productData.is_trending) {
        await supabase.from('flowers').update({ is_trending: false }).is('is_trending', true);
    }

    const { data, error } = await supabase
        .from('flowers')
        .insert([productData])
        .select()
        .single();

    if (error) throw error;
    return data;
};

/**
 * Updates an existing flower product
 */
export const updateProduct = async (id, productData) => {
    // If this product is being set to trending, unmark others first
    if (productData.is_trending) {
        await supabase.from('flowers').update({ is_trending: false }).is('is_trending', true).neq('id', id);
    }

    const { data, error } = await supabase
        .from('flowers')
        .update(productData)
        .eq('id', id)
        .select()
        .single();

    if (error) throw error;
    return data;
};

/**
 * Deletes a flower product
 */
export const deleteProduct = async (id) => {
    const { error } = await supabase
        .from('flowers')
        .delete()
        .eq('id', id);

    if (error) throw error;
};
