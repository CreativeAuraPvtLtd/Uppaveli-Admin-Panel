// Extended data.js with rooms, activities, and more
const { Timestamp } = require('firebase-admin/firestore');

const beverages = [
    // APPERATIEF (50 ML)
    { name: "Martini Bianco", price: 650, category: "Apperatief", volume: "50ml", currency: "LKR" },
    { name: "Martini Rosso", price: 650, category: "Apperatief", volume: "50ml", currency: "LKR" },
    { name: "Martini Dry", price: 650, category: "Apperatief", volume: "50ml", currency: "LKR" },
    { name: "Ricard", price: 1900, category: "Apperatief", volume: "50ml", currency: "LKR" },
    { name: "Pernod", price: 1900, category: "Apperatief", volume: "50ml", currency: "LKR" },

    // BEERS
    { name: "Lion Larger (Draught)", price: 950, category: "Beers", volume: "330ml", currency: "LKR" },
    { name: "Carlsberg Pilsner (Canned)", price: 950, category: "Beers", volume: "330ml", currency: "LKR" },
    { name: "Lion Larger (Canned)", price: 950, category: "Beers", volume: "330ml", currency: "LKR" },

    // FRESH JUICES
    { name: "King Coconut", price: 690, category: "Fresh Juices", currency: "LKR" },
    { name: "Lime", price: 850, category: "Fresh Juices", currency: "LKR" },
    { name: "Mango (Seasonal)", price: 950, category: "Fresh Juices", currency: "LKR" },
    { name: "Pineapple", price: 850, category: "Fresh Juices", currency: "LKR" },
    { name: "Watermelon", price: 850, category: "Fresh Juices", currency: "LKR" },

    // HOT DRINKS
    { name: "Tea", price: 350, category: "Hot Drink", currency: "LKR" },
    { name: "Coffee", price: 310, category: "Hot Drink", currency: "LKR" },
    { name: "Cappuccino", price: 950, category: "Hot Drink", currency: "LKR" },
    { name: "Espresso Single", price: 750, category: "Hot Drink", currency: "LKR" },
];

