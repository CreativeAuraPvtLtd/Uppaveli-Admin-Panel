'use client';

import { LucideIcon } from 'lucide-react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatsCardProps {
    title: string;
    value: string | number;
    subtitle?: string;
    icon: LucideIcon;
    trend?: number;
    color?: 'gold' | 'green' | 'blue' | 'purple' | 'orange' | 'pink' | 'teal';
    onClick?: () => void;
}

const colorClasses = {
    gold: 'bg-[#FEF3C7] text-[#C9A633]',
    green: 'bg-green-50 text-green-600',
    blue: 'bg-blue-50 text-blue-600',
    purple: 'bg-purple-50 text-purple-600',
    orange: 'bg-orange-50 text-orange-600',
    pink: 'bg-pink-50 text-pink-600',
    teal: 'bg-teal-50 text-teal-600',
};

export function StatsCard({
    title,
    value,
    subtitle,
    icon: Icon,
    trend,
    color = 'gold',
    onClick,
}: StatsCardProps) {
    return (
        <div
            onClick={onClick}
            className={cn(
                'bg-white rounded-lg shadow-sm p-6 transition-all',
                onClick && 'cursor-pointer hover:shadow-md'
            )}
        >
            <div className="flex items-start justify-between mb-4">
                <div className={cn('w-12 h-12 rounded-lg flex items-center justify-center', colorClasses[color])}>
                    <Icon className="w-6 h-6" />
                </div>
                {trend !== undefined && (
                    <div className={cn(
                        'flex items-center text-sm font-medium',
                        trend >= 0 ? 'text-green-600' : 'text-red-600'
                    )}>
                        {trend >= 0 ? (
                            <TrendingUp className="w-4 h-4 mr-1" />
                        ) : (
                            <TrendingDown className="w-4 h-4 mr-1" />
                        )}
                        <span>{Math.abs(trend)}%</span>
                    </div>
                )}
            </div>

            <h3 className="text-[#7A8A8D] text-sm font-medium mb-1">{title}</h3>
            <p className="text-3xl font-bold text-[#2C3E3F] mb-1">{value}</p>
            {subtitle && <p className="text-sm text-[#7A8A8D]">{subtitle}</p>}
        </div>
    );
}
