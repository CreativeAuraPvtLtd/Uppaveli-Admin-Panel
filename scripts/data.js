
const beverages = [
    // APPERATIEF (50 ML)
    { name: "Martini Bianco", price: 650, category: "Apperatief", volume: "50ml", currency: "LKR" },
    { name: "Martini Rosso", price: 650, category: "Apperatief", volume: "50ml", currency: "LKR" },
    { name: "Martini Dry", price: 650, category: "Apperatief", volume: "50ml", currency: "LKR" },
    { name: "Ricard", price: 1900, category: "Apperatief", volume: "50ml", currency: "LKR" },
    { name: "Pernod", price: 1900, category: "Apperatief", volume: "50ml", currency: "LKR" },

    // SHERY & PORT (50 ML)
    { name: "Cockburns ruby", price: 1150, category: "Sherry & Port", volume: "50ml", currency: "LKR" },
    { name: "Cockburns tawny", price: 1150, category: "Sherry & Port", volume: "50ml", currency: "LKR" },

    // WHISKY (25 ML) - PREMIUM
    { name: "Glenlivert", price: 2800, category: "Whisky (Premium)", volume: "25ml", currency: "LKR" },
    { name: "Glenfiddish 12y", price: 2475, category: "Whisky (Premium)", volume: "25ml", currency: "LKR" },
    { name: "Aberfieldy", price: 2350, category: "Whisky (Premium)", volume: "25ml", currency: "LKR" },
    { name: "Monkey shoulder", price: 2200, category: "Whisky (Premium)", volume: "25ml", currency: "LKR" },
    { name: "Chivas regals", price: 2100, category: "Whisky (Premium)", volume: "25ml", currency: "LKR" },
    { name: "Markers Mark", price: 1790, category: "Whisky (Premium)", volume: "25ml", currency: "LKR" },

    // WHISKY (25 ML) - REGULAR
    { name: "Ballantines", price: 1300, category: "Whisky (Regular)", volume: "25ml", currency: "LKR" },
    { name: "JIM beam", price: 1150, category: "Whisky (Regular)", volume: "25ml", currency: "LKR" },
    { name: "Canadian club", price: 1200, category: "Whisky (Regular)", volume: "25ml", currency: "LKR" },
    { name: "Jameson", price: 1650, category: "Whisky (Regular)", volume: "25ml", currency: "LKR" },

    // GIN (25 ML)
    { name: "Beefeater", price: 1300, category: "Gin", volume: "25ml", currency: "LKR" },
    { name: "Bombay sapphire", price: 1250, category: "Gin", volume: "25ml", currency: "LKR" },
    { name: "Hendricks", price: 2150, category: "Gin", volume: "25ml", currency: "LKR" },

    // VODKA (25 ML)
    { name: "Sky vodka", price: 1050, category: "Vodka", volume: "25ml", currency: "LKR" },
    { name: "Absolut", price: 1300, category: "Vodka", volume: "25ml", currency: "LKR" },
    { name: "Gray goose", price: 1990, category: "Vodka", volume: "25ml", currency: "LKR" },
    { name: "Belvedere", price: 2650, category: "Vodka", volume: "25ml", currency: "LKR" },

    // RUM (25 ML)
    { name: "Bacardi black", price: 850, category: "Rum", volume: "25ml", currency: "LKR" },
    { name: "Havana club", price: 1250, category: "Rum", volume: "25ml", currency: "LKR" },
    { name: "Malibu", price: 1350, category: "Rum", volume: "25ml", currency: "LKR" },

    // BRANDY (25 ML)
    { name: "Hennassy VSOP", price: 4650, category: "Brandy", volume: "25ml", currency: "LKR" },
    { name: "Hennassy VS", price: 2790, category: "Brandy", volume: "25ml", currency: "LKR" },
    { name: "Remy martin VSOP", price: 3200, category: "Brandy", volume: "25ml", currency: "LKR" },
    { name: "Martell VS", price: 2400, category: "Brandy", volume: "25ml", currency: "LKR" },
    { name: "St remy VSOP", price: 1250, category: "Brandy", volume: "25ml", currency: "LKR" },

    // LIQUEURS (25 ML)
    { name: "Amarulla", price: 1300, category: "Liqueurs", volume: "25ml", currency: "LKR" },
    { name: "Triple sec", price: 1500, category: "Liqueurs", volume: "25ml", currency: "LKR" },
    { name: "Cointreau", price: 1790, category: "Liqueurs", volume: "25ml", currency: "LKR" },
    { name: "Amaretto", price: 1050, category: "Liqueurs", volume: "25ml", currency: "LKR" },
    { name: "Blue curacao", price: 1300, category: "Liqueurs", volume: "25ml", currency: "LKR" },
    { name: "Kahlua", price: 1300, category: "Liqueurs", volume: "25ml", currency: "LKR" },
    { name: "Creme de melon", price: 1300, category: "Liqueurs", volume: "25ml", currency: "LKR" },
    { name: "Peach liqueur", price: 1300, category: "Liqueurs", volume: "25ml", currency: "LKR" },
    { name: "Cherry brandy", price: 1050, category: "Liqueurs", volume: "25ml", currency: "LKR" },
    { name: "Crème de cassis", price: 990, category: "Liqueurs", volume: "25ml", currency: "LKR" },
    { name: "Creme de banana", price: 990, category: "Liqueurs", volume: "25ml", currency: "LKR" },

    // OTHER SPIRIT (25 ML)
    { name: "Grapa", price: 1050, category: "Other Spirit", volume: "25ml", currency: "LKR" },
    { name: "Tequila", price: 1050, category: "Other Spirit", volume: "25ml", currency: "LKR" },

    // SRI LANKAN ARRACK
    { name: "Old arrack", price: 750, category: "Sri Lankan Arrack", currency: "LKR" },
    { name: "Old reserve 34", price: 850, category: "Sri Lankan Arrack", currency: "LKR" },
    { name: "Old reserve 47", price: 1300, category: "Sri Lankan Arrack", currency: "LKR" },
    { name: "D D arrack", price: 750, category: "Sri Lankan Arrack", currency: "LKR" },
    { name: "Vat 9", price: 900, category: "Sri Lankan Arrack", currency: "LKR" },

    // LOCAL SPIRIT (50 ML)
    { name: "V & A gold premium", price: 1300, category: "Local Spirit", volume: "50ml", currency: "LKR" },
    { name: "Old keg", price: 900, category: "Local Spirit", volume: "50ml", currency: "LKR" },
    { name: "Rockland dry gin", price: 950, category: "Local Spirit", volume: "50ml", currency: "LKR" },
    { name: "Ascot gin", price: 950, category: "Local Spirit", volume: "50ml", currency: "LKR" },
    { name: "Ascot pink gin", price: 1000, category: "Local Spirit", volume: "50ml", currency: "LKR" },
    { name: "Rockland white rum", price: 950, category: "Local Spirit", volume: "50ml", currency: "LKR" },
    { name: "Rockland red rum", price: 950, category: "Local Spirit", volume: "50ml", currency: "LKR" },
    { name: "Eristoff vodka", price: 900, category: "Local Spirit", volume: "50ml", currency: "LKR" },
    { name: "Keroff vodka", price: 900, category: "Local Spirit", volume: "50ml", currency: "LKR" },
    { name: "Ritz brandy", price: 850, category: "Local Spirit", volume: "50ml", currency: "LKR" },
    { name: "Napoleon brandy", price: 900, category: "Local Spirit", volume: "50ml", currency: "LKR" },

    // BEERS
    { name: "Lion larger (Draught)", price: 950, category: "Beers", volume: "330ml", currency: "LKR" },
    { name: "Carlsberg pilsner (Canned)", price: 950, category: "Beers", volume: "330ml", currency: "LKR" },
    { name: "Lion larger (Canned)", price: 950, category: "Beers", volume: "330ml", currency: "LKR" },

    // INTERNATIONAL COCKTAILS
    { name: "Pinacolada", price: 1950, category: "International Cocktails", description: "White Rum / Coconut Milk / Pineapple Juice / Sugar Syrup", currency: "LKR" },
    { name: "Caipirinha", price: 1050, category: "International Cocktails", description: "White Rum / Lime Wedges / Brown Sugar / Crush Ice", currency: "LKR" },
    { name: "Margarita", price: 2520, category: "International Cocktails", description: "Tequila / Triple Sec / Lime Juice", currency: "LKR" },
    { name: "Blue Margarita", price: 2520, category: "International Cocktails", description: "Tequila / Blue Curacao / Lime Juice", currency: "LKR" },
    { name: "Blue Lagoon", price: 2490, category: "International Cocktails", description: "Vodka / Blue Curacao / Lime Juice / Sprite", currency: "LKR" },
    { name: "Tom Collins", price: 1750, category: "International Cocktails", description: "Gin / Lime Juice / Sugar Syrup / Soda", currency: "LKR" },
    { name: "Daiquiri", price: 1250, category: "International Cocktails", description: "White Rum / Lime Juice / Sugar Syrup", currency: "LKR" },
    { name: "Dry Martini", price: 1650, category: "International Cocktails", description: "Gin / Dry Vermouth / Olive in the drink", currency: "LKR" },
    { name: "Dirty Martini", price: 1650, category: "International Cocktails", description: "Gin / Dry Vermouth / Olive Brine / Olives", currency: "LKR" },
    { name: "Rob Roy", price: 1950, category: "International Cocktails", description: "Scotch Whisky / Sweet Vermouth / Angostura Bitter", currency: "LKR" },
    { name: "Sidecar", price: 2800, category: "International Cocktails", description: "Brandy / Cointreau / Lime Juice", currency: "LKR" },
    { name: "Manhattan", price: 3200, category: "International Cocktails", description: "Canadian Club / Sweet Vermouth", currency: "LKR" },
    { name: "Americano", price: 3550, category: "International Cocktails", description: "Campari / Sweet Vermouth", currency: "LKR" },
    { name: "Singapore Sling", price: 2100, category: "International Cocktails", description: "Gin / Cherry Brandy / Lime Juice / Grenadine Syrup", currency: "LKR" },
    { name: "Mojito Classic", price: 1450, category: "International Cocktails", description: "White Rum / Lime Wedges / Brown Sugar / Mint Leaves / Soda", currency: "LKR" },
    { name: "Sex On The Beach", price: 2650, category: "International Cocktails", description: "Vodka / Peach Schnapps / Cranberry Juice / Orange Juice", currency: "LKR" },
    { name: "Bull Frog", price: 5400, category: "International Cocktails", description: "Gin / Vodka / Tequila / White Rum / Blue Curacao / Red Bull", currency: "LKR" },
    { name: "Long Island Ice Tea", price: 4160, category: "International Cocktails", description: "Gin / Vodka / Tequila / White Rum / Coca Cola", currency: "LKR" },
    { name: "Pink Lady", price: 1650, category: "International Cocktails", description: "Gin / Lime Juice / Egg White / Sugar / Grenadine Syrup", currency: "LKR" },
    { name: "Bloody Mari", price: 4450, category: "International Cocktails", description: "Vodka / Tomato Juice / Lime Juice / Worcestershire Sauce / Tabasco Sauce / Salt and Pepper", currency: "LKR" },
    { name: "Blue Kamikaze", price: 1950, category: "International Cocktails", description: "Vodka / Blue Curacao / Lime Wedge", currency: "LKR" },
    { name: "Moscow Mule", price: 1300, category: "International Cocktails", description: "Vodka / Lime Juice / Ginger Beer", currency: "LKR" },
    { name: "Cosmopolitan", price: 2950, category: "International Cocktails", description: "Vodka / Triple Sec / Cranberry Juice / Lime Juice", currency: "LKR" },
    { name: "Mai Tai", price: 2800, category: "International Cocktails", description: "Red Rum / White Rum / Triple Sec / Amaretto / Orange Juice / Pineapple Juice / Lime Juice / Sugar Syrup", currency: "LKR" },
    { name: "Amaretto Sour", price: 2300, category: "International Cocktails", description: "Amaretto / Lime Juice / Egg White / Sugar Syrup", currency: "LKR" },

    // SHOOTERS
    { name: "B 52", price: 4750, category: "Shooters", description: "Kahlua / Baileys / Cointreau", currency: "LKR" },

    // SIGNATURE COCKTAILS
    { name: "Arrack Passion", price: 1190, category: "Signature Cocktails", description: "Arrack / Passion Juice / Lime / Sugar Syrup", currency: "LKR" },
    { name: "Spiced Arrack Elixir", price: 1050, category: "Signature Cocktails", description: "Arrack / Cardamom / Cinnamon / Cloves / Sugar / Lime Juice", currency: "LKR" },
    { name: "UP 2024", price: 3350, category: "Signature Cocktails", description: "Vodka / Apricot Brandy / Amarulla / Fresh Pineapple Juice", currency: "LKR" },
    { name: "Madam Sharm's Blush", price: 2650, category: "Signature Cocktails", description: "Vodka / Melon Liqueur / Passion Juice / Lime / Sugar Syrup", currency: "LKR" },
    { name: "Arrack Coffee", price: 2500, category: "Signature Cocktails", description: "Arrack / Coffee / Fresh Cream / Nutmeg", currency: "LKR" },
    { name: "Uppuveli Beach", price: 1650, category: "Signature Cocktails", description: "Vodka / Black Current Juice / Strawberry Puree / Lime Juice", currency: "LKR" },
    { name: "Crimson Larger", price: 1590, category: "Signature Cocktails", description: "Larger Beer / White Wine / Crush Water Melon", currency: "LKR" },
    { name: "DSK Beach Lovers", price: 1700, category: "Signature Cocktails", description: "White Rum / Banana Liqueur / Fresh Cream / Fresh Banana", currency: "LKR" },
    { name: "Sunney Brew", price: 11390, category: "Signature Cocktails", description: "Larger Beer / Sprite / Lime Juice / Grenadine Syrup / Sprite", currency: "LKR" }, // Price seems high, assuming typo in PDF (11390?) but keeping as is for now or checking. PDF says 11390.00.
    { name: "DSK Surprise", price: 1490, category: "Signature Cocktails", description: "White Rum / Fresh Pineapple Juice / Grenadine Syrup", currency: "LKR" },
    { name: "Spice Storm", price: 3300, category: "Signature Cocktails", description: "Arrack / Cointreau / Melon Liqueur / Tamarind / Green Chili", currency: "LKR" },
    { name: "Dark Jungle", price: 1550, category: "Signature Cocktails", description: "Gin / Peach Liqueur / Lime Wedge / Orange Wedge / Rosemary / Sugar", currency: "LKR" },
    { name: "Coco B Smash", price: 1650, category: "Signature Cocktails", description: "Gin / Coconut Cream / Caster Sugar / S & B Garden Basil / Cinnamon", currency: "LKR" },

    // MOCKTAILS
    { name: "Citrus Melon Spritzer", price: 990, category: "Mocktails", description: "Water Melon / Lime Wedges / Sprite", currency: "LKR" },
    { name: "Coconut Mint Cooler", price: 990, category: "Mocktails", description: "Coconut Flash / Coconut Water / Mint Leaves", currency: "LKR" },
    { name: "Shirley Temple", price: 990, category: "Mocktails", description: "Sprite / Ice Cubes / Grenadine Syrup", currency: "LKR" },
    { name: "Virgin Mojito", price: 990, category: "Mocktails", description: "Lime Wedges / Mint Leaves / Crush Ice / Sprite", currency: "LKR" },
    { name: "Virgin Colada", price: 990, category: "Mocktails", description: "Pineapple Juice / Coconut Milk / Sugar", currency: "LKR" },
    { name: "Berry Apple Float", price: 1150, category: "Mocktails", description: "Black Currant Juice / Apple Juice / Vanilla Ice Cream", currency: "LKR" },
    { name: "Cucumber Cooler", price: 990, category: "Mocktails", description: "Green Cucumber / Fresh Mint Leaves / Bee Honey / Soda", currency: "LKR" },
    { name: "Red Paradise Punch", price: 1050, category: "Mocktails", description: "Strawberry / Lime Juice / Grenadine Syrup / Sprite", currency: "LKR" },
    { name: "Sour Brown", price: 990, category: "Mocktails", description: "Tamarind Juice / Ginger / Honey / Sugar Syrup", currency: "LKR" },
    { name: "Pop Corn Tea", price: 990, category: "Mocktails", description: "Pop Corn Syrup / Fresh Milk / Cardamom", currency: "LKR" },

    // FRESH JUICES
    { name: "King Coconut", price: 690, category: "Fresh Juices", currency: "LKR" },
    { name: "Lime", price: 850, category: "Fresh Juices", currency: "LKR" },
    { name: "Lime Soda", price: 950, category: "Fresh Juices", currency: "LKR" },
    { name: "Mango (Seasonal)", price: 950, category: "Fresh Juices", currency: "LKR" },
    { name: "Papaya", price: 850, category: "Fresh Juices", currency: "LKR" },
    { name: "Pineapple", price: 850, category: "Fresh Juices", currency: "LKR" },
    { name: "Watermelon", price: 850, category: "Fresh Juices", currency: "LKR" },
    { name: "Passion Fruit Juice", price: 890, category: "Fresh Juices", currency: "LKR" },
    { name: "Banana", price: 890, category: "Fresh Juices", currency: "LKR" },
    { name: "Mixed Fruit", price: 950, category: "Fresh Juices", currency: "LKR" },
    { name: "Avocado with Ice Cream", price: 1100, category: "Fresh Juices", currency: "LKR" },

    // HOT DRINK
    { name: "Tea", price: 350, category: "Hot Drink", currency: "LKR" },
    { name: "Coffee", price: 310, category: "Hot Drink", currency: "LKR" },
    { name: "Hot Chocolate", price: 450, category: "Hot Drink", currency: "LKR" },
    { name: "Cappuccino", price: 950, category: "Hot Drink", currency: "LKR" },
    { name: "Coffee Latte", price: 950, category: "Hot Drink", currency: "LKR" },
    { name: "Espresso Single", price: 750, category: "Hot Drink", currency: "LKR" },
    { name: "Espresso Double", price: 950, category: "Hot Drink", currency: "LKR" },
    { name: "Caffee Americano", price: 750, category: "Hot Drink", currency: "LKR" },

    // COLD DRINK
    // Note: PDF content for Cold Drink names seems missing visually but Milk Shake is there. Assuming headers.

    // MILK SHAKE
    { name: "Vanilla", price: 1300, category: "Milk Shake", currency: "LKR" },
    { name: "Chocolate", price: 1300, category: "Milk Shake", currency: "LKR" },
    { name: "Strawberry", price: 1300, category: "Milk Shake", currency: "LKR" },
    { name: "Mango", price: 1300, category: "Milk Shake", currency: "LKR" },
    { name: "Banana", price: 1300, category: "Milk Shake", currency: "LKR" },

    // SMOOTHIES
    { name: "Mango", price: 1450, category: "Smoothies", currency: "LKR" },
    { name: "Banana", price: 1450, category: "Smoothies", currency: "LKR" },
    { name: "Watermelon", price: 1450, category: "Smoothies", currency: "LKR" },
    { name: "Pineapple", price: 1450, category: "Smoothies", currency: "LKR" },
    { name: "Papaya", price: 1450, category: "Smoothies", currency: "LKR" },

    // LASSIS
    { name: "Classic Lassie", price: 1150, category: "Lassis", currency: "LKR" },
    { name: "Mixed Fruit", price: 1150, category: "Lassis", currency: "LKR" },
    { name: "Strawberry", price: 1150, category: "Lassis", currency: "LKR" },
    { name: "Mango", price: 1400, category: "Lassis", currency: "LKR" },

    // FRAPPE
    { name: "Mango", price: 1100, category: "Frappe", currency: "LKR" },
    { name: "Pineapple", price: 1100, category: "Frappe", currency: "LKR" },
    { name: "Passion", price: 1100, category: "Frappe", currency: "LKR" },
    { name: "Coffee", price: 1100, category: "Frappe", currency: "LKR" }
];

