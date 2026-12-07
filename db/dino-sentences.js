(function (global) {

    'use strict';

    global.ArcadeDB = global.ArcadeDB || {};

const SENTENCES_POOL = {
    1: [
        "The cat sat on the mat.",
        "I like to play ball.",
        "The sun is very hot.",
        "A green frog can hop.",
        "My dog likes to nap.",
        "We see a big red bus.",
        "The bird sang a song.",
        "I can run up the hill.",
        "Look at the bright moon.",
        "Ten fish swim in a pond.",
        "A red fox ran past us.",
        "The duck swims in the lake.",
        "My pet cat drinks warm milk.",
        "We love to read fun books.",
        "A tiny ant climbed the log.",
        "The cool wind blows the grass.",
        "Two brown bears sat by rocks.",
        "She picked a pink rose today.",
        "Our boat floats on calm water.",
        "A blue jay sits up high."
    ],
    2: [
        "Big dinosaurs eat green leaves.",
        "A small dog ran fast today.",
        "We can jump very high.",
        "Monkeys swing from tall trees.",
        "The baby dino found a berry.",
        "Rain falls on the jungle floor.",
        "Colorful parrots fly above us.",
        "A turtle hides inside its shell.",
        "Bears sleep during cold winter.",
        "Butterflies land on sweet flowers.",
        "Green frogs leap across mossy stones.",
        "Tall ferns shade the wet trail.",
        "A spotted lizard climbs the bark.",
        "Soft raindrops tap on wide leaves.",
        "Little crabs walk sideways on wet sand.",
        "Bright fireflies glow in the dark woods.",
        "Hungry squirrels gather acorns for fall.",
        "A playful otter slides down the bank.",
        "Striped tigers creep through thick grass.",
        "Young birds chirp loudly for their lunch."
    ],
    3: [
        "The blue bird flies in the sky.",
        "My friend has a red bicycle.",
        "They found a treasure chest.",
        "Camels walk across warm sand.",
        "The clever fox jumped over rocks.",
        "We packed water for our hike.",
        "Stars shine bright at midnight.",
        "A gentle breeze cooled the camp.",
        "The explorer drew a helpful map.",
        "Golden light filled the canyon.",
        "Tall cacti grow under the desert sun.",
        "Our lantern glowed inside the cozy tent.",
        "A sneaky coyote trotted past the ridge.",
        "We followed footprints along the dusty trail.",
        "Red cliffs towered above the winding river.",
        "The compass needle pointed toward the north.",
        "Warm campfires crackled under the clear sky.",
        "An eagle glided silently over the mesa.",
        "We spotted shiny quartz near the boulder.",
        "Cool shadows stretched across the sandy valley."
    ],
    4: [
        "Elephants have long trunks and big ears.",
        "Space rockets fly to the moon and stars.",
        "The ocean is full of colorful fish.",
        "Scientists study fossils from long ago.",
        "A rainbow appeared after the afternoon storm.",
        "Dolphins leap happily over ocean waves.",
        "Our class visited the natural history museum.",
        "Mountains rise high above the quiet valley.",
        "Courageous explorers sailed across wide seas.",
        "The library has stories about ancient worlds.",
        "Giant whales sing deep beneath the ocean surface.",
        "Snowy peaks glistened brightly in the morning sunlight.",
        "Careful researchers brushed dust off a dino bone.",
        "Coral reefs shelter tiny seahorses and bright crabs.",
        "A wooden bridge crossed the rushing mountain stream.",
        "Students sketched dinosaur skeletons inside the grand hall.",
        "Thick mist drifted slowly across the northern pines.",
        "Curious hikers discovered sparkling crystals inside a cave.",
        "Seagulls circled smoothly above the busy harbor boats.",
        "Ancient sea turtles swim miles to sandy beaches."
    ],
    5: [
        "The friendly T-Rex is looking for his dinner.",
        "A volcano erupted with bright orange lava.",
        "Pterodactyls soar above the giant tall trees.",
        "Every fossil tells an amazing story about Earth.",
        "Velociraptors raced swiftly across the dusty plains.",
        "Triceratops used three horns to protect its herd.",
        "Stegosaurus carried bony plates along its strong back.",
        "Brachiosaurus stretched its long neck to reach leaves.",
        "Prehistoric forests echoed with thunderous dinosaur footsteps.",
        "You have mastered every biome in the dinosaur world!",
        "Ankylosaurus swung its heavy tail club to stay safe.",
        "Glowing magma bubbled deep inside the towering volcano peak.",
        "Spinosaurus hunted giant fish along the warm prehistoric riverbanks.",
        "Billowing ash clouds drifted high above the rocky crater.",
        "Brave paleontologists uncovered massive footprints preserved in ancient stone.",
        "Diplodocus marched steadily through misty valleys with its giant herd.",
        "Fiery sparks danced across the twilight sky near Volcano Peak.",
        "Parasaurolophus honked through its curved crest to warn nearby friends.",
        "Rushing lava cooled into dark stone along the steep slope.",
        "Mighty dinosaurs ruled prehistoric valleys long before modern cities existed."
    ]
};

const GRADE_SENTENCES = {
    grade3: SENTENCES_POOL,
    grade4: {
        1: [
            "Plants use sunlight to make their own food.",
            "Every magnet has a north pole and a south pole.",
            "Water freezes into ice when it gets very cold.",
            "A habitat gives animals food, water, and shelter.",
            "Frogs begin their lives as tiny tadpoles.",
            "Roots pull water from the soil into the stem.",
            "Solar energy warms our oceans and land every day.",
            "Birds build sturdy nests high in leafy branches.",
            "Rocks slowly break down into sand and rich soil.",
            "Clean water helps every living creature survive."
        ],
        2: [
            "Producers, consumers, and decomposers form an ecosystem.",
            "Erosion slowly shapes valleys, canyons, and coastlines.",
            "Camouflage helps creatures blend into their surroundings.",
            "A simple circuit needs a battery, wires, and a bulb.",
            "Sound travels in waves through air, water, and solids.",
            "Clouds form when warm water vapor cools in the sky.",
            "Rainforests shelter thousands of unique plant species.",
            "Decomposers recycle fallen leaves into healthy soil.",
            "Rivers carry fresh water from mountains to the sea.",
            "Electric switches open and close a circuit loop."
        ],
        3: [
            "Metamorphic rocks change deep underground from heat and pressure.",
            "Pollinators like bees carry pollen from flower to flower.",
            "Solar panels convert bright sunlight into clean electricity.",
            "Herbivores eat plants, while carnivores eat other animals.",
            "Earthquakes happen when tectonic plates suddenly shift.",
            "Friction slows down moving objects when surfaces rub together.",
            "Glaciers carve wide valleys as they slide slowly downhill.",
            "Nocturnal owls hunt quietly under the dark night sky.",
            "Copper wires conduct electricity safely inside plastic coats.",
            "Volcanoes release melted rock called magma from deep below."
        ],
        4: [
            "Adaptations allow desert cactuses to store water for dry months.",
            "Fossil fuels formed over millions of years from ancient organisms.",
            "Gravity keeps the moon orbiting smoothly around planet Earth.",
            "Evaporation, condensation, and precipitation drive the water cycle.",
            "Wetlands filter pollution and protect towns from heavy floods.",
            "Optic nerves send light signals from our eyes to the brain.",
            "Ocean currents move warm water around our entire planet.",
            "Tree rings reveal how wet or dry each past year was.",
            "Seed pods travel by wind, water, or helpful animals.",
            "Thermometers measure how fast tiny particles are moving."
        ],
        5: [
            "Biologists classify living things by their shared traits and behaviors.",
            "Renewable wind turbines generate power without burning fossil fuels.",
            "Weathering breaks large boulders into smaller pebbles and sand.",
            "Migration helps birds travel thousands of miles to warmer climates.",
            "Earth's tilted axis creates spring, summer, autumn, and winter.",
            "Every species plays an important role in keeping nature balanced.",
            "Astronauts study how plants grow aboard the space station.",
            "Coral reefs protect coastlines and shelter colorful sea life.",
            "Conserving electricity reduces pollution and saves natural resources.",
            "Curious scientists test hypotheses with careful experiments."
        ]
    },
    grade5: {
        1: [
            "Primary sources include diaries, letters, and artifacts.",
            "Astronomers use powerful telescopes to study distant galaxies.",
            "A compass needle points north using Earth's magnetic field.",
            "The thirteen colonies grew along the Atlantic coast.",
            "Mars has iron-rich dust that makes it look red.",
            "Maps use scale bars and legends to show real distances.",
            "Early settlers built towns near rivers for fresh water.",
            "Earth completes one full rotation every twenty-four hours.",
            "Latitude and longitude help us locate any spot on Earth.",
            "Historians ask questions about how communities changed."
        ],
        2: [
            "The Constitution divides government into three equal branches.",
            "Mercury, Venus, Earth, and Mars are rocky inner planets.",
            "Explorers used astrolabes and stars to navigate open oceans.",
            "Congress writes laws, while courts interpret what they mean.",
            "Jupiter is the largest planet in our entire solar system.",
            "Trade routes connected distant cities across continents.",
            "The executive branch carries out and enforces national laws.",
            "Saturn's bright rings contain billions of icy particles.",
            "Town halls gave colonists a voice in local decisions.",
            "Gravity pulls objects toward the center of large planets."
        ],
        3: [
            "The Bill of Rights protects freedom of speech and assembly.",
            "Photosynthesis turns carbon dioxide and water into sugar and oxygen.",
            "Pioneer families traveled westward in covered wagons along trails.",
            "Saturn's dazzling rings are made of ice crystals and rock.",
            "Inventions like the printing press spread ideas much faster.",
            "Citizens participate in democracy by voting and sharing ideas.",
            "Roots and stems transport water to every leaf on a tree.",
            "Transcontinental railroads linked eastern and western states.",
            "Balanced ecosystems depend on clean air, soil, and water.",
            "Checks and balances keep any one branch from having too much power."
        ],
        4: [
            "The Declaration of Independence stated that all people have equal rights.",
            "Comets are icy travelers that grow bright tails near the sun.",
            "Archaeologists carefully excavate ancient ruins to learn about history.",
            "Chemical reactions combine atoms to create brand-new substances.",
            "The Industrial Revolution replaced hand tools with steam-powered machines.",
            "Satellite imagery helps meteorologists track hurricanes across oceans.",
            "Inventors tested new telegraph wires to send messages across miles.",
            "Matter is conserved even when ice melts or water boils away.",
            "National parks preserve scenic canyons, forests, and wildlife.",
            "Astronomers measure vast space distances in light-years."
        ],
        5: [
            "Checking multiple credible sources helps historians verify important facts.",
            "Space probes have sent back close-up photos of icy moons and rings.",
            "The Preamble begins with the famous words: We the People.",
            "Gravity bends the paths of asteroids, moons, and spacecraft alike.",
            "Understanding chronology helps us see how past choices shape today.",
            "Curiosity and teamwork drive every great discovery in science and history.",
            "Electromagnets power electric motors, doorbells, and recycling cranes.",
            "Civic volunteers strengthen neighborhoods by solving shared problems.",
            "Telescopes in orbit capture clear images of newborn stars.",
            "Every generation builds on the knowledge of those who came before."
        ]
    }
};

    global.ArcadeDB.dinoSentences = GRADE_SENTENCES;

})(window);