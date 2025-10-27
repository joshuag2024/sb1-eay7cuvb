import React from 'react';
import { Image as ImageIcon, X } from 'lucide-react';
import { useDropzone } from 'react-dropzone';

interface ImageUploadProps {
  images: File[];
  onChange: (images: File[]) => void;
  maxImages?: number;
}

export function ImageUpload({ images, onChange, maxImages = 5 }: ImageUploadProps) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png']
    },
    maxFiles: maxImages,
    onDrop: acceptedFiles => {
      const newImages = [...images, ...acceptedFiles].slice(0, maxImages);
      onChange(newImages);
    }
  });

  const removeImage = (index: number) => {
    onChange(images.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
          isDragActive ? 'border-accent-500 bg-accent-50' : 'border-neutral-200 hover:border-accent-500'
        }`}
      >
        <input {...getInputProps()} />
        <ImageIcon className="w-8 h-8 mx-auto mb-2 text-accent-500" />
        <p className="text-primary-600">
          {isDragActive ? (
            'Drop images here...'
          ) : (
            <>
              Drag & drop property images here, or <span className="text-accent-500">click to select</span>
            </>
          )}
        </p>
        <p className="text-sm text-primary-400 mt-1">
          Maximum {maxImages} images, JPEG/PNG only
        </p>
      </div>

      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {images.map((file, index) => (
            <div key={index} className="relative group">
              <img
                src={URL.createObjectURL(file)}
                alt={`Property image ${index + 1}`}
                className="w-full h-24 object-cover rounded-lg border border-neutral-200"
              />
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}