const spaServices = [
    {
        "id": 1,
        "category_name": "FULL BODY MASSAGE",
        "services": [
            {
                "service_id": "fbm-1",
                "name": "Ocean Drift",
                "subtitle": "Aromatherapy Full Body Massage",
                "description": "Let soothing scents and gentle hands melt your stress away. This full-body massage utilizes natural essential oils to relax your muscles, calm your mind, and refresh your skin. A deeply relaxing experience that leaves you feeling light, recharged, and completely at ease.",
                "pricing": [
                    {
                        "duration": "60 Mins",
                        "price": 60.0,
                        "currency": "USD"
                    },
                    {
                        "duration": "90 Mins",
                        "price": 80.0,
                        "currency": "USD"
                    },
                    {
                        "duration": "120 Mins",
                        "price": 100.0,
                        "currency": "USD"
                    }
                ]
            },
            {
                "service_id": "fbm-2",
                "name": "Nordic Flow",
                "subtitle": "Swedish Massage",
                "description": "A classic full-body massage designed to ease muscle tension and melt away stress. Using a blend of long, flowing strokes, gentle kneading, and firm circular movements, this therapy works deep into tired muscles to leave you feeling both relaxed and reenergized. Ideal for releasing stiffness and restoring balance to body and mind.",
                "pricing": [
                    {
                        "duration": "60 Mins",
                        "price": 60.0,
                        "currency": "USD"
                    },
                    {
                        "duration": "90 Mins",
                        "price": 80.0,
                        "currency": "USD"
                    },
                    {
                        "duration": "120 Mins",
                        "price": 100.0,
                        "currency": "USD"
                    }
                ]
            },
            {
                "service_id": "fbm-3",
                "name": "Muscle Melt",
                "subtitle": "Deep Tissue Massage",
                "description": "This full-body massage targets deep layers of muscle and tension through focused acupressure, long, flowing strokes, and expert forearm techniques. Enhanced with aromatic essential oils, it helps release built-up stress, ease muscle stiffness, and restore energy flow. You'll leave feeling lighter, freer, and completely at ease.",
                "pricing": [
                    {
                        "duration": "60 Mins",
                        "price": 60.0,
                        "currency": "USD"
                    },
                    {
                        "duration": "90 Mins",
                        "price": 80.0,
                        "currency": "USD"
                    },
                    {
                        "duration": "120 Mins",
                        "price": 100.0,
                        "currency": "USD"
                    }
                ]
            },
            {
                "service_id": "fbm-4",
                "name": "Tranquil Trio - Massage Journey",
                "subtitle": "3 Signature Massages • 2 Hours Daily • 3 Days",
                "description": "Embark on a blissful 3-day ritual combining our most loved full-body massages Aromatherapy, Swedish, and Deep Tissue designed to relax, renew, and restore. Each day offers 2 hours of expertly crafted treatments, blending soothing strokes, healing oils, and deep tension release. Let your body surrender to stillness and your soul return to balance.",
                "pricing": [
                    {
                        "duration": "Per Person",
                        "price": 280.0,
                        "currency": "USD"
                    },
                    {
                        "duration": "Per Couple",
                        "price": 550.0,
                        "currency": "USD"
                    }
                ]
            }
        ]
    },
    {
        "id": 2,
        "category_name": "HEAD, NECK AND SHOULDER",
        "services": [
            {
                "service_id": "hns-1",
                "name": "Stress Away",
                "subtitle": "Tension Release Massage",
                "description": "A focused, powerful massage targeting the head, neck, shoulders, and back, where daily stress hides. Designed to ease tight muscles and melt away tension, this treatment brings quick relief and leaves you feeling light, calm, and recharged.",
                "pricing": [
                    {
                        "duration": "30 Mins",
                        "price": 40.0,
                        "currency": "USD"
                    },
                    {
                        "duration": "60 Mins",
                        "price": 50.0,
                        "currency": "USD"
                    }
                ]
            },
            {
                "service_id": "hns-2",
                "name": "Headspace Calm",
                "subtitle": "Head Massage",
                "description": "An excellent treatment for relieving stress, easing tension, and promoting deep relaxation. This massage focuses on the scalp, neck, and temples, using specially selected oils to support mental clarity, purification, and overall well-being. Ideal for headaches, sinus relief, and a peaceful mind.",
                "pricing": [
                    {
                        "duration": "30 Mins",
                        "price": 40.0,
                        "currency": "USD"
                    },
                    {
                        "duration": "60 Mins",
                        "price": 60.0,
                        "currency": "USD"
                    }
                ]
            },
            {
                "service_id": "hns-3",
                "name": "Back Bliss Ritual",
                "subtitle": "Bliss Full Back",
                "description": "Indulge in a luxurious back treatment that blends gentle exfoliation with a soothing back and shoulder massage. This rejuvenating experience softens and hydrates the skin while easing away built-up tension, leaving you relaxed, refreshed, and glowing from within.",
                "pricing": [
                    {
                        "duration": "30 Mins",
                        "price": 40.0,
                        "currency": "USD"
                    },
                    {
                        "duration": "60 Mins",
                        "price": 60.0,
                        "currency": "USD"
                    }
                ]
            }
        ]
    },
    {
        "id": 3,
        "category_name": "BODY WRAP",
        "services": [
            {
                "service_id": "bw-1",
                "name": "Herbal Honey Wrap",
                "subtitle": "Sri Lankan Ritual",
                "description": "An ultimate Sri Lankan ritual designed to nourish your skin and awaken your senses. This treatment uses pure honey- celebrated for its natural moisturizing and healing properties—to soften and hydrate the skin. Wrapped in warmth and comfort, the experience ends with a refreshing herbal body lotion, leaving your skin silky smooth and your body deeply renewed.",
                "pricing": [
                    {
                        "duration": "60 Mins",
                        "price": 50.0,
                        "currency": "USD"
                    }
                ]
            },
            {
                "service_id": "bw-2",
                "name": "Earth Embrace",
                "subtitle": "Moisturizing Cocoon Wrap",
                "description": "A deeply nourishing and detoxifying full-body treatment. A rich herbal blend infused with clay is gently applied to your skin and wrapped to draw out impurities while replenishing vital minerals. After a warm shower, a soothing body lotion is applied, leaving your skin refreshed, hydrated, and beautifully revitalized.",
                "pricing": [
                    {
                        "duration": "60 Mins",
                        "price": 50.0,
                        "currency": "USD"
                    }
                ]
            },
            {
                "service_id": "bw-3",
                "name": "Aloe Renewal Wrap",
                "subtitle": "Aloe Vera Wrap (special for sun Burn)",
                "description": "A gentle exfoliation treatment using soothing aloe vera to refresh and soften your skin. This scrub removes dead cells while calming and hydrating, leaving your skin smooth, radiant, and naturally revitalized.",
                "pricing": [
                    {
                        "duration": "60 Mins",
                        "price": 50.0,
                        "currency": "USD"
                    }
                ]
            }
        ]
    },
    {
        "id": 4,
        "category_name": "THENDRAL TOUCH POLISH",
        "services": [
            {
                "service_id": "ttp-1",
                "name": "Sea Glow Polish",
                "subtitle": "Revitalizing Ocean Glow",
                "description": "Refresh and awaken your skin with this invigorating treatment. A gentle exfoliation using sea salt and essential oils removes impurities and boosts circulation. After a warm shower, a hydrating body lotion is applied, leaving your skin silky smooth and glowing an ideal prep for a deeper, longer-lasting sun tan.",
                "pricing": [
                    {
                        "duration": "60 Mins",
                        "price": 50.0,
                        "currency": "USD"
                    }
                ]
            },
            {
                "service_id": "ttp-2",
                "name": "Herbal Harmony Buff",
                "subtitle": "Moisturizing Herbal Body Brush",
                "description": "A refreshing treatment where specially blended herbs combine with an exfoliating gel to cleanse and invigorate your skin. After a soothing shower, a gentle aromatic body lotion is applied to rehydrate and leave your skin soft, smooth, and beautifully refreshed.",
                "pricing": [
                    {
                        "duration": "60 Mins",
                        "price": 50.0,
                        "currency": "USD"
                    }
                ]
            },
            {
                "service_id": "ttp-3",
                "name": "Coconut Sandalwood Silk",
                "subtitle": "Sandalwood & Coconut Body Brush",
                "description": "Experience the natural cleansing and conditioning power of locally harvested coconut. This gentle body brushing exfoliates and softens your skin, promoting circulation and renewal. After a refreshing shower, a silky body lotion is applied, leaving your skin beautifully smooth and completely revitalized.",
                "pricing": [
                    {
                        "duration": "60 Mins",
                        "price": 50.0,
                        "currency": "USD"
                    }
                ]
            }
        ]
    },
    {
        "id": 5,
        "category_name": "SKIN BY THENDRAL",
        "services": [
            {
                "service_id": "sbt-1",
                "name": "Pure Radiance Facial",
                "subtitle": "Deep Cleansing Facial",
                "description": "Experience a thorough cleanse that revitalizes your skin and restores a healthy glow. Our skilled therapist gently massages your face to soothe and relax while drawing out impurities. The treatment finishes with personalized moisturizer tailored to nourish your skin's unique needs, leaving you refreshed and radiant.",
                "pricing": [
                    {
                        "duration": "60 Mins",
                        "price": 60.0,
                        "currency": "USD"
                    }
                ]
            },
            {
                "service_id": "sbt-2",
                "name": "Glow On The Go",
                "subtitle": "Quick Glow Facial",
                "description": "Perfect for a refreshing pick-me-up or an introduction to facial care. This express treatment includes gentle exfoliation, deep cleansing, hydration, and a soothing facial massage. Leaves your skin smooth, radiant, and glowing in no time.",
                "pricing": [
                    {
                        "duration": "30 Mins",
                        "price": 40.0,
                        "currency": "USD"
                    }
                ]
            },
            {
                "service_id": "sbt-3",
                "name": "Nature's Touch",
                "subtitle": "Natural Facial",
                "description": "Using 100% fresh, natural ingredients specially prepared for your skin, this revitalizing facial nourishes and moisturizes deeply. Experience the pure essence of nature as your skin is left feeling fresh, smooth, and beautifully radiant. A truly unmissable treat for natural glow and wellness.",
                "pricing": [
                    {
                        "duration": "60 Mins",
                        "price": 60.0,
                        "currency": "USD"
                    }
                ]
            }
        ]
    },
    {
        "id": 6,
        "category_name": "FOOTPRINTS OF CALM",
        "services": [
            {
                "service_id": "foc-1",
                "name": "Sole Harmony",
                "subtitle": "Reflexology (Feet Only)",
                "description": "Rebalance your inner harmony and soothe away tension with this therapeutic foot treatment. By stimulating reflex zones connected to your entire body, reflexology helps restore natural energy flow, uplift your senses, and promote deep relaxation. Your feet are the key to your inner well-being.",
                "pricing": [
                    {
                        "duration": "40 Mins",
                        "price": 50.0,
                        "currency": "USD"
                    }
                ]
            },
            {
                "service_id": "foc-2",
                "name": "Feet First Freshener",
                "subtitle": "Foot Refresher",
                "description": "A soothing treatment designed to detoxify, re-energize, and revive tired feet. Perfect after a long day, this quick refresh will leave your feet feeling light, relaxed, and ready to go.",
                "pricing": [
                    {
                        "duration": "30 Mins",
                        "price": 40.0,
                        "currency": "USD"
                    }
                ]
            },
            {
                "service_id": "foc-3",
                "name": "Thai Foot Revival",
                "subtitle": "Thai Foot & Leg Healer",
                "description": "This revitalizing treatment begins with an exfoliating scrub, followed by deep stretching and massage from toes to knees. Designed to stimulate blood and lymph circulation, it helps reduce swelling, ease fatigue, and leave your legs and feet feeling light, refreshed, and re-energized.",
                "pricing": [
                    {
                        "duration": "60 Mins",
                        "price": 60.0,
                        "currency": "USD"
                    }
                ]
            }
        ]
    }
];

