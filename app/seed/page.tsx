'use client';

import { useState } from 'react';
import { seedAll } from '@/lib/seedAll';

export default function SeedPage() {
    const [status, setStatus] = useState<string>('Ready to seed');
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState<any>(null);

    const handleSeed = async () => {
        setLoading(true);
        setStatus('Seeding in progress...');
        try {
            const res = await seedAll();
            setResults(res);
            setStatus('✅ Seeding complete!');
        } catch (error) {
            console.error(error);
            setStatus('❌ Error seeding data. Check console.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Database Seeder</h1>

            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <p className="mb-4 text-gray-600">
                    This tool will populate your Firestore database with the initial data extracted from the Flutter app.
                    Collections to be seeded:
                </p>
                <ul className="list-disc list-inside mb-6 text-gray-700">
                    <li>Rooms</li>
                    <li>Activities</li>
                    <li>Restaurants</li>
                    <li>Spa Services</li>
                    <li>Facilities</li>
                </ul>

                <button
                    onClick={handleSeed}
                    disabled={loading}
                    className={`px-6 py-3 rounded-lg font-semibold text-white ${loading
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-blue-600 hover:bg-blue-700'
                        }`}
                >
                    {loading ? 'Seeding...' : 'Start Seeding'}
                </button>

                <div className="mt-6 p-4 bg-gray-50 rounded border border-gray-200">
                    <p className="font-mono text-sm">Status: <strong>{status}</strong></p>
                </div>

                {results && (
                    <div className="mt-6">
                        <h3 className="font-bold mb-2">Results:</h3>
                        <pre className="bg-gray-900 text-green-400 p-4 rounded text-xs overflow-auto">
                            {JSON.stringify(results, null, 2)}
                        </pre>
                    </div>
                )}
            </div>
        </div>
    );
}
