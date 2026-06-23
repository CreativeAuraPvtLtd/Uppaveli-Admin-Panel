'use client';

import { useState } from 'react';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { storage } from '../lib/firebase';

interface ImageUploaderProps {
    onImageUploaded: (url: string) => void;
    initialImage?: string;
    folder?: string;
}

export default function ImageUploader({ onImageUploaded, initialImage = '', folder = 'uploads' }: ImageUploaderProps) {
    const [image, setImage] = useState<string>(initialImage);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        console.log('Starting upload for file:', file.name, 'Size:', file.size);
        console.log('Storage bucket:', storage.app.options.storageBucket);

        // Create a storage reference
        const storageRef = ref(storage, `${folder}/${Date.now()}_${file.name}`);
        const uploadTask = uploadBytesResumable(storageRef, file);

        setUploading(true);
        setProgress(0);

        uploadTask.on(
            'state_changed',
            (snapshot) => {
                const prog = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                console.log('Upload progress:', prog.toFixed(1) + '%');
                setProgress(prog);
            },
            (error) => {
                console.error('Upload failed:', error.code, error.message);
                setUploading(false);
                setProgress(0);

                // Show specific error messages
                if (error.code === 'storage/unauthorized') {
                    alert('Upload failed: Firebase Storage rules do not allow uploads. Please update Storage rules in Firebase Console to allow write access.');
                } else if (error.code === 'storage/canceled') {
                    alert('Upload was canceled.');
                } else if (error.code === 'storage/unknown') {
                    alert('Unknown error occurred. Check browser console for details. Error: ' + error.message);
                } else {
                    alert('Image upload failed: ' + error.message);
                }
            },
            async () => {
                const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                console.log('Upload complete. URL:', downloadURL);
                setImage(downloadURL);
                onImageUploaded(downloadURL);
                setUploading(false);
            }
        );
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center space-x-4">
                <div className="w-32 h-32 bg-gray-100 border border-gray-300 rounded-lg overflow-hidden flex items-center justify-center relative">
                    {image ? (
                        <img src={image} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                        <span className="text-gray-400 text-xs text-center px-2">No image selected</span>
                    )}
                    {uploading && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <div className="text-white text-xs font-bold">{Math.round(progress)}%</div>
                        </div>
                    )}
                </div>

                <div>
                    <label className="block">
                        <span className="sr-only">Choose profile photo</span>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            disabled={uploading}
                            className="block w-full text-sm text-gray-500
                            file:mr-4 file:py-2 file:px-4
                            file:rounded-full file:border-0
                            file:text-sm file:font-semibold
                            file:bg-[#C9A633] file:text-white
                            hover:file:bg-[#b08e2b]
                            cursor-pointer disabled:opacity-50"
                        />
                    </label>
                    <p className="mt-1 text-xs text-gray-500">PNG, JPG, GIF up to 5MB</p>
                </div>
            </div>
        </div>
    );
}
