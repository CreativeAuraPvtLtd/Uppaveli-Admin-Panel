'use client';

import { useEffect, useState, use } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../../../lib/firebase';
import ExperienceForm from '../../../../components/experiences/ExperienceForm';
import { Activity } from '../../../../types';

export default function EditExperiencePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [experience, setExperience] = useState<Activity | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchExperience = async () => {
            if (!id) return;
            try {
                const docRef = doc(db, 'activities', id);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    setExperience({ id: docSnap.id, ...docSnap.data() } as Activity);
                }
            } catch (error) {
                console.error('Error fetching experience:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchExperience();
    }, [id]);

    if (loading) {
        return (
            <div className="p-8 flex justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#C9A633]"></div>
            </div>
        );
    }

    if (!experience) {
        return <div className="p-8">Experience not found</div>;
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-[#2C3E3F] mb-8">Edit Experience</h1>
            <div className="max-w-full">
                <ExperienceForm initialData={experience} isEditing />
            </div>
        </div>
    );
}
