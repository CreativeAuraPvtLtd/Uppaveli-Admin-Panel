'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { collection, query, onSnapshot, orderBy, doc, deleteDoc, updateDoc } from 'firebase/firestore';
import { db } from '../../../lib/firebase';
import { Plus, Search, MapPin, Users, Edit2, Trash2, MoreVertical, Compass, Star, Clock } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import { Activity } from '../../../types';

export default function ExperiencesPage() {
    const [experiences, setExperiences] = useState<Activity[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const q = query(collection(db, 'activities'), orderBy('createdAt', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Activity[];
            setExperiences(data);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const filteredExperiences = experiences.filter(exp =>
        exp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        exp.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const toggleStatus = async (id: string, currentStatus: boolean) => {
        try {
            await updateDoc(doc(db, 'activities', id), {
                isActive: !currentStatus
            });
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this experience?')) {
            try {
                await deleteDoc(doc(db, 'activities', id));
            } catch (error) {
                console.error('Error deleting experience:', error);
            }
        }
    };

    if (loading) {
        return (
            <div className="p-8 flex justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#C9A633]"></div>
            </div>
        );
    }

    return (
        <div className="p-8 space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-[#2C3E3F]">Unforgettable Experiences</h1>
                    <p className="text-[#7A8A8D] mt-1">Manage activities and experiences for guests</p>
                </div>
                <Link
                    href="/experiences/new"
                    className="flex items-center space-x-2 bg-[#C9A633] text-white px-4 py-2 rounded-lg hover:bg-[#B3932B] transition-colors shadow-sm"
                >
                    <Plus className="w-5 h-5" />
                    <span className="font-semibold">Add New Experience</span>
                </Link>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search experiences..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C9A633]/20 focus:border-[#C9A633] transition-all"
                    />
                </div>
                {/* Add more filters if needed */}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredExperiences.map((experience) => (
                    <div
                        key={experience.id}
                        className="group bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col"
                    >
                        {/* Image */}
                        <div className="relative h-48 bg-gray-100">
                            <img
                                src={experience.imageUrl || '/placeholder.png'}
                                alt={experience.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-3 right-3 flex gap-2">
                                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${experience.isActive
                                        ? 'bg-green-500/90 text-white'
                                        : 'bg-gray-500/90 text-white'
                                    }`}>
                                    {experience.isActive ? 'Active' : 'Draft'}
                                </span>
                            </div>
                            <div className="absolute bottom-3 left-3">
                                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-black/40 text-white backdrop-blur-sm shadow-sm flex items-center gap-1">
                                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                    {experience.rating} ({experience.reviews})
                                </span>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-5 flex-1 flex flex-col">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="font-bold text-lg text-gray-900 line-clamp-1">{experience.name}</h3>
                                    <div className="flex items-center text-gray-500 text-sm mt-1">
                                        <MapPin className="w-3 h-3 mr-1" />
                                        <span className="line-clamp-1">{experience.location}</span>
                                    </div>
                                </div>
                                <DropdownMenu>
                                    <DropdownMenuTrigger className="p-1 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none">
                                        <MoreVertical className="w-4 h-4 text-gray-400" />
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="w-40">
                                        <DropdownMenuItem asChild>
                                            <Link href={`/experiences/${experience.id}`} className="flex items-center w-full cursor-pointer">
                                                <Edit2 className="w-4 h-4 mr-2" />
                                                Edit
                                            </Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => toggleStatus(experience.id, experience.isActive)} className="cursor-pointer">
                                            {experience.isActive ? 'Deactivate' : 'Activate'}
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => handleDelete(experience.id)} className="text-red-600 cursor-pointer">
                                            <Trash2 className="w-4 h-4 mr-2" />
                                            Delete
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>

                            <p className="text-gray-600 text-sm line-clamp-2 mb-4 flex-1">
                                {experience.description}
                            </p>

                            <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                                <div className="flex items-center gap-1">
                                    <Clock className="w-3.5 h-3.5" />
                                    <span>{experience.duration}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Users className="w-3.5 h-3.5" />
                                    <span>{experience.minGuests}-{experience.maxGuests} guests</span>
                                </div>
                            </div>


                            <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                                <div>
                                    <span className="text-xs text-gray-500 block">From</span>
                                    <div className="flex items-baseline gap-1">
                                        <span className="text-lg font-bold text-[#C9A633]">${experience.price}</span>
                                        <span className="text-xs text-gray-400">/{experience.priceUnit.replace('per ', '')}</span>
                                    </div>
                                </div>
                                <Link
                                    href={`/experiences/${experience.id}`}
                                    className="px-3 py-1.5 rounded-lg bg-gray-50 text-[#2C3E3F] text-sm font-medium hover:bg-gray-100 transition-colors"
                                >
                                    Details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredExperiences.length === 0 && (
                <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Compass className="w-8 h-8 text-gray-300" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900">No experiences found</h3>
                    <p className="text-gray-500 mt-1">Get started by creating a new experience.</p>
                </div>
            )}
        </div>
    );
}
