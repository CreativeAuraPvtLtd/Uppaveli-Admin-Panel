import { NextResponse } from 'next/server';
import { seedAll } from '../../../lib/seedAll';

export async function POST() {
    try {
        const results = await seedAll();
        return NextResponse.json({ success: true, results });
    } catch (error: any) {
        console.error('Seeding error:', error);
        return NextResponse.json(
            { error: error.message || 'Seeding failed' },
            { status: 500 }
        );
    }
}
