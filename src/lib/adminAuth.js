import { supabase } from './supabase';

/**
 * Validates the password based on requirements:
 * - Minimum 8 characters
 * - Contains at least one uppercase letter
 * - Contains at least one sign (special character)
 */
export const validatePassword = (password) => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasSign = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if (password.length < minLength) return 'Password must be at least 8 characters long.';
    if (!hasUpperCase) return 'Password must contain at least one uppercase letter.';
    if (!hasSign) return 'Password must contain at least one special character (!@#$%^&* etc.).';

    return null;
};

/**
 * Hashes a string using SHA-256
 */
async function hashPassword(password) {
    const msgUint8 = new TextEncoder().encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
}

/**
 * Checks if the admin password is set in Supabase (profiles table)
 */
export const isAdminPasswordSet = async () => {
    const { data, error } = await supabase
        .from('profiles')
        .select('password')
        .eq('username', 'admin')
        .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 is "no rows returned"
        console.error('Error fetching admin profile:', error);
        return false;
    }

    return !!data;
};

/**
 * Sets the admin password (only for first-time setup or reset)
 */
export const setAdminPassword = async (password) => {
    const validationError = validatePassword(password);
    if (validationError) throw new Error(validationError);

    const hashedPassword = await hashPassword(password);

    const { error } = await supabase
        .from('profiles')
        .upsert({ username: 'admin', password: hashedPassword }, { onConflict: 'username' });

    if (error) throw error;
};

/**
 * Verifies if the provided password matches the one in Supabase
 */
export const verifyAdminPassword = async (password) => {
    const { data, error } = await supabase
        .from('profiles')
        .select('password')
        .eq('username', 'admin')
        .single();

    if (error) return false;

    const hashedPassword = await hashPassword(password);
    return data.password === hashedPassword;
};

/**
 * Changes the admin password
 */
export const changeAdminPassword = async (oldPassword, newPassword) => {
    const isCorrect = await verifyAdminPassword(oldPassword);
    if (!isCorrect) throw new Error('Incorrect previous password.');

    const validationError = validatePassword(newPassword);
    if (validationError) throw new Error(validationError);

    await setAdminPassword(newPassword);
};
