// Placeholder abstraction to allow swapping storage providers later.
// For now we simply accept a provided imageUrl from client (already uploaded to Cloudinary/S3)
// Future: implement direct upload presigned URL generation.

export async function storeImagePlaceholder(file) {
  // file would be a multer file object
  // Return dummy object for now.
  return { url: '/uploads/' + file.originalname, width: null, height: null, sizeKB: (file.size/1024).toFixed(1) };
}
