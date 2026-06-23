'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../../../lib/firebase';
import SpaServiceForm from '../../../../components/spa/SpaServiceForm';
import { Loader2 } from 'lucide-react';

interface SpaService {
    id: string;
    name: string;
    category: string;
    categoryColor: string;
    duration: string;
    price: number;
    priceUnit: string;
    rating: number;
    reviews: number;
    imageUrl: string;
    description: string;
    benefits?: string[];
    included?: string[];
    contraindications?: string[];
    preTreatment?: string[];
    availableTimes?: string[];
    isActive?: boolean;
}

export default function EditSpaServicePage() {
    const params = useParams();
    const router = useRouter();
    const [service, setService] = useState<SpaService | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchService = async () => {
            if (!params.id) return;

            try {
                const docRef = doc(db, 'spa_services', params.id as string);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    const data = docSnap.data();
                    // Convert arrays back to comma-separated strings for form
                    setService({
                        id: docSnap.id,
                        ...data,
                        benefits: data.benefits?.join(', ') || '',
                        included: data.included?.join(', ') || '',
                        contraindications: data.contraindications?.join(', ') || '',
                        preTreatment: data.preTreatment?.join(', ') || '',
                        availableTimes: data.availableTimes?.join(', ') || '',
                    } as any);
                } else {
                    alert('Spa service not found');
                    router.push('/spa');
                }
            } catch (error) {
                console.error('Error fetching spa service:', error);
                alert('Error loading service details');
            } finally {
                setLoading(false);
            }
        };

        fetchService();
    }, [params.id, router]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <Loader2 className="animate-spin text-[#9333EA]" size={48} />
            </div>
        );
    }

    if (!service) return null;

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-[#2C3E3F] mb-8">Edit Service: {service.name}</h1>
            <div className="max-w-full">
                <SpaServiceForm initialData={service} isEditing={true} />
            </div>
        </div>
    );
}
