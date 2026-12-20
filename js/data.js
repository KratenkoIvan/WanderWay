// Zoznam destinácií - každý objekt je jedno mesto.
// Karty na stránke destinations.html sa z neho generujú v js/destinations.js.
const destinations = [
    // Stredná Európa
    {
        id: "prague",
        city: "Prague",
        country: "Czech Republic",
        region: "central",
        image: "img/destinations/prague.webp",
        text: "Gothic towers, cosy pubs and the famous Charles Bridge."
    },
    {
        id: "bratislava",
        city: "Bratislava",
        country: "Slovakia",
        region: "central",
        image: "img/destinations/bratislava.webp",
        text: "A compact old town on the Danube, crowned by a white castle."
    },
    {
        id: "hallstatt",
        city: "Hallstatt",
        country: "Austria",
        region: "central",
        image: "img/destinations/hallstatt.webp",
        text: "A fairy-tale village between a calm lake and the Alps."
    },
    {
        id: "budapest",
        city: "Budapest",
        country: "Hungary",
        region: "central",
        image: "img/destinations/budapest.webp",
        text: "Thermal baths, ruin bars and a parliament glowing at night."
    },
    {
        id: "vienna",
        city: "Vienna",
        country: "Austria",
        region: "central",
        image: "img/destinations/vienna.webp",
        text: "Imperial palaces, coffee houses and classical music."
    },
    {
        id: "krakow",
        city: "Kraków",
        country: "Poland",
        region: "central",
        image: "img/destinations/krakow.webp",
        text: "A huge medieval square and the royal Wawel Castle."
    },
    {
        id: "salzburg",
        city: "Salzburg",
        country: "Austria",
        region: "central",
        image: "img/destinations/salzburg.webp",
        text: "Mozart's birthplace with baroque churches and a hilltop fortress."
    },
    {
        id: "berlin",
        city: "Berlin",
        country: "Germany",
        region: "central",
        image: "img/destinations/berlin.webp",
        text: "Street art, history and the iconic Brandenburg Gate."
    },

    // Západná Európa
    {
        id: "paris",
        city: "Paris",
        country: "France",
        region: "western",
        image: "img/destinations/paris.webp",
        text: "The city of light, art and the Eiffel Tower."
    },
    {
        id: "amsterdam",
        city: "Amsterdam",
        country: "Netherlands",
        region: "western",
        image: "img/destinations/amsterdam.webp",
        text: "Canals, bicycles and narrow gabled houses."
    },
    {
        id: "bruges",
        city: "Bruges",
        country: "Belgium",
        region: "western",
        image: "img/destinations/bruges.webp",
        text: "Cobbled lanes, quiet canals and Belgian chocolate."
    },
    {
        id: "london",
        city: "London",
        country: "United Kingdom",
        region: "western",
        image: "img/destinations/london.webp",
        text: "Big Ben, red buses and world-class museums."
    },
    {
        id: "edinburgh",
        city: "Edinburgh",
        country: "United Kingdom",
        region: "western",
        image: "img/destinations/edinburgh.webp",
        text: "A castle on a volcanic rock above a historic old town."
    },
    {
        id: "dublin",
        city: "Dublin",
        country: "Ireland",
        region: "western",
        image: "img/destinations/dublin.webp",
        text: "Lively pubs, literary history and colourful doors."
    },
    {
        id: "zurich",
        city: "Zurich",
        country: "Switzerland",
        region: "western",
        image: "img/destinations/zurich.webp",
        text: "A clean lakeside city with mountains on the horizon."
    },
    {
        id: "luxembourg",
        city: "Luxembourg",
        country: "Luxembourg",
        region: "western",
        image: "img/destinations/luxembourg.webp",
        text: "A tiny capital built on cliffs and green valleys."
    },

    // Južná Európa
    {
        id: "santorini",
        city: "Santorini",
        country: "Greece",
        region: "southern",
        image: "img/destinations/santorini.webp",
        text: "White villages, blue domes and the best sunsets in Europe."
    },
    {
        id: "rome",
        city: "Rome",
        country: "Italy",
        region: "southern",
        image: "img/destinations/rome.webp",
        text: "Ancient ruins, piazzas and the best pasta of your life."
    },
    {
        id: "barcelona",
        city: "Barcelona",
        country: "Spain",
        region: "southern",
        image: "img/destinations/barcelona.webp",
        text: "Gaudí's architecture, beaches and late-night tapas."
    },
    {
        id: "venice",
        city: "Venice",
        country: "Italy",
        region: "southern",
        image: "img/destinations/venice.webp",
        text: "A city of canals, gondolas and hidden bridges."
    },
    {
        id: "florence",
        city: "Florence",
        country: "Italy",
        region: "southern",
        image: "img/destinations/florence.webp",
        text: "The cradle of the Renaissance with a famous red dome."
    },
    {
        id: "lisbon",
        city: "Lisbon",
        country: "Portugal",
        region: "southern",
        image: "img/destinations/lisbon.webp",
        text: "Yellow trams, steep hills and fresh pastéis de nata."
    },
    {
        id: "dubrovnik",
        city: "Dubrovnik",
        country: "Croatia",
        region: "southern",
        image: "img/destinations/dubrovnik.webp",
        text: "Stone city walls rising straight out of the Adriatic Sea."
    },
    {
        id: "valletta",
        city: "Valletta",
        country: "Malta",
        region: "southern",
        image: "img/destinations/valletta.webp",
        text: "A golden fortress city full of baroque streets."
    },

    // Severná Európa
    {
        id: "copenhagen",
        city: "Copenhagen",
        country: "Denmark",
        region: "northern",
        image: "img/destinations/copenhagen.webp",
        text: "Colourful Nyhavn harbour and a relaxed cycling culture."
    },
    {
        id: "stockholm",
        city: "Stockholm",
        country: "Sweden",
        region: "northern",
        image: "img/destinations/stockholm.webp",
        text: "A capital spread over 14 islands."
    },
    {
        id: "oslo",
        city: "Oslo",
        country: "Norway",
        region: "northern",
        image: "img/destinations/oslo.webp",
        text: "Modern architecture between fjord and forest."
    },
    {
        id: "bergen",
        city: "Bergen",
        country: "Norway",
        region: "northern",
        image: "img/destinations/bergen.webp",
        text: "The gateway to the fjords with wooden harbour houses."
    },
    {
        id: "helsinki",
        city: "Helsinki",
        country: "Finland",
        region: "northern",
        image: "img/destinations/helsinki.webp",
        text: "Design, saunas and a white cathedral by the sea."
    },
    {
        id: "reykjavik",
        city: "Reykjavík",
        country: "Iceland",
        region: "northern",
        image: "img/destinations/reykjavik.webp",
        text: "A small capital close to geysers, glaciers and the northern lights."
    },
    {
        id: "tromso",
        city: "Tromsø",
        country: "Norway",
        region: "northern",
        image: "img/destinations/tromso.webp",
        text: "The best place in Europe to see the northern lights."
    },
    {
        id: "rovaniemi",
        city: "Rovaniemi",
        country: "Finland",
        region: "northern",
        image: "img/destinations/rovaniemi.webp",
        text: "Santa's hometown right on the Arctic Circle."
    },

    // Východná Európa
    {
        id: "tallinn",
        city: "Tallinn",
        country: "Estonia",
        region: "eastern",
        image: "img/destinations/tallinn.webp",
        text: "One of the best-preserved medieval towns in Europe."
    },
    {
        id: "riga",
        city: "Riga",
        country: "Latvia",
        region: "eastern",
        image: "img/destinations/riga.webp",
        text: "Art nouveau facades and a lively old town."
    },
    {
        id: "vilnius",
        city: "Vilnius",
        country: "Lithuania",
        region: "eastern",
        image: "img/destinations/vilnius.webp",
        text: "Baroque churches and a free-spirited artists' district."
    },
    {
        id: "ljubljana",
        city: "Ljubljana",
        country: "Slovenia",
        region: "eastern",
        image: "img/destinations/ljubljana.webp",
        text: "A green, car-free centre along a calm river."
    },
    {
        id: "bucharest",
        city: "Bucharest",
        country: "Romania",
        region: "eastern",
        image: "img/destinations/bucharest.webp",
        text: "Grand boulevards and one of the largest buildings in the world."
    },
    {
        id: "brasov",
        city: "Brașov",
        country: "Romania",
        region: "eastern",
        image: "img/destinations/brasov.webp",
        text: "A medieval town at the foot of the Carpathian Mountains."
    },
    {
        id: "sofia",
        city: "Sofia",
        country: "Bulgaria",
        region: "eastern",
        image: "img/destinations/sofia.webp",
        text: "Golden domes and a mountain right at the edge of the city."
    },
    {
        id: "belgrade",
        city: "Belgrade",
        country: "Serbia",
        region: "eastern",
        image: "img/destinations/belgrade.webp",
        text: "A fortress where two rivers meet and famous nightlife."
    },
];