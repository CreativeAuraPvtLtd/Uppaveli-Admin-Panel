'use client';

import SpaServiceForm from '../../../../components/spa/SpaServiceForm';

export default function NewSpaServicePage() {
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-[#2C3E3F] mb-8">Add New Spa Service</h1>
            <div className="max-w-full">
                <SpaServiceForm />
            </div>
        </div>
    );
}
