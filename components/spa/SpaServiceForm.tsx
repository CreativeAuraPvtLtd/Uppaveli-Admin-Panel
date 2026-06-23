import { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { collection, addDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import ImageUploader from '../ImageUploader';
import { Loader2, Save, Sparkles, ImageIcon, Plus, Trash2, DollarSign } from 'lucide-react';

interface SpaService {
    id?: string;
    name: string;
    subtitle?: string;
    category: string;
    categoryColor: string;
    duration: string;
    price: number;
    priceUnit: string;
    rating: number;
    reviews: number;
    imageUrl: string;
    description: string;
    isActive?: boolean;
    pricing?: { duration: string; price: number; currency: string }[];
}

interface SpaServiceFormProps {
    initialData?: SpaService;
    isEditing?: boolean;
}

export default function SpaServiceForm({ initialData, isEditing = false }: SpaServiceFormProps) {
    const router = useRouter();
    const [submitting, setSubmitting] = useState(false);

    const defaultValues = initialData || {
        isActive: true,
        rating: 5.0,
        reviews: 0,
        priceUnit: 'per session',
        categoryColor: '#9333EA',
        imageUrl: '',
        pricing: [{ duration: '60 min', price: 0, currency: 'USD' }],
    };

    const { register, handleSubmit, setValue, watch, control, formState: { errors } } = useForm<any>({
        defaultValues,
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'pricing',
    });

    const imageUrl = watch('imageUrl');

    const onSubmit = async (data: any) => {
        setSubmitting(true);
        try {
            // Derive legacy/summary fields from the first pricing package
            const firstPackage = data.pricing && data.pricing.length > 0 ? data.pricing[0] : null;

            const formattedData = {
                ...data,
                // Auto-populate legacy fields
                price: firstPackage ? Number(firstPackage.price) : 0,
                priceUnit: firstPackage ? firstPackage.currency : 'USD',
                duration: firstPackage ? firstPackage.duration : '',
                // Ensure rating/reviews have defaults if not editable (or keep existing if editing and not in form)
                rating: data.rating !== undefined ? data.rating : (initialData?.rating || 5.0),
                reviews: data.reviews !== undefined ? data.reviews : (initialData?.reviews || 0),
                updatedAt: serverTimestamp(),
            };

            if (!isEditing) {
                formattedData.createdAt = serverTimestamp();
                await addDoc(collection(db, 'spa_services'), formattedData);
            } else if (initialData?.id) {
                await updateDoc(doc(db, 'spa_services', initialData.id), formattedData);
            }

            router.push('/spa');
            router.refresh();
        } catch (error) {
            console.error('Error saving spa service:', error);
            alert('Failed to save spa service');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column: Main Content */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Basic Information */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-3">
                            <Sparkles className="w-5 h-5 text-[#9333EA]" />
                            <h3 className="text-lg font-bold text-gray-800">Service Information</h3>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Service Name</label>
                                <input
                                    {...register('name', { required: 'Name is required' })}
                                    className="w-full rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#9333EA]/20 focus:border-[#9333EA] transition-all p-3 text-sm"
                                    placeholder="e.g. Balinese Massage"
                                />
                                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message as string}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Subtitle</label>
                                <input
                                    {...register('subtitle')}
                                    className="w-full rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#9333EA]/20 focus:border-[#9333EA] transition-all p-3 text-sm"
                                    placeholder="e.g. Traditional Indonesian technique"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                                <textarea
                                    {...register('description', { required: 'Description is required' })}
                                    rows={5}
                                    className="w-full rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#9333EA]/20 focus:border-[#9333EA] transition-all p-3 text-sm"
                                    placeholder="Describe the treatment experience..."
                                />
                                {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message as string}</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                                <select
                                    {...register('category', { required: true })}
                                    className="w-full rounded-lg border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#9333EA]/20 focus:border-[#9333EA] transition-all p-3 text-sm"
                                >
                                    <option value="">Select Category...</option>
                                    {[
                                        "Full Body Massage",
                                        "Head, Neck and Shoulder",
                                        "Body Wrap",
                                        "Thendral Touch Polish",
                                        "Skin By Thendral",
                                        "Footprints of Calm",
                                        // Include existing category if not in list
                                        ...(initialData?.category && ![
                                            "Full Body Massage",
                                            "Head, Neck and Shoulder",
                                            "Body Wrap",
                                            "Thendral Touch Polish",
                                            "Skin By Thendral",
                                            "Footprints of Calm"
                                        ].includes(initialData.category) ? [initialData.category] : [])
                                    ].map((cat) => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Media */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-3">
                            <ImageIcon className="w-5 h-5 text-[#9333EA]" />
                            <h3 className="text-lg font-bold text-gray-800">Service Image</h3>
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-4">Upload Image</label>
                            <ImageUploader
                                initialImage={imageUrl}
                                onImageUploaded={(url) => setValue('imageUrl', url)}
                                folder="spa"
                            />
                            <input type="hidden" {...register('imageUrl', { required: 'Image is required' })} />
                            {errors.imageUrl && <p className="text-red-500 text-xs mt-2">{errors.imageUrl.message as string}</p>}
                        </div>
                    </div>

                    {/* Pricing Packages */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <div className="flex items-center justify-between mb-6 border-b border-gray-100 pb-3">
                            <div className="flex items-center gap-2">
                                <DollarSign className="w-5 h-5 text-[#9333EA]" />
                                <h3 className="text-lg font-bold text-gray-800">Pricing Packages</h3>
                            </div>
                            <button
                                type="button"
                                onClick={() => append({ duration: '60 min', price: 0, currency: 'USD' })}
                                className="flex items-center gap-1 text-sm font-medium text-[#9333EA] hover:text-[#7E22CE] transition-colors"
                            >
                                <Plus className="w-4 h-4" /> Add Package
                            </button>
                        </div>
                        <div className="space-y-4">
                            {fields.map((field, index) => (
                                <div key={field.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                                    <div className="flex-1">
                                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Duration</label>
                                        <input
                                            {...register(`pricing.${index}.duration`)}
                                            placeholder="60 min"
                                            className="w-full rounded-lg border-gray-200 bg-white p-2 text-sm"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Price</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            {...register(`pricing.${index}.price`, { valueAsNumber: true })}
                                            className="w-full rounded-lg border-gray-200 bg-white p-2 text-sm"
                                        />
                                    </div>
                                    <div className="w-24">
                                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Currency</label>
                                        <select
                                            {...register(`pricing.${index}.currency`)}
                                            className="w-full rounded-lg border-gray-200 bg-white p-2 text-sm"
                                        >
                                            <option value="USD">USD</option>
                                            <option value="LKR">LKR</option>
                                        </select>
                                    </div>
                                    {fields.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => remove(index)}
                                            className="mt-5 p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>



                </div>

                {/* Right Column: Sidebar */}
                <div className="lg:col-span-1 space-y-6">

                    {/* Publish */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-6">
                        <h3 className="text-lg font-bold text-gray-800 mb-4">Publish</h3>

                        <div className="flex items-center justify-between mb-6 bg-gray-50 p-3 rounded-lg">
                            <span className="text-sm font-medium text-gray-700">Status</span>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input type="checkbox" {...register('isActive')} className="sr-only peer" />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#9333EA]"></div>
                                <span className="ml-3 text-sm font-medium text-gray-900">{watch('isActive') ? 'Active' : 'Inactive'}</span>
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
                                className="w-full inline-flex justify-center items-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-[#9333EA] hover:bg-[#7E22CE] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#9333EA] disabled:opacity-70 transition-colors"
                            >
                                {submitting ? <Loader2 className="animate-spin h-4 w-4" /> : <Save className="h-4 w-4 mr-2" />}
                                {submitting ? '' : 'Save'}
                            </button>
                        </div>
                    </div>



                </div>
            </div>
        </form>
    );
}
