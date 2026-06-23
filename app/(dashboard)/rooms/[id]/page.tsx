'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../../../lib/firebase';
import { Room } from '../../../../types';
import RoomForm from '../../../../components/rooms/RoomForm';
import { Loader2 } from 'lucide-react';

export default function EditRoomPage() {
    const params = useParams();
    const router = useRouter();
    const [room, setRoom] = useState<Room | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRoom = async () => {
            if (!params.id) return;

            try {
                const docRef = doc(db, 'rooms', params.id as string);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    setRoom({ id: docSnap.id, ...docSnap.data() } as Room);
                } else {
                    alert('Room not found');
                    router.push('/rooms');
                }
            } catch (error) {
                console.error('Error fetching room:', error);
                alert('Error loading room details');
            } finally {
                setLoading(false);
            }
        };

        fetchRoom();
    }, [params.id, router]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <Loader2 className="animate-spin text-[#C9A633]" size={48} />
            </div>
        );
    }

    if (!room) return null;

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Edit Room: {room.name}</h1>
            <div className="max-w-4xl">
                <RoomForm initialData={room} isEditing={true} />
            </div>
        </div>
    );
}
