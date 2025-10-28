
import React, { useRef } from 'react';
import { UploadIcon } from './IconComponents';

interface ImageUploaderProps {
    onImageUpload: (file: File) => void;
    imageUrl: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, imageUrl }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            onImageUpload(file);
        }
    };

    const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
        event.preventDefault();
        event.stopPropagation();
        const file = event.dataTransfer.files?.[0];
        if (file && file.type.startsWith('image/')) {
            onImageUpload(file);
        }
    };

    const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
        event.preventDefault();
        event.stopPropagation();
    };

    return (
        <div>
            <label
                htmlFor="image-upload"
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className="cursor-pointer block"
            >
                <div className="relative border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-indigo-500 transition-colors duration-300">
                    {imageUrl ? (
                        <img src={imageUrl} alt="Uploaded preview" className="mx-auto max-h-48 rounded-md" />
                    ) : (
                        <div className="flex flex-col items-center justify-center space-y-2 text-gray-500">
                             <UploadIcon className="h-10 w-10" />
                            <p className="text-sm font-semibold">
                                <span className="text-indigo-600">Click to upload</span> or drag and drop
                            </p>
                            <p className="text-xs">PNG, JPG, WEBP, etc.</p>
                        </div>
                    )}
                </div>
            </label>
            <input
                id="image-upload"
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
            />
        </div>
    );
};
