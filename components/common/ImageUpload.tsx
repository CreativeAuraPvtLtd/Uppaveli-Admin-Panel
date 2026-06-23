'use client';

import { useState, useRef } from 'react';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from '../../lib/firebase';
import { Loader2, X, Upload, Image as ImageIcon } from 'lucide-react';

interface ImageUploadProps {
    images: string[];
    onImagesChange: (urls: string[]) => void;
    maxImages?: number;
    folder?: string;
}

export default function ImageUpload({
    images,
    onImagesChange,
    maxImages = 5,
    folder = 'uploads'
}: ImageUploadProps) {
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        if (images.length + files.length > maxImages) {
            alert(`You can only upload up to ${maxImages} images`);
            return;
        }

        setUploading(true);
        const newUrls: string[] = [];
        const filesArray = Array.from(files);

        try {
            for (const file of filesArray) {
                // Create a unique filename
                const timestamp = Date.now();
                const random = Math.random().toString(36).substring(7);
                const extension = file.name.split('.').pop();
                const filename = `${timestamp}_${random}.${extension}`;
                const storageRef = ref(storage, `${folder}/${filename}`);

                const uploadTask = uploadBytesResumable(storageRef, file);

                await new Promise<void>((resolve, reject) => {
                    uploadTask.on(
                        'state_changed',
                        (snapshot) => {
                            const p = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                            setProgress(Math.round(p));
                        },
                        (error) => {
                            console.error('Upload failed:', error);
                            reject(error);
                        },
                        async () => {
                            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                            newUrls.push(downloadURL);
                            resolve();
                        }
                    );
                });
            }

            onImagesChange([...images, ...newUrls]);
        } catch (error) {
            console.error('Error uploading images:', error);
            alert('Failed to upload images. Please try again.');
        } finally {
            setUploading(false);
            setProgress(0);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    const removeImage = async (indexToRemove: number) => {
        const urlToRemove = images[indexToRemove];
        const newImages = images.filter((_, index) => index !== indexToRemove);
        onImagesChange(newImages);

        try {
            // Attempt to delete from storage if it's a firebase storage URL
            if (urlToRemove.includes('firebasestorage.googleapis.com')) {
                const storageRef = ref(storage, urlToRemove);
                await deleteObject(storageRef);
            }
        } catch (error) {
            console.error('Error deleting image from storage:', error);
            // We still remove it from the UI/state even if storage deletion fails
        }
    };

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.map((url, index) => (
                    <div key={index} className="relative group aspect-square rounded-lg overflow-hidden border border-gray-200">
                        <img
                            src={url}
                            alt={`Uploaded ${index + 1}`}
                            className="w-full h-full object-cover"
                        />
                        <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <X size={16} />
                        </button>
                    </div>
                ))}
            </div>

            {images.length < maxImages && (
                <div className="mt-2">
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleUpload}
                        accept="image/*"
                        multiple
                        className="hidden"
                    />
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={uploading}
                        className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg hover:border-[#C9A633] transition-colors cursor-pointer bg-gray-50"
                    >
                        {uploading ? (
                            <div className="flex flex-col items-center text-gray-500">
                                <Loader2 className="animate-spin mb-2" size={24} />
                                <span className="text-sm">Uploading... {progress}%</span>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center text-gray-500">
                                <Upload className="mb-2" size={24} />
                                <span className="text-sm font-medium">Click to upload images</span>
                                <span className="text-xs text-gray-400 mt-1">
                                    {images.length}/{maxImages} images
                                </span>
                            </div>
                        )}
                    </button>
                </div>
            )}
        </div>
    );
}
