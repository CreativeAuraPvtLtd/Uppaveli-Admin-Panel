'use client';

import { ReactNode } from 'react';

interface PageHeaderProps {
    title: string;
    description?: string;
    actions?: ReactNode;
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
    return (
        <div className="flex items-center justify-between mb-8">
            <div>
                <h1 className="text-3xl font-bold text-[#2C3E3F]">{title}</h1>
                {description && (
                    <p className="text-[#7A8A8D] mt-2">{description}</p>
                )}
            </div>
            {actions && <div className="flex items-center space-x-3">{actions}</div>}
        </div>
    );
}
