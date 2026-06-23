import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { doc, setDoc, updateDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Room } from '../../types';
import ImageUpload from '../common/ImageUpload';
import {
    Loader2,
    Save,
    Layout,
    DollarSign,
    Users,
    Bed,
    Maximize,
    CheckCircle,
    Globe,
    MapPin,
    FileText,
    ImageIcon
} from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

// Define validation schema
const roomSchema = z.object({
    name: z.string().min(3, 'Name must be at least 3 characters'),
    description: z.string().min(10, 'Description must be at least 10 characters'),
    price: z.coerce.number().min(0, 'Price must be positive'),
    rating: z.coerce.number().min(0).max(5).default(0),
    reviews: z.coerce.number().min(0).default(0),
    capacity: z.coerce.number().min(1),
    size: z.string(),
    bedType: z.string().min(1, 'Bed type is required'),
    amenities: z.string().transform(str => str.split(',').map(s => s.trim()).filter(Boolean)),
    features: z.string().transform(str => str.split(',').map(s => s.trim()).filter(Boolean)),
    location: z.string().optional(),
    sqft: z.coerce.number().optional(),
    guests: z.coerce.number().optional(),
    viewType: z.string().optional(),
    bookingUrl: z.string().url('Must be a valid URL').optional().or(z.literal('')),
    images: z.array(z.string()).min(1, 'At least one image is required'),
    available: z.boolean().default(true),
});

type RoomFormData = z.infer<typeof roomSchema>;

interface RoomFormProps {
    initialData?: Room;
    isEditing?: boolean;
}

