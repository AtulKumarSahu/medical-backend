import cloudinary from 'cloudinary';

cloudinary.config({
    cloud_name: 'YOUR_CLOUD_NAME',
    api_key: 'YOUR_API_KEY',
    api_secret: 'YOUR_API_SECRET'
});

/**
 * Uploads a local file to Cloudinary.
 * @param {string} localFilePath - The path to the local file.
 * @param {object} options - Optional Cloudinary upload options.
 * @returns {Promise<object>} - The Cloudinary upload response.
 */
function uploadToCloudinary(localFilePath, options = {}) {
    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload(localFilePath, options, (error, result) => {
            if (error) return reject(error);
            resolve(result);
        });
    });
}

// Example usage:
// uploadToCloudinary('path/to/your/image.jpg')
//   .then(res => console.log('Upload Success:', res))
//   .catch(err => console.error('Upload Error:', err));

export { uploadToCloudinary };