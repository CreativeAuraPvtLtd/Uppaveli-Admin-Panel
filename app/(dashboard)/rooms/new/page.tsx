'use client';

import RoomForm from '../../../../components/rooms/RoomForm';

export default function NewRoomPage() {
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Add New Room</h1>
            <div className="max-w-full">
                <RoomForm />
            </div>
        </div>
    );
}
