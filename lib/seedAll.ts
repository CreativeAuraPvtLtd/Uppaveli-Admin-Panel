import { seedRooms } from './seedRooms';
import { seedActivities } from './seeds/seedActivities';
import { seedRestaurants } from './seeds/seedRestaurants';
import { seedSpaServices } from './seeds/seedSpaServices';
import { seedFacilities } from './seeds/seedFacilities';

export async function seedAll() {
    console.log('🚀 API - Starting master seeding process...');

    const results = {
        rooms: await seedRooms(),
        activities: await seedActivities(),
        restaurants: await seedRestaurants(),
        spa: await seedSpaServices(),
        facilities: await seedFacilities()
    };

    console.log('✅ Master seeding complete!');
    console.table(results);
    return results;
}
