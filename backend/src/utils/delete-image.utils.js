import { v2 as cloudinary } from 'cloudinary';

/**
 * Background me purani image delete karta hai bina response ko block kiye.
 */
export const deleteOldAvatar = (oldAvatarUrl) => {
    if (!oldAvatarUrl) return; 

    try {
        const urlParts = oldAvatarUrl.split('/upload/');
        if (urlParts.length > 1) {
            const pathWithoutVersion = urlParts[1].replace(/^v\d+\//, '');
            const publicId = pathWithoutVersion.substring(0, pathWithoutVersion.lastIndexOf('.'));

            // Background deletion (Fire and Forget)
            cloudinary.uploader.destroy(publicId)
                .then(() => console.log(`[Cloudinary] Old avatar deleted: ${publicId}`))
                .catch(err => console.error("[Cloudinary] Failed to delete avatar:", err));
        }
    } catch (error) {
        console.error("[Cloudinary] URL parsing error:", error);
    }
};