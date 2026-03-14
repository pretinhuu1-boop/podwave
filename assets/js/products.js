import { supabase, isSupabaseConfigured } from './supabase.js'

export const getProducts = async () => {
    if (!isSupabaseConfigured) return []

    const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) throw error
    return data
}

export const getProduct = async (id) => {
    const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()

    if (error) throw error
    return data
}

export const createProduct = async (productData) => {
    const { data, error } = await supabase
        .from('products')
        .insert([productData])
        .select()

    if (error) throw error
    return data[0]
}

export const updateProduct = async (id, productData) => {
    const { data, error } = await supabase
        .from('products')
        .update(productData)
        .eq('id', id)
        .select()

    if (error) throw error
    return data[0]
}

export const deleteProduct = async (id) => {
    const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id)

    if (error) throw error
    return true
}

export const filterProducts = (products, searchTerm) => {
    if (!searchTerm) return products;
    const term = searchTerm.toLowerCase();
    return products.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.brand.toLowerCase().includes(term) ||
        (p.flavor && p.flavor.toLowerCase().includes(term))
    );
};

// ----- NEW MASS/STOCK/SALES ENDPOINTS -----

export const bulkDeleteProducts = async (ids) => {
    const { error } = await supabase
        .from('products')
        .delete()
        .in('id', ids);
    if (error) throw error;
    return true;
};

export const updateStock = async (id, newStock) => {
    const { data, error } = await supabase
        .from('products')
        .update({ stock: newStock })
        .eq('id', id)
        .select();
    if (error) throw error;
    return data[0];
};

export const createSale = async (saleData) => {
    // saleData: { product_id, quantity, total_price, customer_info }
    const { data, error } = await supabase
        .from('sales')
        .insert([saleData])
        .select();
    if (error) throw error;
    return data[0];
};

export const getSales = async () => {
    const { data, error } = await supabase
        .from('sales')
        .select(`
            *,
            products ( name, price )
        `)
        .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
};

export const uploadImage = async (file) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
    const filePath = `products/${fileName}`;

    const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, file);

    if (uploadError) {
        throw uploadError;
    }

    const { data } = supabase.storage.from('images').getPublicUrl(filePath);
    return data.publicUrl;
};
