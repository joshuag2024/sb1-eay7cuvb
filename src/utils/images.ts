import { validateFileType, validateFileSize } from './validation';

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_DIMENSION = 1200;
const JPEG_QUALITY = 0.85;

export async function processImage(file: File): Promise<string> {
  try {
    // Validate file
    if (!validateFileType(file, ['image/jpeg', 'image/png', 'image/webp'])) {
      throw new Error('Invalid file type. Please upload a JPEG, PNG, or WebP image.');
    }

    if (!validateFileSize(file, MAX_IMAGE_SIZE)) {
      throw new Error('File size exceeds 5MB limit.');
    }

    // Try direct file reading first as fallback
    try {
      const dataUrl = await readFileAsDataURL(file);
      return dataUrl;
    } catch (readError) {
      console.log('Direct file reading failed, trying image processing...');
    }

    // If direct reading fails, try processing
    const img = await createImage(file);
    
    // Calculate dimensions
    let { width, height } = calculateDimensions(img.width, img.height, MAX_DIMENSION);

    // Create canvas and resize
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      throw new Error('Browser does not support image processing');
    }

    canvas.width = width;
    canvas.height = height;

    // Draw and compress
    ctx.drawImage(img, 0, 0, width, height);
    
    // Convert to data URL directly to avoid blob issues
    const dataUrl = canvas.toDataURL('image/jpeg', JPEG_QUALITY);
    if (!dataUrl) {
      throw new Error('Failed to generate image data');
    }

    return dataUrl;

  } catch (error) {
    console.error('Image processing error:', error);
    throw error instanceof Error ? error : new Error('Failed to process image');
  }
}

// Helper functions
function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

function createImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load image'));
    };
    
    img.src = url;
  });
}

function calculateDimensions(width: number, height: number, maxSize: number) {
  if (width <= maxSize && height <= maxSize) {
    return { width, height };
  }

  if (width > height) {
    return {
      width: maxSize,
      height: Math.round((height * maxSize) / width)
    };
  }

  return {
    width: Math.round((width * maxSize) / height),
    height: maxSize
  };
}