/**
 * Troy Vapes Store - Reviews Service
 */

import { supabase } from './supabase.js';

export const getReviews = async (productId) => {
    const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('product_id', productId)
        .order('created_at', { ascending: false });

    if (error) {
        console.error("Error fetching reviews:", error);
        return [];
    }
    return data;
};

export const createReview = async (productId, rating, comment) => {
    const { data, error } = await supabase
        .from('reviews')
        .insert([{
            product_id: productId,
            rating,
            comment,
            date: new Date().toLocaleDateString('pt-BR')
        }])
        .select();

    if (error) throw error;
    return data[0];
};
