'use client';

import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, where, addDoc, doc, updateDoc, deleteDoc, orderBy } from 'firebase/firestore';
import { db } from '../../../lib/firebase';
import ImageUploader from '../../../components/ImageUploader';

// Model matching the mobile app's MenuItemModel
interface MenuItem {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
    price: number;
    category: string;
    isAvailable: boolean;
    type: string; // e.g. 'food', 'beverage'
    currency: string;
}

export default function MenuPage() {
    const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

    // Form State
    const [formData, setFormData] = useState<Partial<MenuItem>>({
        name: '',
        description: '',
        imageUrl: '',
        price: 0,
        category: 'Breakfast',
        isAvailable: true,
        type: 'food',
        currency: 'LKR',
    });

    const categories = ['Breakfast', 'Lunch', 'Dinner', 'Drinks', 'Desserts', 'Snacks'];

    useEffect(() => {
        const q = query(collection(db, 'menu_items'), orderBy('category'), orderBy('name'));
        const unsub = onSnapshot(q, (snapshot) => {
            const data: MenuItem[] = [];
            snapshot.forEach((doc) => {
                data.push({ ...doc.data() as MenuItem, id: doc.id });
            });
            setMenuItems(data);
            setLoading(false);
        });
        return () => unsub();
    }, []);

    const handleOpenModal = (item?: MenuItem) => {
        if (item) {
            setEditingItem(item);
            setFormData({ ...item });
        } else {
            setEditingItem(null);
            setFormData({
                name: '',
                description: '',
                imageUrl: '',
                price: 0,
                category: 'Breakfast',
                isAvailable: true,
                type: 'food',
                currency: 'LKR',
            });
        }
        setIsModalOpen(true);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const dataToSave = {
                ...formData,
                price: Number(formData.price), // Ensure number
            };

            if (editingItem) {
                await updateDoc(doc(db, 'menu_items', editingItem.id), dataToSave);
            } else {
                await addDoc(collection(db, 'menu_items'), dataToSave);
            }
            setIsModalOpen(false);
        } catch (error) {
            console.error("Error saving:", error);
            alert("Failed to save menu item");
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this item?')) return;
        try {
            await deleteDoc(doc(db, 'menu_items', id));
        } catch (error) {
            console.error('Error deleting:', error);
            alert('Failed to delete');
        }
    };

    if (loading) return <div className="flex items-center justify-center h-full"><div className="text-gray-500">Loading...</div></div>;

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800">Menu Management</h1>
                <button
                    onClick={() => handleOpenModal()}
                    className="px-4 py-2 bg-[#C9A633] text-white rounded-lg hover:bg-[#b08e2b] transition-colors"
                >
                    Add Menu Item
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menuItems.map((item) => (
                    <div key={item.id} className={`bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border ${item.isAvailable ? 'border-gray-100' : 'border-gray-200 opacity-75'}`}>
                        <div className="h-40 overflow-hidden bg-gray-100 relative">
                            {item.imageUrl ? (
                                <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                            )}
                            {!item.isAvailable && (
                                <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                                    <span className="bg-gray-800 text-white px-3 py-1 rounded-full text-xs font-bold">Unavailable</span>
                                </div>
                            )}
                        </div>
                        <div className="p-5">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
                                    <p className="text-xs text-[#C9A633] font-bold uppercase tracking-wide mt-1">{item.category}</p>
                                </div>
                                <span className="text-gray-900 font-bold">{item.currency} {item.price}</span>
                            </div>

                            <p className="text-gray-600 text-sm mb-4 line-clamp-2 h-10">
                                {item.description}
                            </p>

                            <div className="flex space-x-3">
                                <button
                                    onClick={() => handleOpenModal(item)}
                                    className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 text-sm font-medium transition-colors"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(item.id)}
                                    className="flex-1 px-3 py-2 border border-red-100 text-red-600 rounded-lg hover:bg-red-50 text-sm font-medium transition-colors"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-800">
                                {editingItem ? 'Edit Item' : 'Add New Item'}
                            </h2>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <form onSubmit={handleSave} className="p-6 space-y-6">
                            {/* Image Upload */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Item Image</label>
                                <ImageUploader
                                    initialImage={formData.imageUrl}
                                    onImageUploaded={(url) => setFormData({ ...formData, imageUrl: url })}
                                    folder="menu_items"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#C9A633] focus:border-[#C9A633]"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                    <select
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#C9A633] focus:border-[#C9A633]"
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    >
                                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Price (LKR)</label>
                                    <input
                                        type="number"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#C9A633] focus:border-[#C9A633]"
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                                    <select
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#C9A633] focus:border-[#C9A633]"
                                        value={formData.type}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                    >
                                        <option value="food">Food</option>
                                        <option value="beverage">Beverage</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                <textarea
                                    rows={3}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-[#C9A633] focus:border-[#C9A633]"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                ></textarea>
                            </div>

                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="isAvailable"
                                    className="h-4 w-4 text-[#C9A633] focus:ring-[#C9A633] border-gray-300 rounded"
                                    checked={formData.isAvailable}
                                    onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
                                />
                                <label htmlFor="isAvailable" className="ml-2 block text-sm text-gray-900">
                                    Available for Order
                                </label>
                            </div>

                            <div className="pt-4 flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-[#C9A633] text-white rounded-lg hover:bg-[#b08e2b]"
                                >
                                    Save Item
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
