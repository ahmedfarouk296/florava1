import { supabase } from "../lib/supabase"

export async function uploadImage(file) {
    const fileName = Date.now() + "-" + file.name

    // Using bucket: 'products' and folder: 'images' as per user clarification
    const { error } = await supabase.storage
        .from("products")
        .upload(`images/${fileName}`, file)

    if (error) {
        console.error('Supabase Storage Error:', error)
        throw new Error(error.message || 'Error uploading file to Supabase Storage');
    }

    const { data } = supabase.storage
        .from("products")
        .getPublicUrl(`images/${fileName}`)

    return data.publicUrl
}

/**
 * Deletes an image from Supabase Storage given its public URL
 */
export async function deleteImageFromStorage(url) {
    if (!url) return;

    try {
        // Extract the path after /public/products/
        // URL format: https://[project-id].supabase.co/storage/v1/object/public/products/images/1710385200000-image.png
        const pathPart = "public/products/";
        const index = url.indexOf(pathPart);

        if (index === -1) {
            console.warn("Could not determine storage path from URL:", url);
            return;
        }

        const filePath = url.substring(index + pathPart.length);

        const { error } = await supabase.storage
            .from("products")
            .remove([filePath]);

        if (error) {
            console.error("Error deleting image from storage:", error);
        }
    } catch (err) {
        console.error("FAILED to delete image from storage:", err);
    }
}