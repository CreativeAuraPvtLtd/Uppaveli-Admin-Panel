'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { collection, addDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Loader2, Save, Compass, DollarSign, ChevronDown, ChevronUp } from 'lucide-react';
import { Activity } from '../../types';
import ImageUploader from '../ImageUploader';

interface ExperienceFormProps {
    initialData?: Activity;
    isEditing?: boolean;
}

// Auto-assign category colors
const categoryColors: Record<string, string> = {
    'Water Sports': '#0EA5E9',
    'Island Tours': '#10B981',
    'Cultural': '#8B5CF6',
    'Adventure': '#F59E0B',
    'Relaxation': '#EC4899',
};

export default function ExperienceForm({ initialData, isEditing = false }: ExperienceFormProps) {
    const router = useRouter();
    const [submitting, setSubmitting] = useState(false);
    const [showAdvanced, setShowAdvanced] = useState(false);

    const defaultValues = initialData || {
        isActive: true,
        rating: 5.0,
        reviews: 0,
        priceUnit: 'per person',
        difficulty: 'Moderate',
        imageUrl: '',
        categoryColor: '#C9A633',
        minGuests: 1,
        maxGuests: 10,
        location: 'Uppuveli Beach',
        category: 'Adventure',
    };

    const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<any>({
        defaultValues,
    });

    const imageUrl = watch('imageUrl');
    const category = watch('category');

    const onSubmit = async (data: any) => {
        setSubmitting(true);
        try {
            const formattedData = {
                ...data,
                minGuests: Number(data.minGuests) || 1,
                maxGuests: Number(data.maxGuests) || 10,
                price: Number(data.price),
                difficulty: data.difficulty || 'Moderate',
                categoryColor: categoryColors[data.category] || '#C9A633',
                availableTimes: data.availableTimes ? (Array.isArray(data.availableTimes) ? data.availableTimes : data.availableTimes.split(',').map((s: string) => s.trim()).filter(Boolean)) : [],
                updatedAt: serverTimestamp(),
                rating: initialData?.rating ?? 5.0,
                reviews: initialData?.reviews ?? 0,
            };

            if (typeof data.included === 'string') {
                formattedData.included = data.included.split(',').map((s: string) => s.trim()).filter(Boolean);
            }
            if (typeof data.toBring === 'string') {
                formattedData.toBring = data.toBring.split(',').map((s: string) => s.trim()).filter(Boolean);
            }
            if (typeof data.availableTimes === 'string') {
                formattedData.availableTimes = data.availableTimes.split(',').map((s: string) => s.trim()).filter(Boolean);
            }

            if (!isEditing) {
                formattedData.createdAt = serverTimestamp();
                await addDoc(collection(db, 'activities'), formattedData);
            } else if (initialData?.id) {
                await updateDoc(doc(db, 'activities', initialData.id), formattedData);
            }

            router.push('/experiences');
            router.refresh();
        } catch (error) {
            console.error('Error saving experience:', error);
            alert('Failed to save experience');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-3xl">

            {/* Main Card */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-3">
                    <Compass className="w-5 h-5 text-[#C9A633]" />
                    <h3 className="text-lg font-bold text-gray-800">Experience Details</h3>
                </div>

                <div className="space-y-5">
                    {/* Name */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Name *</label>
                        <input
                            {...register('name', { required: 'Name is required' })}
                            className="w-full rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#C9A633]/20 focus:border-[#C9A633] transition-all p-3 text-sm"
                            placeholder="e.g. Snorkeling Adventure"
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message as string}</p>}
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Description *</label>
                        <textarea
                            {...register('description', { required: 'Description is required' })}
                            rows={4}
                            className="w-full rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#C9A633]/20 focus:border-[#C9A633] transition-all p-3 text-sm"
                            placeholder="Describe the experience..."
                        />
                        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message as string}</p>}
                    </div>

                    {/* Image */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Image *</label>
                        <ImageUploader
                            initialImage={imageUrl}
                            onImageUploaded={(url) => setValue('imageUrl', url)}
                            folder="experiences"
                        />
                        <input type="hidden" {...register('imageUrl', { required: 'Image is required' })} />
                        {errors.imageUrl && <p className="text-red-500 text-xs mt-1">{errors.imageUrl.message as string}</p>}
                    </div>

                    {/* Price Row */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Price ($) *</label>
                            <input
                                type="number"
                                step="0.01"
                                {...register('price', { required: 'Price is required', min: 0 })}
                                className="w-full rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#C9A633]/20 focus:border-[#C9A633] transition-all p-3 text-sm font-semibold"
                            />
                            {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price.message as string}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Price Unit</label>
                            <select
                                {...register('priceUnit')}
                                className="w-full rounded-lg border-gray-200 bg-gray-50 p-3 text-sm"
                            >
                                <option value="per person">per person</option>
                                <option value="per group">per group</option>
                                <option value="per hour">per hour</option>
                            </select>
                        </div>
                    </div>

                    {/* Duration & Category Row */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Duration *</label>
                            <input
                                {...register('duration', { required: 'Duration is required' })}
                                placeholder="e.g. 3 hours"
                                className="w-full rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#C9A633]/20 focus:border-[#C9A633] transition-all p-3 text-sm"
                            />
                            {errors.duration && <p className="text-red-500 text-xs mt-1">{errors.duration.message as string}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                            <select
                                {...register('category')}
                                className="w-full rounded-lg border-gray-200 bg-gray-50 p-3 text-sm"
                            >
                                <option value="Adventure">Adventure</option>
                                <option value="Water Sports">Water Sports</option>
                                <option value="Island Tours">Island Tours</option>
                                <option value="Cultural">Cultural</option>
                                <option value="Relaxation">Relaxation</option>
                            </select>
                        </div>
                    </div>

                    {/* Location */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                        <input
                            {...register('location')}
                            className="w-full rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#C9A633]/20 focus:border-[#C9A633] transition-all p-3 text-sm"
                            placeholder="e.g. Pigeon Island"
                        />
                    </div>

                    {/* Status Toggle */}
                    <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                        <span className="text-sm font-medium text-gray-700">Active</span>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" {...register('isActive')} className="sr-only peer" />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#C9A633]"></div>
                        </label>
                    </div>
                </div>
            </div>

            {/* Advanced Options Accordion */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <button
                    type="button"
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                >
                    <span className="text-sm font-semibold text-gray-700">Advanced Options</span>
                    {showAdvanced ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                </button>

                {showAdvanced && (
                    <div className="p-4 pt-0 space-y-4 border-t border-gray-100">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Available Times</label>
                            <input
                                {...register('availableTimes')}
                                placeholder="08:00 AM, 02:00 PM (comma-separated)"
                                className="w-full rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#C9A633]/20 focus:border-[#C9A633] transition-all p-3 text-sm"
                                defaultValue={initialData?.availableTimes?.join(', ')}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">What's Included</label>
                            <input
                                {...register('included')}
                                placeholder="Equipment, Lunch, Guide (comma-separated)"
                                className="w-full rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#C9A633]/20 focus:border-[#C9A633] transition-all p-3 text-sm"
                                defaultValue={initialData?.included?.join(', ')}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">What to Bring</label>
                            <input
                                {...register('toBring')}
                                placeholder="Sunscreen, Swimwear, Towel (comma-separated)"
                                className="w-full rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#C9A633]/20 focus:border-[#C9A633] transition-all p-3 text-sm"
                                defaultValue={initialData?.toBring?.join(', ')}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Hidden fields with defaults */}
            <input type="hidden" {...register('minGuests')} value={initialData?.minGuests || 1} />
            <input type="hidden" {...register('maxGuests')} value={initialData?.maxGuests || 10} />
            <input type="hidden" {...register('difficulty')} value={initialData?.difficulty || 'Moderate'} />
            <input type="hidden" {...register('categoryColor')} value={categoryColors[category] || '#C9A633'} />

            {/* Action Buttons */}
            <div className="flex gap-3">
                <button
                    type="button"
                    onClick={() => router.back()}
                    className="flex-1 py-3 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 inline-flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-[#C9A633] hover:bg-[#B3932B] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#C9A633] disabled:opacity-70 transition-colors"
                >
                    {submitting ? <Loader2 className="animate-spin h-4 w-4" /> : <Save className="h-4 w-4 mr-2" />}
                    {submitting ? 'Saving...' : (isEditing ? 'Update Experience' : 'Create Experience')}
                </button>
            </div>
        </form>
    );
}