const rooms = [
    {
        name: "Ocean View Suite",
        slug: "ocean-view-suite",
        price: 25000,
        rating: 4.8,
        reviews: 124,
        images: ["assets/images/room.png", "assets/images/beach.png"],
        primaryImage: "assets/images/room.png",
        sqft: 450,
        guests: 2,
        bedType: "King Bed",
        viewType: "Ocean View",
        features: ["WiFi", "AC", "Mini Bar", "Safe", "TV", "Coffee Maker"],
        description: "Luxurious suite with panoramic ocean views, featuring a private balcony and modern amenities. Perfect for couples seeking a romantic getaway.",
        location: "Main Building, 3rd Floor",
        available: true,
        amenities: ["Balcony", "Sea View", "Bathtub", "Rain Shower", "Sitting Area"],
        facilities: ["Room Service", "Laundry", "Concierge", "Daily Housekeeping"],
        roomDetails: {
            bedrooms: 1,
            bathrooms: 1,
            maxOccupancy: 3
        }
    },
    {
        name: "Garden Villa",
        slug: "garden-villa",
        price: 18000,
        rating: 4.6,
        reviews: 89,
        images: ["assets/images/garden.png", "assets/images/room.png"],
        primaryImage: "assets/images/garden.png",
        sqft: 380,
        guests: 2,
        bedType: "Queen Bed",
        viewType: "Garden View",
        features: ["WiFi", "AC", "Mini Bar", "Safe", "TV"],
        description: "Peaceful villa surrounded by tropical gardens, offering privacy and tranquility. Features a private terrace with outdoor seating.",
        location: "Garden Wing, Ground Floor",
        available: true,
        amenities: ["Private Terrace", "Garden View", "Outdoor Shower", "Hammock"],
        facilities: ["Room Service", "Laundry", "Daily Housekeeping"],
        roomDetails: {
            bedrooms: 1,
            bathrooms: 1,
            maxOccupancy: 2
        }
    },
    {
        name: "Deluxe Room",
        slug: "deluxe-room",
        price: 15000,
        rating: 4.5,
        reviews: 156,
        images: ["assets/images/breeze.png", "assets/images/room.png"],
        primaryImage: "assets/images/breeze.png",
        sqft: 320,
        guests: 2,
        bedType: "Double Bed",
        viewType: "Pool View",
        features: ["WiFi", "AC", "Mini Bar", "Safe", "TV"],
        description: "Comfortable room with modern amenities and pool views. Ideal for travelers seeking quality accommodation at great value.",
        location: "Main Building, 2nd Floor",
        available: true,
        amenities: ["Balcony", "Pool View", "Shower", "Work Desk"],
        facilities: ["Room Service", "Laundry", "Daily Housekeeping"],
        roomDetails: {
            bedrooms: 1,
            bathrooms: 1,
            maxOccupancy: 2
        }
    },
    {
        name: "Family Suite",
        slug: "family-suite",
        price: 35000,
        rating: 4.9,
        reviews: 67,
        images: ["assets/images/room.png", "assets/images/garden.png"],
        primaryImage: "assets/images/room.png",
        sqft: 650,
        guests: 4,
        bedType: "King + Twin Beds",
        viewType: "Ocean View",
        features: ["WiFi", "AC", "Mini Bar", "Safe", "TV", "Kitchenette"],
        description: "Spacious suite perfect for families, with separate sleeping areas and a living room. Features ocean views and a large balcony.",
        location: "Main Building, 4th Floor",
        available: true,
        amenities: ["Large Balcony", "Sea View", "2 Bathrooms", "Living Room", "Kitchenette"],
        facilities: ["Room Service", "Laundry", "Concierge", "Babysitting"],
        roomDetails: {
            bedrooms: 2,
            bathrooms: 2,
            maxOccupancy: 5
        }
    },
    {
        name: "Beach Bungalow",
        slug: "beach-bungalow",
        price: 28000,
        rating: 4.7,
        reviews: 92,
        images: ["assets/images/beach.png", "assets/images/wellness.png"],
        primaryImage: "assets/images/beach.png",
        sqft: 420,
        guests: 2,
        bedType: "King Bed",
        viewType: "Beach Front",
        features: ["WiFi", "AC", "Mini Bar", "Safe", "TV", "Beach Access"],
        description: "Direct beach access bungalow with stunning sunrise views. Wake up to the sound of waves and enjoy private beach loungers.",
        location: "Beachfront",
        available: true,
        amenities: ["Private Beach Access", "Outdoor Shower", "Beach Loungers", "Hammock"],
        facilities: ["Room Service", "Laundry", "Beach Towels"],
        roomDetails: {
            bedrooms: 1,
            bathrooms: 1,
            maxOccupancy: 3
        }
    }
];