export default function RoomForm({ initialData, isEditing = false }: RoomFormProps) {
    const router = useRouter();
    const [submitting, setSubmitting] = useState(false);

    // Convert arrays to comma-separated strings for the form input
    const defaultValues = initialData ? {
        ...initialData,
        amenities: (initialData.amenities || []).join(', '),
        features: (initialData.features || []).join(', '),
    } : {
        available: true,
        rating: 5.0,
        reviews: 0,
        images: [],
    };

    const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<any>({
        defaultValues,
    });

    const images = watch('images');

    const onSubmit = async (data: any) => {
        setSubmitting(true);
        try {
            // Process the comma-separated strings back to arrays
            const formattedData = {
                ...data,
                slug: data.name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, ''),
                amenities: data.amenities.split(',').map((s: string) => s.trim()).filter(Boolean),
                features: data.features.split(',').map((s: string) => s.trim()).filter(Boolean),
                updatedAt: serverTimestamp(),
            };

            if (!isEditing) {
                formattedData.createdAt = serverTimestamp();
                await addDoc(collection(db, 'rooms'), formattedData);
            } else if (initialData?.id) {
                await updateDoc(doc(db, 'rooms', initialData.id), formattedData);
            }

            router.push('/rooms');
            router.refresh();
        } catch (error) {
            console.error('Error saving room:', error);
            alert('Failed to save room details');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* --- Left Column: Main Content --- */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Basic Information Card */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-3">
                            <Layout className="w-5 h-5 text-[#C9A633]" />
                            <h3 className="text-lg font-bold text-gray-800">Basic Information</h3>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Room Name</label>
                                <input
                                    {...register('name', { required: 'Name is required' })}
                                    className="w-full rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#C9A633]/20 focus:border-[#C9A633] transition-all p-3 text-sm"
                                    placeholder="e.g. Ocean View Suite"
                                />
                                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message as string}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                                <textarea
                                    {...register('description', { required: 'Description is required' })}
                                    rows={5}
                                    className="w-full rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#C9A633]/20 focus:border-[#C9A633] transition-all p-3 text-sm"
                                    placeholder="Describe the room experience..."
                                />
                                {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message as string}</p>}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gray-400" /> Location</span>
                                    </label>
                                    <input
                                        {...register('location')}
                                        className="w-full rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#C9A633]/20 focus:border-[#C9A633] transition-all p-3 text-sm"
                                        placeholder="e.g. Main Wing, 2nd Floor"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        <span className="flex items-center gap-2"><Globe className="w-4 h-4 text-gray-400" /> Booking URL</span>
                                    </label>
                                    <input
                                        {...register('bookingUrl')}
                                        placeholder="https://..."
                                        className="w-full rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#C9A633]/20 focus:border-[#C9A633] transition-all p-3 text-sm"
                                    />
                                    {errors.bookingUrl && <p className="text-red-500 text-xs mt-1">{errors.bookingUrl.message as string}</p>}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Media Card */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-3">
                            <ImageIcon className="w-5 h-5 text-[#C9A633]" />
                            <h3 className="text-lg font-bold text-gray-800">Media Gallery</h3>
                        </div>
                        <ImageUpload
                            images={images}
                            onImagesChange={(urls) => setValue('images', urls, { shouldValidate: true })}
                            folder="rooms"
                        />
                        {errors.images && <p className="text-red-500 text-sm mt-2 bg-red-50 p-2 rounded text-center">{errors.images.message as string}</p>}
                    </div>

                    {/* Features Card */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-3">
                            <CheckCircle className="w-5 h-5 text-[#C9A633]" />
                            <h3 className="text-lg font-bold text-gray-800">Amenities & Features</h3>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Amenities</label>
                                <p className="text-xs text-gray-400 mb-2">Comma separated list (e.g. WiFi, AC, TV)</p>
                                <textarea
                                    {...register('amenities')}
                                    rows={3}
                                    placeholder="WiFi, AC, TV, Minibar..."
                                    className="w-full rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#C9A633]/20 focus:border-[#C9A633] transition-all p-3 text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Features</label>
                                <p className="text-xs text-gray-400 mb-2">Special highlights (e.g. Balcony, Ocean View)</p>
                                <textarea
                                    {...register('features')}
                                    rows={3}
                                    placeholder="Balcony, Bathtub, Workspace..."
                                    className="w-full rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#C9A633]/20 focus:border-[#C9A633] transition-all p-3 text-sm"
                                />
                            </div>
                        </div>
                    </div>

                </div>

                {/* --- Right Column: Sidebar & Actions --- */}
                <div className="lg:col-span-1 space-y-6">

                    {/* Publish Action Card */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-6">
                        <h3 className="text-lg font-bold text-gray-800 mb-4">Publish</h3>

                        <div className="flex items-center justify-between mb-6 bg-gray-50 p-3 rounded-lg">
                            <span className="text-sm font-medium text-gray-700">Status</span>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" {...register('available')} className="sr-only peer" />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#C9A633]"></div>
                                <span className="ml-3 text-sm font-medium text-gray-900">{watch('available') ? 'Active' : 'Draft'}</span>
                            </label>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => router.back()}
                                className="w-full py-2.5 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full inline-flex justify-center items-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-[#C9A633] hover:bg-[#B39429] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#C9A633] disabled:opacity-70 transition-colors"
                            >
                                {submitting ? <Loader2 className="animate-spin h-4 w-4" /> : <Save className="h-4 w-4 mr-2" />}
                                {submitting ? '' : 'Save'}
                            </button>
                        </div>
                    </div>

                    {/* Pricing Card */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-100">
                            <DollarSign className="w-4 h-4 text-[#C9A633]" />
                            <h3 className="text-md font-bold text-gray-800">Pricing</h3>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Nightly Rate (LKR)</label>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-serif">Rs</span>
                                <input
                                    type="number"
                                    {...register('price', { required: 'Price is required', min: 0 })}
                                    className="w-full pl-10 rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#C9A633]/20 focus:border-[#C9A633] transition-all p-3 text-sm font-semibold text-gray-900"
                                />
                            </div>
                            {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message as string}</p>}
                        </div>
                    </div>

                    {/* Specs Card */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-100">
                            <Bed className="w-4 h-4 text-[#C9A633]" />
                            <h3 className="text-md font-bold text-gray-800">Room Specifications</h3>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Guests</label>
                                    <input
                                        type="number"
                                        {...register('guests', { required: true, min: 1 })}
                                        className="w-full rounded-lg border-gray-200 bg-gray-50 p-2 text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Capacity</label>
                                    <input
                                        type="number"
                                        {...register('capacity', { required: true, min: 1 })}
                                        className="w-full rounded-lg border-gray-200 bg-gray-50 p-2 text-sm"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Size</label>
                                    <input
                                        {...register('size', { required: true })}
                                        className="w-full rounded-lg border-gray-200 bg-gray-50 p-2 text-sm"
                                        placeholder="45m²"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Sq Ft</label>
                                    <input
                                        type="number"
                                        {...register('sqft', { required: true })}
                                        className="w-full rounded-lg border-gray-200 bg-gray-50 p-2 text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Bed Type</label>
                                <select
                                    {...register('bedType', { required: true })}
                                    className="w-full rounded-lg border-gray-200 bg-gray-50 p-2.5 text-sm"
                                >
                                    <option value="">Select Bed...</option>
                                    <option value="King Bed">King Bed</option>
                                    <option value="Queen Bed">Queen Bed</option>
                                    <option value="Twin Beds">Twin Beds</option>
                                    <option value="Double Bed">Double Bed</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">View Type</label>
                                <select
                                    {...register('viewType')}
                                    className="w-full rounded-lg border-gray-200 bg-gray-50 p-2.5 text-sm"
                                >
                                    <option value="">Select View...</option>
                                    <option value="Ocean View">Ocean View</option>
                                    <option value="Garden View">Garden View</option>
                                    <option value="City View">City View</option>
                                    <option value="Pool View">Pool View</option>
                                </select>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </form>
    );
}