module.exports = {
    beverages, spaServices, onsiteLocations: [
        // DINING
        {
            id: "sunset-terrace",
            name: "Sunset Terrace",
            type: "dining",
            description: "Enjoy a mix of Sri Lankan and International cuisine with a breathtaking view of the sunset.",
            cuisine: "Sri Lankan & International",
            hours: "7:00 AM - 10:00 PM",
            imageUrl: "assets/images/room.png", // Verify asset path or use placeholder
            location: "Main Building, 1st Floor",
            isFeatured: true
        },
        {
            id: "beach-grill",
            name: "Beach Grill",
            type: "dining",
            description: "Fresh seafood and BBQ served right on the beach.",
            cuisine: "Seafood & BBQ",
            hours: "12:00 PM - 11:00 PM",
            imageUrl: "assets/images/beach.png",
            location: "Beachfront",
            isFeatured: true
        },
        // FACILITIES
        {
            id: "beach-pool",
            name: "Beach Front Swimming Pool",
            type: "facility",
            description: "Large infinity pool overlooking the ocean.",
            hours: "7 AM - 9 PM (Everyday)",
            imageUrl: "assets/images/beach.png",
            icon: "pool", // Mapping to Icons.pool
            location: "Beachfront",
            isFeatured: true
        },
        {
            id: "gym",
            name: "GYM",
            type: "facility",
            description: "Fully equipped gym for all your fitness needs.",
            hours: "24 hrs (Everyday)",
            imageUrl: "assets/images/room.png",
            icon: "fitness_center", // Mapping to Icons.fitness_center
            location: "Main Building, Ground Floor",
            isFeatured: false
        },
        {
            id: "beach-club",
            name: "Beach Club",
            type: "facility",
            description: "Relax with drinks and music by the sea.",
            hours: "2 PM - 5 PM (Everyday)",
            imageUrl: "assets/images/breeze.png",
            icon: "local_bar",
            location: "Beachfront",
            isFeatured: true
        },
        {
            id: "kids-club",
            name: "Kids Club",
            type: "facility",
            description: "Fun and safe activities for children.",
            hours: "9 AM - 6 PM (Everyday)",
            imageUrl: "assets/images/garden.png",
            icon: "child_care",
            location: "Garden Wing",
            isFeatured: false
        },
        // Thendral Bliss Spa (as a location)
        {
            id: "thendral-bliss-spa",
            name: "Thendral Bliss Spa",
            type: "spa",
            description: "Rejuvenate your body and mind with our signature treatments.",
            hours: "9 AM - 8 PM",
            imageUrl: "assets/images/wellness.png",
            icon: "spa",
            location: "Garden Wing",
            isFeatured: true
        }
    ]
};
