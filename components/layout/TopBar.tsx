'use client';

import { Search, Bell, Menu } from 'lucide-react';
import { useState } from 'react';

interface TopBarProps {
    title?: string;
    breadcrumbs?: { label: string; href?: string }[];
}

export function TopBar({ title, breadcrumbs }: TopBarProps) {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8">
            {/* Left: Breadcrumbs or Title */}
            <div className="flex items-center space-x-4">
                <button className="lg:hidden p-2 hover:bg-gray-100 rounded-lg">
                    <Menu className="w-5 h-5 text-[#2C3E3F]" />
                </button>

                {breadcrumbs && breadcrumbs.length > 0 ? (
                    <nav className="flex items-center space-x-2 text-sm">
                        {breadcrumbs.map((crumb, index) => (
                            <div key={index} className="flex items-center">
                                {index > 0 && <span className="mx-2 text-gray-400">/</span>}
                                {crumb.href ? (
                                    <a href={crumb.href} className="text-[#7A8A8D] hover:text-[#C9A633]">
                                        {crumb.label}
                                    </a>
                                ) : (
                                    <span className="text-[#2C3E3F] font-medium">{crumb.label}</span>
                                )}
                            </div>
                        ))}
                    </nav>
                ) : title ? (
                    <h1 className="text-xl font-bold text-[#2C3E3F]">{title}</h1>
                ) : null}
            </div>

            {/* Right: Search, Notifications */}
            <div className="flex items-center space-x-4">
                {/* Search */}
                <div className="relative hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 pr-4 py-2 w-64 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A633] focus:border-transparent"
                    />
                </div>

                {/* Notifications */}
                <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Bell className="w-5 h-5 text-[#2C3E3F]" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
            </div>
        </header>
    );
}
