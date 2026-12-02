var dsplay_config = {
    // config parameters
    locale: 'pt_br',
    orientation: window.innerHeight < window.innerWidth ? 'landscape' : 'portrait',
    // Android SDK version
    osVersion: 19,
    // DSPLAY App version code
    appVersion: 99,
};

// The `hotel-rates/1` answer of the DSPLAY player gateway (the player puts it in `media.result`): the media's rooms, its exchange card and the local weather.
var dsplay_media = {
    duration: 30000,
    result: {
        schema: 'hotel-rates/1',
        city: 'São José do Vale do Rio Preto',
        counterTitle: 'Atendimento a direita',
        rooms: [
            { name: 'Master Room', price: 'R$ 650,00', description: 'Cofre/Safe' },
            { name: 'Standard Rooms', price: 'R$ 380,00', description: 'Ar-condicionado/Air Conditioning' },
            { name: 'Luxury Suite', price: 'R$ 950,00', description: 'Café da manhã/Breakfast' },
            { name: 'Family Room', price: 'R$ 1.200,00', description: 'Piscina/Pool' },
            { name: 'Single Room', price: 'R$ 250,00', description: 'Wi-fi' },
        ],
        exchange: {
            title: 'Exchange Rates',
            base: 'BRL',
            baseName: 'Brazilian Real',
            rates: [
                { code: 'USD', name: 'US Dollar', value: 5.2, manual: false },
                { code: 'EUR', name: 'Euro', value: 6.2, manual: true },
            ],
        },
        weather: { tempC: 26, icon: 'c02d' },
    },
};

// What stays a template variable: the look and the files (the logo is optional).
var dsplay_template = {
    // Logo
    logo: 'https://ui-avatars.com/api/?name=Hotel&size=256&background=1a3c5e&color=fff&bold=true&format=png',
    // Global background
    background_color: "#282828",
    // Photos (up to ten: image_01 to image_10)
    image_01: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Hotel_Room_-_Embassy_Suites_by_Hilton_St._Paul_Downtown_%2831347597404%29.jpg/1280px-Hotel_Room_-_Embassy_Suites_by_Hilton_St._Paul_Downtown_%2831347597404%29.jpg",
    image_02: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Hotel_room_at_HRH_Tower_%28Las_Vegas%29.jpg",
    image_03: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Hotel-suite-living-room.jpg/1280px-Hotel-suite-living-room.jpg",
    //Cards and text colors
    primary_card_color: "#d8d4c9",
    primary_card_font_color: "#2a2220",
    secondary_card_color: "#587e91",
    secondary_card_font_color: "#FFFFFF",
    //Directional arrows [arrow_left: 1, arrow_right: 2, arrow_up: 3, arrow_down: 4,]
    arrow_direction: "right",
};
