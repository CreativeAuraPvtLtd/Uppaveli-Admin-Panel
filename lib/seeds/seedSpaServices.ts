import { collection, doc, setDoc, Timestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export const SPA_SERVICES_DATA = [
    {
        id: 'signature-ayurvedic',
        name: 'Signature Ayurvedic Massage',
        category: 'Massages',
        categoryColor: '#FFD700', // Gold
        rating: 4.9,
        reviews: 128,
        duration: '60 min',
        price: 85.0,
        priceUnit: 'per session',
        imageUrl: 'assets/images/beach.png',
        description:
            'Experience the ancient healing art of Ayurvedic massage, perfected over thousands of years. Our signature treatment combines warm herbal oils, traditional techniques, and aromatherapy to restore balance and harmony to your body, mind, and spirit.\n\nThis deeply therapeutic massage targets energy points (marma points) to release tension, improve circulation, and promote natural healing. The warm oil penetrates deep into tissues, nourishing the skin while calming the nervous system.\n\nPerfect for stress relief, muscle tension, and overall wellness, this treatment leaves you feeling rejuvenated, balanced, and deeply relaxed.',
        included: [
            'Professional Ayurvedic therapist',
            'Warm herbal oil blend (sesame, coconut, or almond)',
            'Traditional massage techniques',
            'Aromatherapy essential oils',
            'Post-treatment herbal tea',
            'Relaxation time in spa lounge',
        ],
        benefits: [
            'Reduces stress and anxiety',
            'Relieves muscle tension and pain',
            'Improves blood circulation',
            'Enhances skin health and glow',
            'Promotes better sleep',
            'Boosts immune system',
            'Balances energy channels',
        ],
        therapistQualification:
            'Certified Ayurvedic Practitioner with 10+ years experience',
        productsUsed:
            'Organic sesame oil, coconut oil, Ayurvedic herbs (Ashwagandha, Brahmi)',
        contraindications: [
            'Not recommended during pregnancy (first trimester)',
            'Avoid if you have open wounds or skin infections',
            'Consult doctor if you have high blood pressure or heart conditions',
            'Not suitable immediately after meals (wait 2 hours)',
        ],
        preTreatment: [
            'Arrive 15 minutes early for consultation',
            'Avoid heavy meals 2 hours before treatment',
            'Inform therapist of any medical conditions',
            'Remove jewelry before treatment',
        ],
        availableTimes: [
            '10:00 AM',
            '11:00 AM',
            '12:00 PM',
            '2:00 PM',
            '3:00 PM',
            '4:00 PM',
            '5:00 PM',
            '6:00 PM',
        ],
        gallery: [
            'assets/images/beach.png',
            'assets/images/breeze.png',
            'assets/images/garden.png',
        ],
    },
    {
        id: 'ocean-breeze-facial',
        name: 'Ocean Breeze Facial',
        category: 'Facials',
        categoryColor: '#00BCD4', // Cyan
        rating: 4.8,
        reviews: 96,
        duration: '75 min',
        price: 95.0,
        priceUnit: 'per session',
        imageUrl: 'assets/images/breeze.png',
        description:
            'Indulge in our signature Ocean Breeze Facial, a luxurious treatment that harnesses the power of marine botanicals to hydrate, soothe, and brighten your skin. Inspired by the pristine waters of Uppuveli Beach, this facial uses seaweed extracts, marine minerals, and tropical botanicals.\n\nThe treatment begins with a gentle cleansing and exfoliation, followed by a hydrating mask infused with marine collagen and aloe vera. A relaxing facial massage improves circulation and lymphatic drainage, leaving your skin radiant and refreshed.\n\nPerfect for all skin types, especially those seeking deep hydration and a natural glow. The marine ingredients work to reduce fine lines, even out skin tone, and restore your skin\'s natural radiance.',
        included: [
            'Professional esthetician',
            'Deep cleansing and exfoliation',
            'Marine collagen mask',
            'Facial massage and acupressure',
            'Hydrating serum application',
            'SPF protection application',
        ],
        benefits: [
            'Deep hydration and moisture retention',
            'Reduces fine lines and wrinkles',
            'Brightens and evens skin tone',
            'Minimizes pores',
            'Soothes sensitive skin',
            'Improves skin elasticity',
            'Natural radiance and glow',
        ],
        therapistQualification:
            'Licensed Esthetician with specialized training in marine-based treatments',
        productsUsed:
            'Organic seaweed extract, marine collagen, aloe vera, hyaluronic acid, Vitamin C',
        contraindications: [
            'Not recommended if you have active acne or rosacea',
            'Avoid if you have open wounds or sunburn',
            'Consult if you have severe skin allergies',
            'Not suitable immediately after chemical peels',
        ],
        preTreatment: [
            'Arrive with clean, makeup-free skin',
            'Avoid retinoids 48 hours before',
            'Inform therapist of any skin sensitivities',
            'Remove contact lenses if applicable',
        ],
        availableTimes: [
            '10:00 AM',
            '11:00 AM',
            '2:00 PM',
            '3:00 PM',
            '4:00 PM',
            '5:00 PM',
        ],
        gallery: ['assets/images/breeze.png', 'assets/images/garden.png'],
    },
    {
        id: 'coconut-body-scrub',
        name: 'Coconut Body Scrub',
        category: 'Body Treatments',
        categoryColor: '#E76F51', // Orange
        rating: 4.7,
        reviews: 78,
        duration: '45 min',
        price: 55.0,
        priceUnit: 'per session',
        imageUrl: 'assets/images/garden.png',
        description:
            'Reveal smooth, glowing skin with our signature Coconut Body Scrub. This invigorating treatment uses fresh coconut and sea salt to gently exfoliate, removing dead skin cells and revealing your natural radiance.\n\nThe scrub is enriched with coconut oil, which deeply moisturizes while the sea salt provides gentle exfoliation. The treatment includes a full-body application followed by a warm shower and application of hydrating body butter.\n\nPerfect for preparing your skin for sun exposure or simply maintaining soft, smooth skin throughout your stay. The natural ingredients are gentle yet effective, suitable for most skin types.',
        included: [
            'Professional therapist',
            'Fresh coconut and sea salt scrub',
            'Full body exfoliation',
            'Warm shower facilities',
            'Hydrating body butter application',
            'Relaxation time',
        ],
        benefits: [
            'Removes dead skin cells',
            'Smooths rough patches',
            'Improves skin texture',
            'Enhances skin radiance',
            'Stimulates circulation',
            'Preps skin for tanning',
            'Deeply moisturizes',
        ],
        therapistQualification: 'Certified Body Treatment Specialist',
        productsUsed:
            'Fresh coconut, natural sea salt, organic coconut oil, shea butter',
        contraindications: [
            'Not recommended if you have sensitive or irritated skin',
            'Avoid on sunburned or broken skin',
            'Not suitable for those with skin conditions like eczema',
            'Consult if you have allergies to coconut',
        ],
        preTreatment: [
            'Shower before treatment',
            'Remove jewelry',
            'Inform therapist of any skin sensitivities',
            'Arrive 10 minutes early',
        ],
        availableTimes: [
            '10:00 AM',
            '11:00 AM',
            '2:00 PM',
            '3:00 PM',
            '4:00 PM',
        ],
        gallery: ['assets/images/garden.png', 'assets/images/beach.png'],
    },
    {
        id: 'deep-tissue-therapy',
        name: 'Deep Tissue Therapy',
        category: 'Massages',
        categoryColor: '#FFD700', // Gold
        rating: 4.6,
        reviews: 114,
        duration: '90 min',
        price: 110.0,
        priceUnit: 'per session',
        imageUrl: 'assets/images/room.png',
        description:
            'Target chronic muscle tension and stress with our intensive Deep Tissue Therapy. This powerful massage uses focused pressure and slow strokes to reach deeper layers of muscle and fascia, breaking down knots and adhesions.\n\nOur experienced therapists use their hands, forearms, and elbows to apply sustained pressure, working through layers of muscle to release chronic tension. While the pressure is firm, the treatment is tailored to your comfort level.\n\nIdeal for athletes, those with chronic pain, or anyone dealing with persistent muscle tension. You may experience some soreness after the treatment, which is normal and indicates the release of deep tension.',
        included: [
            'Expert deep tissue therapist',
            'Intensive muscle work',
            'Hot towel application',
            'Stretching techniques',
            'Post-treatment consultation',
            'Relaxation time',
        ],
        benefits: [
            'Relieves chronic muscle tension',
            'Breaks down scar tissue',
            'Improves range of motion',
            'Reduces pain and stiffness',
            'Enhances athletic performance',
            'Promotes faster recovery',
            'Releases trigger points',
        ],
        therapistQualification:
            'Licensed Massage Therapist with specialization in deep tissue and sports massage',
        productsUsed:
            'Therapeutic massage oil, hot towels, essential oils for pain relief',
        contraindications: [
            'Not recommended if you have recent injuries or fractures',
            'Avoid if you have blood clotting disorders',
            'Not suitable during pregnancy',
            'Consult doctor if you have osteoporosis or severe arthritis',
        ],
        preTreatment: [
            'Arrive 15 minutes early for consultation',
            'Inform therapist of any injuries or pain points',
            'Stay hydrated before and after',
            'Avoid heavy meals 2 hours before',
        ],
        availableTimes: [
            '10:00 AM',
            '11:00 AM',
            '2:00 PM',
            '3:00 PM',
            '4:00 PM',
            '5:00 PM',
        ],
        gallery: ['assets/images/room.png', 'assets/images/beach.png'],
    },
    {
        id: 'sunset-wellness-package',
        name: 'Sunset Wellness Package',
        category: 'Wellness Packages',
        categoryColor: '#E76F51', // Orange
        rating: 5.0,
        reviews: 67,
        duration: '120 min',
        price: 180.0,
        priceUnit: 'per session',
        imageUrl: 'assets/images/beach.png',
        description:
            'Our most comprehensive wellness experience, the Sunset Wellness Package combines multiple treatments for complete rejuvenation. This luxurious 2-hour journey includes a full-body massage, hydrating facial, and guided meditation session overlooking the ocean.\n\nBegin with a relaxing full-body massage to release tension, followed by a nourishing facial treatment to restore your skin\'s radiance. The experience culminates with a guided meditation session on our ocean-view terrace, allowing you to connect with the natural beauty around you.\n\nThis package is perfect for special occasions, honeymoons, or simply treating yourself to the ultimate spa experience. Leave feeling completely renewed, balanced, and deeply relaxed.',
        included: [
            'Full-body massage (60 min)',
            'Hydrating facial treatment (45 min)',
            'Guided meditation session (15 min)',
            'Ocean-view relaxation area',
            'Herbal tea and light refreshments',
            'Complimentary spa amenities',
            'Extended relaxation time',
        ],
        benefits: [
            'Complete mind-body rejuvenation',
            'Reduces stress and anxiety',
            'Improves skin health and glow',
            'Enhances mental clarity',
            'Promotes deep relaxation',
            'Balances energy and mood',
            'Creates lasting sense of well-being',
        ],
        therapistQualification:
            'Team of certified therapists and meditation guide',
        productsUsed:
            'Premium organic oils, marine-based facial products, aromatherapy blends',
        contraindications: [
            'Not recommended during first trimester of pregnancy',
            'Consult if you have multiple health conditions',
            'Inform therapist of any allergies or sensitivities',
        ],
        preTreatment: [
            'Arrive 20 minutes early',
            'Avoid heavy meals 3 hours before',
            'Wear comfortable clothing',
            'Bring swimwear for relaxation area',
        ],
        availableTimes: ['10:00 AM', '2:00 PM', '4:00 PM'],
        gallery: [
            'assets/images/beach.png',
            'assets/images/breeze.png',
            'assets/images/garden.png',
        ],
    },
];

export async function seedSpaServices() {
    try {
        console.log('Starting spa services seeding...');
        const collectionRef = collection(db, 'spa_services');

        for (const item of SPA_SERVICES_DATA) {
            await setDoc(doc(collectionRef, item.id), {
                ...item,
                createdAt: Timestamp.now(),
                updatedAt: Timestamp.now(),
            });
            console.log(`✅ Seeded spa service: ${item.name}`);
        }
        console.log('✅ All spa services seeded successfully!');
        return { success: true, count: SPA_SERVICES_DATA.length };
    } catch (error) {
        console.error('❌ Error seeding spa services:', error);
        return { success: false, error };
    }
}