const activities = [
    {
        name: "Snorkeling Adventure",
        category: "Water Sports",
        categoryColor: "#3B82F6",
        rating: 4.7,
        reviews: 89,
        duration: "2 Hours",
        difficulty: "Easy",
        price: 5000,
        priceUnit: "LKR",
        imageUrl: "assets/images/beach.png",
        description: "Explore the vibrant coral reefs and colorful marine life of Uppuveli. Our experienced guides will take you to the best snorkeling spots.",
        included: ["Snorkeling Equipment", "Professional Guide", "Refreshments", "Underwater Photos"],
        requirements: ["Basic swimming ability", "Minimum age 10 years"],
        maxParticipants: 10,
        minParticipants: 2,
        availableDays: ["Monday", "Wednesday", "Friday", "Sunday"],
        availableTimes: ["09:00", "14:00"],
        location: "Beach Front"
    },
    {
        name: "Sunset Yoga",
        category: "Wellness",
        categoryColor: "#C9A633",
        rating: 4.9,
        reviews: 124,
        duration: "1 Hour",
        difficulty: "Beginner",
        price: 2500,
        priceUnit: "LKR",
        imageUrl: "assets/images/wellness.png",
        description: "Relax and rejuvenate with sunset yoga on the beach. Perfect for all skill levels, this session combines gentle stretches with meditation.",
        included: ["Yoga Mat", "Certified Instructor", "Herbal Tea", "Beach Setting"],
        requirements: ["No experience needed", "Comfortable clothing"],
        maxParticipants: 15,
        minParticipants: 1,
        availableDays: ["Daily"],
        availableTimes: ["17:30"],
        location: "Beach Front"
    },
    {
        name: "Sri Lankan Cooking Class",
        category: "Cultural",
        categoryColor: "#EF4444",
        rating: 4.8,
        reviews: 67,
        duration: "3 Hours",
        difficulty: "Easy",
        price: 7500,
        priceUnit: "LKR",
        imageUrl: "assets/images/room.png",
        description: "Learn to cook authentic Sri Lankan cuisine with our expert chef. Includes market tour, hands-on cooking, and a delicious lunch.",
        included: ["Ingredients", "Chef Instructor", "Recipe Book", "Lunch", "Market Tour"],
        requirements: ["Minimum age 12 years"],
        maxParticipants: 8,
        minParticipants: 2,
        availableDays: ["Tuesday", "Thursday", "Saturday"],
        availableTimes: ["10:00"],
        location: "Main Kitchen"
    },
    {
        name: "Whale Watching Tour",
        category: "Wildlife",
        categoryColor: "#10B981",
        rating: 4.6,
        reviews: 143,
        duration: "4 Hours",
        difficulty: "Easy",
        price: 12000,
        priceUnit: "LKR",
        imageUrl: "assets/images/beach.png",
        description: "Embark on an unforgettable journey to spot blue whales and dolphins. Includes boat transfer and breakfast.",
        included: ["Boat Transfer", "Breakfast", "Life Jackets", "Binoculars", "Guide"],
        requirements: ["Not suitable for pregnant women", "Minimum age 5 years"],
        maxParticipants: 20,
        minParticipants: 4,
        availableDays: ["Monday", "Wednesday", "Friday", "Saturday"],
        availableTimes: ["06:00"],
        location: "Trincomalee Harbor"
    },
    {
        name: "Cycling Tour",
        category: "Adventure",
        categoryColor: "#F59E0B",
        rating: 4.5,
        reviews: 78,
        duration: "3 Hours",
        difficulty: "Moderate",
        price: 4500,
        priceUnit: "LKR",
        imageUrl: "assets/images/garden.png",
        description: "Explore the scenic countryside and local villages on a guided cycling tour. Experience authentic Sri Lankan rural life.",
        included: ["Bicycle", "Helmet", "Guide", "Water", "Snacks"],
        requirements: ["Basic cycling ability", "Minimum age 12 years"],
        maxParticipants: 12,
        minParticipants: 2,
        availableDays: ["Daily"],
        availableTimes: ["07:00", "15:00"],
        location: "Hotel Entrance"
    }
];

const loyaltyRewards = [
    {
        name: "Free Night Stay",
        description: "Redeem for one complimentary night in a Deluxe Room",
        pointsCost: 10000,
        category: "Accommodation",
        imageUrl: "assets/images/room.png",
        termsAndConditions: [
            "Subject to availability",
            "Blackout dates apply",
            "Valid for 12 months from redemption"
        ],
        validUntil: null,
        isActive: true
    },
    {
        name: "Spa Treatment Voucher",
        description: "60-minute massage of your choice",
        pointsCost: 5000,
        category: "Spa",
        imageUrl: "assets/images/wellness.png",
        termsAndConditions: [
            "Advance booking required",
            "Valid for 6 months"
        ],
        validUntil: null,
        isActive: true
    },
    {
        name: "Dining Credit",
        description: "LKR 5,000 dining credit at any hotel restaurant",
        pointsCost: 4000,
        category: "Dining",
        imageUrl: "assets/images/breeze.png",
        termsAndConditions: [
            "Cannot be combined with other offers",
            "Valid for 3 months"
        ],
        validUntil: null,
        isActive: true
    },
    {
        name: "Room Upgrade",
        description: "Upgrade to next room category on your next stay",
        pointsCost: 7500,
        category: "Accommodation",
        imageUrl: "assets/images/room.png",
        termsAndConditions: [
            "Subject to availability at check-in",
            "One-time use only"
        ],
        validUntil: null,
        isActive: true
    },
    {
        name: "Activity Package",
        description: "Choose any two activities from our catalog",
        pointsCost: 6000,
        category: "Activities",
        imageUrl: "assets/images/beach.png",
        termsAndConditions: [
            "Activities must be booked in advance",
            "Valid for 6 months"
        ],
        validUntil: null,
        isActive: true
    }
];

module.exports = {
    beverages,
    rooms,
    activities,
    loyaltyRewards,
    spaServices: require('./data').spaServices,
    onsiteLocations: require('./data').onsiteLocations
};
