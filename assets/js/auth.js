/**
 * Troy Vapes Store - Authentication Module
 * Handles Supabase Auth integration
 */

import { supabase } from './supabase.js';

/**
 * Login with email and password
 * @param {string} email 
 * @param {string} password 
 */
export const login = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });
    
    if (error) throw error;
    return data;
};

/**
 * Logout current user
 */
export const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    window.location.reload();
};

/**
 * Get current session
 */
export const getSession = async () => {
    const { data: { session }, error } = await supabase.auth.getSession();
    if (error) return null;
    return session;
};

/**
 * Check if user is authenticated
 */
export const checkSession = async () => {
    const session = await getSession();
    return !!session;
};

/**
 * Protect a page - redirect to login if not authenticated
 * This is a helper for admin.js
 */
export const protectPage = async (onAuthSuccess) => {
    const session = await getSession();
    
    const loginSection = document.getElementById('login-section');
    const adminDashboard = document.getElementById('admin-dashboard');
    
    if (!session) {
        if (loginSection) loginSection.classList.remove('hidden');
        if (adminDashboard) adminDashboard.classList.add('hidden');
    } else {
        if (loginSection) loginSection.classList.add('hidden');
        if (adminDashboard) adminDashboard.classList.remove('hidden');
        if (onAuthSuccess) onAuthSuccess(session);
    }
};
