'use client';

import ExperienceForm from '../../../../components/experiences/ExperienceForm';

export default function NewExperiencePage() {
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-[#2C3E3F] mb-8">Add New Experience</h1>
            <div className="max-w-full">
                <ExperienceForm />
            </div>
        </div>
    );
}
