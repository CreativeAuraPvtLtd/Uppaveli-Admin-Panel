// types/index.ts - TypeScript type definitions

export interface Booking {
    bookingId: string;
    userId: string;
    createdAt: any;
    status: 'confirmed' | 'cancelled' | 'completed';
    checkIn?: any;
    checkOut?: any;
    nights?: number;
    guests: number;
    rooms?: number;
    roomName?: string;
    roomPrice?: number;
    // Activity booking fields (optional for room bookings)
    activityId?: string;
    activityName?: string;
    date?: any;
    time?: string;
    totalAmount: number;
    guestInfo: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        specialRequest?: string;
        loyaltyId?: string;
        arrivalTime?: string;
        lateArrival?: boolean;
    };
    specialRequests?: string;
}

export interface SpaAppointment {
    id: string;
    userId: string;
    createdAt: any;
    status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
    serviceId?: string;
    serviceName: string;
    servicePrice?: number;
    duration: string; // App saves as string like "60 min"
    date: any;
    time: string;
    therapistPreference?: string;
    therapist?: string;
    therapistOption?: 'assigned' | 'choose';
    addOns?: string[];
    specialRequests?: string;
    firstTimeGuest?: boolean;
    totalAmount: number;
    selectedPackage?: {
        duration: string;
        price: number;
        currency: string;
    };
    guestInfo?: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
    };
}

export interface ActivityBooking {
    id: string;
    userId: string;
    createdAt: any;
    status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
    activityId: string;
    activityName: string;
    activityPrice?: number;
    date: any;
    time: string;
    guests?: number; // App uses 'guests' not 'numberOfGuests'
    numberOfGuests?: number; // Legacy field
    guestInfo?: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
    };
    contactInfo?: { // Legacy fallback
        name: string;
        email: string;
        phone: string;
    };
    specialRequests?: string;
    totalAmount: number;
}



export interface User {
    uid: string;
    email?: string;
    displayName?: string;
    photoURL?: string;
    createdAt: any;
    lastLogin: any;
    bookingsCount?: number;
    ordersCount?: number;
}

export interface DashboardStats {
    totalBookings: number;
    pendingBookings: number;
    totalRevenue: number;
    totalUsers: number;
    todayCheckIns: number;

    activeSpaAppointments: number;
    upcomingActivities: number;
}

export interface Room {
    id: string;
    name: string;
    slug: string;
    price: number;
    rating: number;
    reviews: number;
    capacity: number;
    size: string;
    bedType: string;
    amenities: string[];
    images: string[];
    description: string;
    available: boolean;
    features?: string[];
    location?: string;
    sqft?: number;
    guests?: number;
    viewType?: string;
    bookingUrl?: string;
}

export interface Activity {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
    price: number;
    priceUnit: string;
    duration: string;
    location: string;
    category?: string;
    categoryColor?: string;
    minGuests?: number;
    maxGuests?: number;
    difficulty: 'Easy' | 'Moderate' | 'Hard' | 'Extreme';
    included?: string[];
    toBring?: string[];
    availableTimes?: string[];
    isActive: boolean;
    rating: number;
    reviews: number;
}

export interface Notification {
    id: string;
    title: string;
    message: string;
    createdAt: any;
    createdBy: string;
    isActive: boolean;
}
