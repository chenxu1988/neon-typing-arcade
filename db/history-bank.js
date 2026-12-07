(function (global) {
    'use strict';
    global.ArcadeDB = global.ArcadeDB || {};

    global.ArcadeDB.historyBank = [
        // --- GRADE 3: Continents, Oceans, Maps, Community & Landmarks ---
        {
            grade: 3, topic: 'geo',
            prompt: 'Which is the largest continent on Earth?',
            choices: ['Asia', 'Africa', 'Europe', 'South America'],
            answer: 'Asia',
            explain: 'Asia is the largest continent by both land area and population.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'Which ocean borders the coast of California?',
            choices: ['Pacific Ocean', 'Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean'],
            answer: 'Pacific Ocean',
            explain: 'The Pacific Ocean lies along the entire western coast of California.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'What tool on a map shows North, South, East, and West?',
            choices: ['Compass rose', 'Map scale', 'Equator', 'Time zone'],
            answer: 'Compass rose',
            explain: 'A compass rose displays cardinal directions (N, S, E, W) on a map.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'Which imaginary line divides Earth into Northern and Southern Hemispheres?',
            choices: ['Equator', 'Prime Meridian', 'Tropic line', 'Coastline'],
            answer: 'Equator',
            explain: 'The Equator wraps around the middle of Earth at 0 degrees latitude.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'Which continent is covered mostly by ice and has no countries?',
            choices: ['Antarctica', 'Australia', 'Europe', 'North America'],
            answer: 'Antarctica',
            explain: 'Antarctica is the icy southernmost continent used mainly for science.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'What part of a map explains what the symbols and colors mean?',
            choices: ['Map key (legend)', 'Compass rose', 'Latitude grid', 'Border line'],
            answer: 'Map key (legend)',
            explain: 'A map key or legend decodes icons, roads, and colors on a map.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'How many continents are there on Earth?',
            choices: ['7', '5', '6', '9'],
            answer: '7',
            explain: 'Earth has 7 continents: Africa, Antarctica, Asia, Australia, Europe, North America, and South America.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'Who is the elected leader of a city or town government?',
            choices: ['Mayor', 'Governor', 'President', 'Principal'],
            answer: 'Mayor',
            explain: 'A mayor leads city government, while a governor leads a state.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'Why do communities have laws and rules?',
            choices: ['To keep people safe and fair', 'To stop all games', 'To make traffic slower', 'To replace schools'],
            answer: 'To keep people safe and fair',
            explain: 'Laws protect citizens, solve conflicts fairly, and keep communities safe.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What is a good way for citizens to choose local leaders?',
            choices: ['Voting in an election', 'Drawing straws', 'Guessing ages', 'Flipping a coin'],
            answer: 'Voting in an election',
            explain: 'In a democracy, citizens vote to choose leaders and decide local issues.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'Which community worker puts out fires and rescues people?',
            choices: ['Firefighter', 'Librarian', 'Architect', 'Botanist'],
            answer: 'Firefighter',
            explain: 'Firefighters respond to fires, medical emergencies, and rescues.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Who lived in North America for thousands of years before European settlers arrived?',
            choices: ['Native Americans', 'Roman soldiers', 'Vikings only', 'Space explorers'],
            answer: 'Native Americans',
            explain: 'Indigenous Native American nations lived across North America long before Europeans.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which famous red bridge spans the bay in San Francisco, California?',
            choices: ['Golden Gate Bridge', 'Brooklyn Bridge', 'London Bridge', 'Hoover Bridge'],
            answer: 'Golden Gate Bridge',
            explain: 'The Golden Gate Bridge opened in 1937 as an iconic California landmark.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which national holiday honors Dr. Martin Luther King Jr. for equal rights?',
            choices: ['MLK Jr. Day', 'Labor Day', 'Flag Day', 'Arbor Day'],
            answer: 'MLK Jr. Day',
            explain: 'Martin Luther King Jr. Day honors his peaceful leadership for civil rights.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which bird is the national symbol of the United States?',
            choices: ['Bald eagle', 'Peregrine falcon', 'California condor', 'Great horned owl'],
            answer: 'Bald eagle',
            explain: 'The bald eagle was chosen as the national emblem of the United States in 1782.'
        },

        // --- GRADE 4: California Regions, Gold Rush, Missions & Statehood ---
        {
            grade: 4, topic: 'geo',
            prompt: 'What is the capital city of California?',
            choices: ['Sacramento', 'Los Angeles', 'San Diego', 'San Jose'],
            answer: 'Sacramento',
            explain: 'Sacramento has been the capital of California since 1854.'
        },
        {
            grade: 4, topic: 'geo',
            prompt: 'Which mountain range runs along eastern California?',
            choices: ['Sierra Nevada', 'Appalachian Mountains', 'Rocky Mountains', 'Andes Mountains'],
            answer: 'Sierra Nevada',
            explain: 'The Sierra Nevada stretches along eastern California and holds Lake Tahoe and Yosemite.'
        },
        {
            grade: 4, topic: 'geo',
            prompt: 'Which California region is famous for growing much of the nation’s fruits and vegetables?',
            choices: ['Central Valley', 'Mojave Desert', 'Cascade Range', 'Channel Islands'],
            answer: 'Central Valley',
            explain: 'California’s Central Valley has rich soil and warm weather ideal for farming.'
        },
        {
            grade: 4, topic: 'geo',
            prompt: 'Which desert in southeastern California is the hottest and lowest point in North America?',
            choices: ['Death Valley', 'Gobi Desert', 'Sahara Desert', 'Sonoran Plateau'],
            answer: 'Death Valley',
            explain: 'Death Valley’s Badwater Basin sits 282 feet below sea level.'
        },
        {
            grade: 4, topic: 'history',
            prompt: 'In what year was gold discovered at Sutter’s Mill, sparking the California Gold Rush?',
            choices: ['1848', '1776', '1906', '1812'],
            answer: '1848',
            explain: 'James Marshall found gold at Sutter’s Mill in January 1848.'
        },
        {
            grade: 4, topic: 'history',
            prompt: 'Why were Gold Rush miners who arrived in 1849 called "Forty-Niners"?',
            choices: ['They arrived in 1849', 'They dug 49 feet deep', 'They carried 49 pans', 'They stayed 49 days'],
            answer: 'They arrived in 1849',
            explain: 'Over 80,000 prospectors traveled to California in 1849 seeking gold.'
        },
        {
            grade: 4, topic: 'history',
            prompt: 'In what year did California officially become the 31st U.S. state?',
            choices: ['1850', '1789', '1865', '1914'],
            answer: '1850',
            explain: 'California joined the United States on September 9, 1850.'
        },
        {
            grade: 4, topic: 'history',
            prompt: 'How many Spanish missions were built along California’s coast between 1769 and 1823?',
            choices: ['21', '13', '50', '10'],
            answer: '21',
            explain: 'Spanish missionaries established 21 missions from San Diego to Sonoma.'
        },
        {
            grade: 4, topic: 'history',
            prompt: 'Which 1869 engineering project connected California to the eastern United States by rail?',
            choices: ['Transcontinental Railroad', 'Erie Canal', 'Route 66', 'Panama Canal'],
            answer: 'Transcontinental Railroad',
            explain: 'The Transcontinental Railroad cut coast-to-coast travel from months to under a week.'
        },
        {
            grade: 4, topic: 'history',
            prompt: 'Which large group of immigrant workers built much of the rugged Sierra Nevada railroad tunnels?',
            choices: ['Chinese workers', 'French sailors', 'Russian pilots', 'Egyptian masons'],
            answer: 'Chinese workers',
            explain: 'Thousands of Chinese laborers carved tunnels and laid track through the Sierra Nevada.'
        },
        {
            grade: 4, topic: 'history',
            prompt: 'What fast mail service used horse riders in relays between Missouri and California in 1860?',
            choices: ['Pony Express', 'Wells Telegraph', 'Stagecoach Line', 'Pacific Clipper'],
            answer: 'Pony Express',
            explain: 'The Pony Express carried mail across the West in about 10 days before the telegraph.'
        },
        {
            grade: 4, topic: 'civics',
            prompt: 'Who leads the executive branch of California’s state government?',
            choices: ['Governor', 'Mayor', 'Senator', 'Sheriff'],
            answer: 'Governor',
            explain: 'The Governor is the chief executive of California’s state government.'
        },
        {
            grade: 4, topic: 'civics',
            prompt: 'Where does the California State Legislature meet to pass state laws?',
            choices: ['State Capitol in Sacramento', 'City Hall in Fresno', 'Golden Gate Park', 'Port of Long Beach'],
            answer: 'State Capitol in Sacramento',
            explain: 'California’s Assembly and Senate meet inside the State Capitol in Sacramento.'
        },
        {
            grade: 4, topic: 'civics',
            prompt: 'Which animal appears on the California state flag?',
            choices: ['Grizzly bear', 'Mountain lion', 'Sea otter', 'Golden trout'],
            answer: 'Grizzly bear',
            explain: 'The California Bear Flag features a grizzly bear and a single red star.'
        },
        {
            grade: 4, topic: 'geo',
            prompt: 'Which major harbor in Southern California is one of the busiest container ports in the world?',
            choices: ['Port of Los Angeles', 'Port of Sacramento', 'Lake Tahoe', 'Mono Lake'],
            answer: 'Port of Los Angeles',
            explain: 'The Port of Los Angeles handles massive international shipping trade.'
        },

        // --- GRADE 5: US Geography, 3 Branches, Revolutionary War & Constitution ---
        {
            grade: 5, topic: 'geo',
            prompt: 'What is the capital city of the United States?',
            choices: ['Washington, D.C.', 'New York City', 'Philadelphia', 'Boston'],
            answer: 'Washington, D.C.',
            explain: 'Washington, D.C. is the federal capital, home to the White House and Congress.'
        },
        {
            grade: 5, topic: 'geo',
            prompt: 'Which river is the longest river system in the United States, flowing south to the Gulf of Mexico?',
            choices: ['Mississippi River', 'Colorado River', 'Hudson River', 'Columbia River'],
            answer: 'Mississippi River',
            explain: 'Together with the Missouri, the Mississippi forms North America’s largest river system.'
        },
        {
            grade: 5, topic: 'geo',
            prompt: 'How many states make up the United States of America?',
            choices: ['50', '48', '52', '13'],
            answer: '50',
            explain: 'There are 50 states, with Alaska and Hawaii added in 1959.'
        },
        {
            grade: 5, topic: 'geo',
            prompt: 'Which mountain range stretches along the eastern United States?',
            choices: ['Appalachian Mountains', 'Rocky Mountains', 'Sierra Nevada', 'Cascade Range'],
            answer: 'Appalachian Mountains',
            explain: 'The Appalachian Mountains run from Alabama northward into Canada.'
        },
        {
            grade: 5, topic: 'history',
            prompt: 'How many original colonies declared independence from Great Britain in 1776?',
            choices: ['13', '10', '21', '50'],
            answer: '13',
            explain: 'The 13 American colonies along the Atlantic coast formed the first United States.'
        },
        {
            grade: 5, topic: 'history',
            prompt: 'Who was the primary author of the Declaration of Independence?',
            choices: ['Thomas Jefferson', 'George Washington', 'Benjamin Franklin', 'Paul Revere'],
            answer: 'Thomas Jefferson',
            explain: 'Thomas Jefferson drafted the Declaration of Independence in June 1776.'
        },
        {
            grade: 5, topic: 'history',
            prompt: 'Who commanded the Continental Army during the Revolutionary War and became the first U.S. President?',
            choices: ['George Washington', 'John Adams', 'Abraham Lincoln', 'Alexander Hamilton'],
            answer: 'George Washington',
            explain: 'George Washington led the Continental Army to victory and served as first President.'
        },
        {
            grade: 5, topic: 'history',
            prompt: 'Why did American colonists protest British taxes like the Stamp Act and Tea Act?',
            choices: ['Taxation without representation', 'Too many holidays', 'Cold winter weather', 'New ocean maps'],
            answer: 'Taxation without representation',
            explain: 'Colonists had no elected representatives in the British Parliament that taxed them.'
        },
        {
            grade: 5, topic: 'history',
            prompt: 'What 1773 protest in Boston Harbor saw colonists dump British tea into the water?',
            choices: ['Boston Tea Party', 'Battle of Yorktown', 'Constitutional Dinner', 'Mayflower Compact'],
            answer: 'Boston Tea Party',
            explain: 'During the Boston Tea Party, protesters dumped 342 chests of tea to oppose the Tea Act.'
        },
        {
            grade: 5, topic: 'history',
            prompt: 'Which 1803 land deal doubled the size of the United States?',
            choices: ['Louisiana Purchase', 'Oregon Trail', 'Treaty of Ghent', 'Alaska Purchase'],
            answer: 'Louisiana Purchase',
            explain: 'President Thomas Jefferson bought the Louisiana Territory from France in 1803.'
        },
        {
            grade: 5, topic: 'civics',
            prompt: 'What is the supreme law of the United States?',
            choices: ['U.S. Constitution', 'Declaration of Rights', 'Federal Almanac', 'Mayflower Compact'],
            answer: 'U.S. Constitution',
            explain: 'Written in 1787, the U.S. Constitution establishes the rules and branches of government.'
        },
        {
            grade: 5, topic: 'civics',
            prompt: 'Which branch of the U.S. government makes federal laws?',
            choices: ['Legislative Branch (Congress)', 'Executive Branch', 'Judicial Branch', 'Postal Service'],
            answer: 'Legislative Branch (Congress)',
            explain: 'Congress (the Senate and House of Representatives) writes and passes federal laws.'
        },
        {
            grade: 5, topic: 'civics',
            prompt: 'Which branch of the U.S. government includes the Supreme Court and interprets laws?',
            choices: ['Judicial Branch', 'Executive Branch', 'Legislative Branch', 'Treasury Department'],
            answer: 'Judicial Branch',
            explain: 'The Judicial Branch interprets the Constitution and reviews whether laws are fair.'
        },
        {
            grade: 5, topic: 'civics',
            prompt: 'What are the first ten amendments to the U.S. Constitution called?',
            choices: ['Bill of Rights', 'Articles of Peace', 'Federalist Papers', 'Emancipation Act'],
            answer: 'Bill of Rights',
            explain: 'The Bill of Rights protects freedoms like speech, religion, and trial by jury.'
        },
        {
            grade: 5, topic: 'civics',
            prompt: 'Why does the U.S. government use a system of "checks and balances"?',
            choices: ['So no single branch gets too powerful', 'To count paper money faster', 'To shorten winter breaks', 'To elect mayors daily'],
            answer: 'So no single branch gets too powerful',
            explain: 'Checks and balances let each branch limit the others so power stays shared.'
        },

        // --- EXPANDED GRADE 3 (10 more -> 25 total) ---
        {
            grade: 3, topic: 'geo',
            prompt: 'Which continent is both a country and an island?',
            choices: ['Australia', 'Europe', 'South America', 'Africa'],
            answer: 'Australia',
            explain: 'Australia is the only continent that is also a single country.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What document lists a community’s or nation’s basic rules and rights?',
            choices: ['Constitution', 'Dictionary', 'Calendar', 'Receipt'],
            answer: 'Constitution',
            explain: 'A constitution sets out the core laws and rights of a government.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'How do cities pay for public parks, libraries, and roads?',
            choices: ['Taxes', 'Raffles', 'Library fines only', 'Treasure hunts'],
            answer: 'Taxes',
            explain: 'Citizens pay taxes so local governments can fund schools, parks, and roads.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What is a volunteer?',
            choices: ['Someone who helps without pay', 'A paid mayor', 'A movie actor', 'A bus driver'],
            answer: 'Someone who helps without pay',
            explain: 'Volunteers freely give their time to improve their school or neighborhood.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'Which local place lets everyone borrow books and use computers for free?',
            choices: ['Public library', 'Grocery store', 'Post office', 'Train station'],
            answer: 'Public library',
            explain: 'Public libraries are community hubs funded by taxes for everyone to learn.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'What holiday in July celebrates the birthday of the United States?',
            choices: ['Independence Day (July 4)', 'Thanksgiving', 'Memorial Day', 'Veterans Day'],
            answer: 'Independence Day (July 4)',
            explain: 'July 4, 1776 is when the Declaration of Independence was adopted.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which famous statue in New York Harbor welcomes newcomers as a symbol of freedom?',
            choices: ['Statue of Liberty', 'Liberty Bell', 'Lincoln Memorial', 'Mount Rushmore'],
            answer: 'Statue of Liberty',
            explain: 'France gifted the Statue of Liberty to the United States in 1886.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'What monument in Washington, D.C. is a tall white obelisk honoring our first President?',
            choices: ['Washington Monument', 'Space Needle', 'Alamo', 'Gateway Arch'],
            answer: 'Washington Monument',
            explain: 'The Washington Monument honors George Washington, the first U.S. President.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Why did early Native American groups build different kinds of homes like pueblos or plank houses?',
            choices: ['They used materials from their local environment', 'They copied modern skyscrapers', 'They only lived on boats', 'They ordered bricks online'],
            answer: 'They used materials from their local environment',
            explain: 'Desert tribes used adobe clay, while forest tribes used cedar wood and bark.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which California landmark in Los Angeles is famous for giant tar-pit fossils of mammoths and saber-toothed cats?',
            choices: ['La Brea Tar Pits', 'Yosemite Valley', 'Alcatraz Island', 'Hearst Castle'],
            answer: 'La Brea Tar Pits',
            explain: 'The La Brea Tar Pits preserved Ice Age animal fossils right in Los Angeles.'
        },

        // --- EXPANDED GRADE 4 (10 more -> 25 total) ---
        {
            grade: 4, topic: 'geo',
            prompt: 'Which California national park is famous for giant granite cliffs like El Capitan and Half Dome?',
            choices: ['Yosemite National Park', 'Joshua Tree', 'Redwood Park', 'Channel Islands'],
            answer: 'Yosemite National Park',
            explain: 'Yosemite Valley in the Sierra Nevada was carved by ancient glaciers.'
        },
        {
            grade: 4, topic: 'geo',
            prompt: 'Which tall trees along Northern California’s misty coast are the tallest living trees on Earth?',
            choices: ['Coast redwoods', 'Joshua trees', 'Palm trees', 'Saguaro cactuses'],
            answer: 'Coast redwoods',
            explain: 'Coast redwoods in Northern California can grow over 350 feet tall.'
        },
        {
            grade: 4, topic: 'geo',
            prompt: 'Which river forms much of California’s southeastern border with Arizona?',
            choices: ['Colorado River', 'Sacramento River', 'Mississippi River', 'Rio Grande'],
            answer: 'Colorado River',
            explain: 'The Colorado River supplies water to Southern California farms and cities.'
        },
        {
            grade: 4, topic: 'geo',
            prompt: 'What natural hazard happens when rock plates shift along California’s San Andreas Fault?',
            choices: ['Earthquakes', 'Hurricanes', 'Blizzards', 'Tornadoes'],
            answer: 'Earthquakes',
            explain: 'California sits along tectonic plate boundaries where faults cause earthquakes.'
        },
        {
            grade: 4, topic: 'history',
            prompt: 'What were the large cattle ranches in Mexican-era California called?',
            choices: ['Ranchos', 'Plantations', 'Factories', 'Subways'],
            answer: 'Ranchos',
            explain: 'Californio families raised cattle for hides and tallow on huge ranchos.'
        },
        {
            grade: 4, topic: 'history',
            prompt: 'Who became famous during the Gold Rush for selling durable canvas pants to miners?',
            choices: ['Levi Strauss', 'John Sutter', 'James Marshall', 'Juan Cabrillo'],
            answer: 'Levi Strauss',
            explain: 'Levi Strauss partnered with Jacob Davis to invent riveted blue jeans in California.'
        },
        {
            grade: 4, topic: 'history',
            prompt: 'What 1913 engineering project brought mountain water over 200 miles to help Los Angeles grow?',
            choices: ['Los Angeles Aqueduct', 'Golden Gate Bridge', 'Hoover Dam', 'BART Tunnel'],
            answer: 'Los Angeles Aqueduct',
            explain: 'The Los Angeles Aqueduct carried water from the Owens Valley into Los Angeles.'
        },
        {
            grade: 4, topic: 'civics',
            prompt: 'How many houses make up the California State Legislature?',
            choices: ['Two (Assembly and Senate)', 'One (Council)', 'Three (Courts)', 'Four (Districts)'],
            answer: 'Two (Assembly and Senate)',
            explain: 'California’s Legislature has an 80-member Assembly and a 40-member Senate.'
        },
        {
            grade: 4, topic: 'civics',
            prompt: 'What is the highest court in California’s state judicial branch?',
            choices: ['California Supreme Court', 'County Traffic Court', 'City Council', 'School Board'],
            answer: 'California Supreme Court',
            explain: 'The California Supreme Court makes final decisions on California state laws.'
        },
        {
            grade: 4, topic: 'civics',
            prompt: 'What official motto of California means "I have found it!" in Greek?',
            choices: ['Eureka', 'Excelsior', 'Liberty', 'Aloha'],
            answer: 'Eureka',
            explain: 'California adopted "Eureka" after the 1848 Gold Rush discovery.'
        },

        // --- EXPANDED GRADE 5 (10 more -> 25 total) ---
        {
            grade: 5, topic: 'geo',
            prompt: 'Which five huge freshwater lakes lie along the northern border of the United States?',
            choices: ['Great Lakes', 'Finger Lakes', 'Salt Lakes', 'Ozark Lakes'],
            answer: 'Great Lakes',
            explain: 'HOMES: Huron, Ontario, Michigan, Erie, and Superior form the Great Lakes.'
        },
        {
            grade: 5, topic: 'geo',
            prompt: 'Which U.S. state is a chain of volcanic islands in the Pacific Ocean?',
            choices: ['Hawaii', 'Alaska', 'Florida', 'Maine'],
            answer: 'Hawaii',
            explain: 'Hawaii became the 50th state in 1959 and lies in the central Pacific Ocean.'
        },
        {
            grade: 5, topic: 'geo',
            prompt: 'Which U.S. state is the largest by land area, located northwest of Canada?',
            choices: ['Alaska', 'Texas', 'California', 'Montana'],
            answer: 'Alaska',
            explain: 'Alaska is more than twice the size of Texas.'
        },
        {
            grade: 5, topic: 'geo',
            prompt: 'Which line of longitude at 0 degrees passes through Greenwich, England?',
            choices: ['Prime Meridian', 'Equator', 'Tropic of Cancer', 'Arctic Circle'],
            answer: 'Prime Meridian',
            explain: 'The Prime Meridian divides Earth into Eastern and Western Hemispheres.'
        },
        {
            grade: 5, topic: 'history',
            prompt: 'Which 1775 battles in Massachusetts marked the first shots of the American Revolution?',
            choices: ['Lexington and Concord', 'Gettysburg and Vicksburg', 'Yorktown and Saratoga', 'Bunker Hill and Trenton'],
            answer: 'Lexington and Concord',
            explain: 'Fighting at Lexington and Concord began the Revolutionary War in April 1775.'
        },
        {
            grade: 5, topic: 'history',
            prompt: 'Which 1620 agreement signed aboard a ship set up self-government for the Pilgrims?',
            choices: ['Mayflower Compact', 'Magna Carta', 'Treaty of Paris', 'Olive Branch Petition'],
            answer: 'Mayflower Compact',
            explain: 'Pilgrims signed the Mayflower Compact to agree on fair laws for Plymouth Colony.'
        },
        {
            grade: 5, topic: 'history',
            prompt: 'Which 1781 battle ended major fighting in the American Revolutionary War?',
            choices: ['Battle of Yorktown', 'Battle of Bunker Hill', 'Battle of Valley Forge', 'Battle of Fort Sumter'],
            answer: 'Battle of Yorktown',
            explain: 'With French help, Washington surrounded British forces at Yorktown in 1781.'
        },
        {
            grade: 5, topic: 'civics',
            prompt: 'Who leads the Executive Branch of the United States government?',
            choices: ['The President', 'The Chief Justice', 'The Speaker of the House', 'A State Governor'],
            answer: 'The President',
            explain: 'The President enforces federal laws and serves as Commander in Chief.'
        },
        {
            grade: 5, topic: 'civics',
            prompt: 'How many U.S. Senators represent each state regardless of population?',
            choices: ['2', '4', '10', '50'],
            answer: '2',
            explain: 'Every state elects 2 Senators, making 100 total Senators in the U.S. Senate.'
        },
        {
            grade: 5, topic: 'civics',
            prompt: 'What power lets the President reject a bill passed by Congress?',
            choices: ['Veto', 'Pardon', 'Audit', 'Census'],
            answer: 'Veto',
            explain: 'A presidential veto sends a bill back to Congress, which can override it with a 2/3 vote.'
        },

        // --- EXPANDED GRADE 3 BANK (95 more -> 120 total: 40 geo, 40 civics, 40 history) ---
        // Grade 3 Geo (+32)
        {
            grade: 3, topic: 'geo',
            prompt: 'How many oceans cover most of Earth?',
            choices: ['5', '3', '7', '10'],
            answer: '5',
            explain: 'Earth has 5 named oceans: Pacific, Atlantic, Indian, Southern, and Arctic.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'Which ocean is the largest and deepest on Earth?',
            choices: ['Pacific Ocean', 'Atlantic Ocean', 'Indian Ocean', 'Southern Ocean'],
            answer: 'Pacific Ocean',
            explain: 'The Pacific Ocean covers about one-third of Earth’s surface and holds the Mariana Trench.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'Which ocean lies along the east coast of the United States?',
            choices: ['Atlantic Ocean', 'Pacific Ocean', 'Indian Ocean', 'Arctic Ocean'],
            answer: 'Atlantic Ocean',
            explain: 'The Atlantic Ocean separates North America from Europe and Africa.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'Which ocean is the smallest and coldest, surrounding the North Pole?',
            choices: ['Arctic Ocean', 'Indian Ocean', 'Atlantic Ocean', 'Pacific Ocean'],
            answer: 'Arctic Ocean',
            explain: 'The Arctic Ocean surrounds the North Pole and is covered with sea ice much of the year.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'Which continent is the United States located on?',
            choices: ['North America', 'South America', 'Europe', 'Asia'],
            answer: 'North America',
            explain: 'The United States, Canada, and Mexico are the largest countries in North America.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'Which continent is famous for the Amazon Rainforest and Andes Mountains?',
            choices: ['South America', 'Africa', 'Europe', 'Australia'],
            answer: 'South America',
            explain: 'South America holds the Amazon Rainforest and the long Andes mountain range.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'Which continent is home to the Sahara Desert and the Nile River?',
            choices: ['Africa', 'Asia', 'South America', 'North America'],
            answer: 'Africa',
            explain: 'Africa is the second-largest continent and includes the Sahara Desert and Nile River.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'Which continent lies directly north of Africa across the Mediterranean Sea?',
            choices: ['Europe', 'Antarctica', 'Australia', 'South America'],
            answer: 'Europe',
            explain: 'Europe sits just north of Africa and west of Asia.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'What tool on a map helps you measure real distances between places?',
            choices: ['Map scale', 'Compass rose', 'Map title', 'Equator'],
            answer: 'Map scale',
            explain: 'A map scale compares inches or centimeters on the map to real miles or kilometers.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'Which imaginary line divides Earth into the Eastern and Western Hemispheres?',
            choices: ['Prime Meridian', 'Equator', 'Coastline', 'State border'],
            answer: 'Prime Meridian',
            explain: 'The Prime Meridian runs from the North Pole to the South Pole at 0 degrees longitude.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'What are the four intermediate directions on a compass rose?',
            choices: ['Northeast, Southeast, Southwest, Northwest', 'Up, Down, Left, Right', 'North, South, East, West', 'Top, Bottom, Front, Back'],
            answer: 'Northeast, Southeast, Southwest, Northwest',
            explain: 'Intermediate directions sit halfway between the four cardinal directions.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'What is a globe?',
            choices: ['A round, 3D model of Earth', 'A flat paper street map', 'A weather thermometer', 'A telescope lens'],
            answer: 'A round, 3D model of Earth',
            explain: 'A globe shows Earth’s true round shape without stretching the continents.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'Which two hemispheres is California located in?',
            choices: ['Northern and Western Hemispheres', 'Southern and Eastern Hemispheres', 'Northern and Eastern Hemispheres', 'Southern and Western Hemispheres'],
            answer: 'Northern and Western Hemispheres',
            explain: 'California lies north of the Equator and west of the Prime Meridian.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'What landform is a piece of land completely surrounded by water?',
            choices: ['Island', 'Peninsula', 'Valley', 'Plateau'],
            answer: 'Island',
            explain: 'An island, such as Catalina Island off California, has water on all sides.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'What landform is surrounded by water on three sides, like Florida or Baja California?',
            choices: ['Peninsula', 'Island', 'Canyon', 'Desert'],
            answer: 'Peninsula',
            explain: 'A peninsula juts out into water while staying connected to the mainland on one side.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'What do we call a low area of land between hills or mountains?',
            choices: ['Valley', 'Plateau', 'Island', 'Peak'],
            answer: 'Valley',
            explain: 'Valleys are lower stretches of land often carved by rivers or glaciers.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'What landform is a deep, narrow valley with steep rocky sides carved by a river?',
            choices: ['Canyon', 'Plain', 'Peninsula', 'Delta'],
            answer: 'Canyon',
            explain: 'Rivers slowly erode rock over millions of years to carve steep canyons.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'What is a dry region that gets very little rainfall each year?',
            choices: ['Desert', 'Rainforest', 'Marsh', 'Glacier'],
            answer: 'Desert',
            explain: 'Deserts receive very little rain and have plants and animals adapted to dry weather.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'What landform is a wide, mostly flat area of land with few hills?',
            choices: ['Plain', 'Canyon', 'Volcano', 'Archipelago'],
            answer: 'Plain',
            explain: 'Plains are broad, flat lands often used for farming and grazing.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'What landform is a high, flat-topped area of land that rises steeply above nearby land?',
            choices: ['Plateau', 'Valley', 'Island', 'Bay'],
            answer: 'Plateau',
            explain: 'A plateau is elevated like a mountain but has a mostly flat top.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'What is a body of water completely surrounded by land?',
            choices: ['Lake', 'Ocean', 'Gulf', 'Strait'],
            answer: 'Lake',
            explain: 'Lakes like Lake Tahoe are inland bodies of water surrounded by land.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'What is a large natural stream of water that flows toward an ocean or lake?',
            choices: ['River', 'Plateau', 'Peninsula', 'Glacier'],
            answer: 'River',
            explain: 'Rivers carry fresh water downhill from mountains and springs toward larger bodies of water.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'What is the area where land meets an ocean or sea called?',
            choices: ['Coast', 'Canyon', 'Basin', 'Tundra'],
            answer: 'Coast',
            explain: 'California has more than 800 miles of Pacific coast.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'In which direction does the sun appear to rise each morning?',
            choices: ['East', 'West', 'North', 'South'],
            answer: 'East',
            explain: 'Because Earth spins eastward, the sun appears to rise in the east and set in the west.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'Which two countries share a land border with the United States?',
            choices: ['Canada and Mexico', 'Brazil and Spain', 'France and Japan', 'China and India'],
            answer: 'Canada and Mexico',
            explain: 'Canada borders the northern United States and Mexico borders the southern United States.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'Which country lies directly south of California?',
            choices: ['Mexico', 'Canada', 'Brazil', 'Peru'],
            answer: 'Mexico',
            explain: 'California shares its southern border with the Mexican state of Baja California.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'Which U.S. state lies directly north of California?',
            choices: ['Oregon', 'Texas', 'Florida', 'Colorado'],
            answer: 'Oregon',
            explain: 'Oregon borders California to the north, while Nevada and Arizona lie to the east.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'Which city in Southern California has the largest population in the state?',
            choices: ['Los Angeles', 'Sacramento', 'Fresno', 'Monterey'],
            answer: 'Los Angeles',
            explain: 'Los Angeles is the largest city in California and the second-largest city in the United States.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'Which mountain range rises just north and east of Los Angeles?',
            choices: ['San Gabriel Mountains', 'Appalachian Mountains', 'Rocky Mountains', 'Alps'],
            answer: 'San Gabriel Mountains',
            explain: 'The San Gabriel Mountains form the dramatic skyline behind Los Angeles.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'Which desert region lies east of Los Angeles in Southern California?',
            choices: ['Mojave Desert', 'Sahara Desert', 'Gobi Desert', 'Atacama Desert'],
            answer: 'Mojave Desert',
            explain: 'The Mojave Desert stretches across southeastern California and is home to Joshua trees.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'What kind of map shows borders of countries, states, and cities?',
            choices: ['Political map', 'Weather map', 'Star chart', 'Subway ticket'],
            answer: 'Political map',
            explain: 'Political maps highlight human-made boundaries, capitals, and major cities.'
        },
        {
            grade: 3, topic: 'geo',
            prompt: 'What kind of map shows natural landforms like mountains, rivers, and deserts?',
            choices: ['Physical map', 'Political map', 'Road sign', 'Calendar'],
            answer: 'Physical map',
            explain: 'Physical maps use colors and shading to show elevation, mountains, valleys, and water.'
        },

        // Grade 3 Civics (+32)
        {
            grade: 3, topic: 'civics',
            prompt: 'Who is the elected leader of the United States national government?',
            choices: ['President', 'Mayor', 'Governor', 'Sheriff'],
            answer: 'President',
            explain: 'Citizens across the country vote every four years to elect the U.S. President.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'Who is the elected leader of a state government like California?',
            choices: ['Governor', 'Mayor', 'President', 'Judge'],
            answer: 'Governor',
            explain: 'Each of the 50 U.S. states elects a governor to lead its state government.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What group of elected local leaders helps a mayor make laws for a city?',
            choices: ['City council', 'Supreme Court', 'Space agency', 'Sports league'],
            answer: 'City council',
            explain: 'City council members represent neighborhoods and vote on local laws and budgets.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'How is a law different from a classroom rule?',
            choices: ['Laws are made by government for everyone in a community', 'Laws only apply on weekends', 'Rules are written by the President', 'Laws are only for pets'],
            answer: 'Laws are made by government for everyone in a community',
            explain: 'Rules guide a home or school, while laws are official rules made by government for all citizens.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'Which community worker enforces laws and helps keep neighborhoods safe?',
            choices: ['Police officer', 'Baker', 'Painter', 'Musician'],
            answer: 'Police officer',
            explain: 'Police officers help protect people, direct traffic, and respond to emergencies.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'Which community helper gives emergency medical care in an ambulance?',
            choices: ['Paramedic', 'Librarian', 'Architect', 'Chef'],
            answer: 'Paramedic',
            explain: 'Paramedics and EMTs provide fast medical help and transport patients to hospitals.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'Which public service delivers letters and packages to homes across the nation?',
            choices: ['Postal service', 'Fire department', 'Park ranger service', 'Water district'],
            answer: 'Postal service',
            explain: 'The United States Postal Service delivers mail to every address in the country.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What is a citizen?',
            choices: ['An official member of a country with rights and duties', 'Any visitor on vacation', 'Only a government mayor', 'Someone who lives on an island'],
            answer: 'An official member of a country with rights and duties',
            explain: 'Citizens belong to a nation, enjoy protected rights, and share civic responsibilities.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'Which action is a responsibility of a good citizen?',
            choices: ['Following laws and respecting others', 'Ignoring traffic signs', 'Littering in public parks', 'Refusing to share public spaces'],
            answer: 'Following laws and respecting others',
            explain: 'Good citizens obey laws, treat others fairly, and help care for their community.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'Which of these is a basic right protected in the United States?',
            choices: ['Freedom of speech', 'Free movie tickets', 'Skipping traffic lights', 'Never paying taxes'],
            answer: 'Freedom of speech',
            explain: 'The U.S. Constitution protects freedom of speech so people can share ideas peacefully.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What does freedom of religion mean?',
            choices: ['People may practice any religion or no religion', 'Everyone must attend the same church', 'Only one holiday is allowed', 'Cities cannot have libraries'],
            answer: 'People may practice any religion or no religion',
            explain: 'Freedom of religion protects every person’s right to choose their own beliefs.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'At what age can U.S. citizens vote in elections?',
            choices: ['18 years old', '10 years old', '14 years old', '30 years old'],
            answer: '18 years old',
            explain: 'The 26th Amendment guarantees U.S. citizens the right to vote starting at age 18.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What is a ballot?',
            choices: ['A form used to cast a vote in an election', 'A type of city bus pass', 'A wooden courtroom hammer', 'A map of a neighborhood'],
            answer: 'A form used to cast a vote in an election',
            explain: 'Voters mark their choices on a paper or electronic ballot during an election.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'Why do voters use a secret ballot?',
            choices: ['So people can vote freely without pressure', 'Because pens run out of ink', 'So leaders can guess the winner', 'To keep elections secret forever'],
            answer: 'So people can vote freely without pressure',
            explain: 'A secret ballot protects privacy so no one can bully or force someone’s vote.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What does "majority rule" mean in a community vote?',
            choices: ['The choice with more than half the votes wins', 'Only the tallest person votes', 'The oldest leader picks the winner', 'Every tie goes to the mayor'],
            answer: 'The choice with more than half the votes wins',
            explain: 'Majority rule is a fair democratic way for groups to make decisions together.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What is a tax?',
            choices: ['Money citizens pay to government to fund public services', 'A prize won in a contest', 'A fine for returning a book late', 'A gift from a neighbor'],
            answer: 'Money citizens pay to government to fund public services',
            explain: 'Taxes pool community money to pay for schools, roads, parks, and emergency services.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'Which of these is a public service paid for by taxes?',
            choices: ['Public parks and fire stations', 'Private toy stores', 'Video game arcades', 'Movie theaters'],
            answer: 'Public parks and fire stations',
            explain: 'Local taxes fund shared services like parks, libraries, police, and fire stations.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What group makes important policies for local public schools?',
            choices: ['School board', 'Fire brigade', 'Baseball team', 'Travel agency'],
            answer: 'School board',
            explain: 'An elected school board oversees school budgets, calendars, and district policies.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What is a judge’s main job in a courtroom?',
            choices: ['To make sure trials are fair and follow the law', 'To write new city bus routes', 'To count election ballots', 'To build public parks'],
            answer: 'To make sure trials are fair and follow the law',
            explain: 'Judges listen to both sides and apply the law fairly in court.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What is a jury?',
            choices: ['A group of citizens who listen to facts and help decide a court case', 'A team of city firefighters', 'A club of neighborhood gardeners', 'A group of state mayors'],
            answer: 'A group of citizens who listen to facts and help decide a court case',
            explain: 'Serving on a jury is an important civic duty that helps keep trials fair.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What are the three levels of government in the United States?',
            choices: ['Local, state, and national', 'Morning, afternoon, and night', 'North, south, and central', 'Small, medium, and giant'],
            answer: 'Local, state, and national',
            explain: 'Local, state, and national governments each handle different community needs.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'Which level of government prints money and leads the nation’s military?',
            choices: ['National government', 'City government', 'School district', 'Neighborhood watch'],
            answer: 'National government',
            explain: 'Only the national (federal) government prints U.S. currency and commands the armed forces.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'Which level of government runs city parks, trash pickup, and local fire stations?',
            choices: ['Local government', 'National government', 'Foreign government', 'Supreme Court'],
            answer: 'Local government',
            explain: 'City and county governments take care of everyday neighborhood services.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'Which level of government issues driver’s licenses and runs state highways?',
            choices: ['State government', 'City library', 'Postal service', 'School council'],
            answer: 'State government',
            explain: 'State governments manage driver’s licenses, state parks, and state highway systems.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What does the Pledge of Allegiance promise?',
            choices: ['Loyalty to the United States and its flag', 'A new holiday every month', 'Free books for every student', 'Higher speed limits'],
            answer: 'Loyalty to the United States and its flag',
            explain: 'Reciting the Pledge of Allegiance expresses loyalty and respect for the nation.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What do the 50 stars on the United States flag represent?',
            choices: ['The 50 states', 'The 50 presidents', 'The 50 largest rivers', 'The 50 state capitals'],
            answer: 'The 50 states',
            explain: 'Each star on the blue field of the U.S. flag stands for one of the 50 states.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What do the 13 red and white stripes on the United States flag represent?',
            choices: ['The 13 original colonies', 'The 13 largest cities', 'The 13 oceans', 'The 13 branches of government'],
            answer: 'The 13 original colonies',
            explain: 'The 13 stripes honor the 13 original colonies that founded the United States.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What is the national anthem of the United States?',
            choices: ['The Star-Spangled Banner', 'Yankee Doodle', 'Home on the Range', 'Jingle Bells'],
            answer: 'The Star-Spangled Banner',
            explain: 'Francis Scott Key wrote the poem for "The Star-Spangled Banner" in 1814.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What does it mean to compromise when solving a disagreement?',
            choices: ['Both sides give up a little to reach a fair agreement', 'One person shouts the loudest', 'Everyone walks away angry', 'Nobody listens to ideas'],
            answer: 'Both sides give up a little to reach a fair agreement',
            explain: 'Compromise helps classmates, families, and lawmakers solve problems peacefully.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'How can third-grade students practice good citizenship at school?',
            choices: ['Helping classmates, following rules, and caring for shared spaces', 'Leaving trash on the playground', 'Interrupting speakers', 'Hiding library books'],
            answer: 'Helping classmates, following rules, and caring for shared spaces',
            explain: 'Students show good citizenship every day through kindness, honesty, and teamwork.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What is a petition?',
            choices: ['A written request signed by many people asking leaders for change', 'A map of state borders', 'A badge worn by a mayor', 'A trophy for volunteers'],
            answer: 'A written request signed by many people asking leaders for change',
            explain: 'Citizens can sign a petition to peacefully ask government leaders to fix a problem.'
        },
        {
            grade: 3, topic: 'civics',
            prompt: 'What is the name of the building in Washington, D.C. where the U.S. President lives and works?',
            choices: ['The White House', 'The Capitol Dome', 'City Hall', 'Independence Hall'],
            answer: 'The White House',
            explain: 'Every U.S. President since John Adams has lived and worked in the White House.'
        },

        // Grade 3 History (+31)
        {
            grade: 3, topic: 'history',
            prompt: 'Which Indigenous people originally lived in the Los Angeles Basin long before Spanish settlers arrived?',
            choices: ['Tongva (Gabrielino)', 'Iroquois', 'Inuit', 'Seminole'],
            answer: 'Tongva (Gabrielino)',
            explain: 'The Tongva (also known as Gabrielino) lived in villages across the Los Angeles Basin for thousands of years.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'What did the Tongva people call their dome-shaped homes made from willow poles and tule reeds?',
            choices: ['Kiiy', 'Igloo', 'Log cabin', 'Castle'],
            answer: 'Kiiy',
            explain: 'Tongva families built sturdy round homes called kiiy using local willow branches and marsh reeds.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'What staple food did California Indigenous peoples like the Tongva and Chumash gather from oak trees?',
            choices: ['Acorns', 'Bananas', 'Pineapples', 'Wheat'],
            answer: 'Acorns',
            explain: 'California Indigenous communities ground acorns into flour to make nutritious soups and breads.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which Indigenous people of coastal Southern California were renowned for building ocean plank canoes?',
            choices: ['Chumash', 'Cherokee', 'Pilgrims', 'Vikings'],
            answer: 'Chumash',
            explain: 'The Chumash lived along the Southern California coast and Channel Islands and excelled at seafaring and basketry.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'What seaworthy plank canoe did the Chumash build to paddle to the Channel Islands?',
            choices: ['Tomol', 'Galleon', 'Submarine', 'Raft'],
            answer: 'Tomol',
            explain: 'The Chumash sewed redwood planks together and sealed them with natural tar to craft swift tomols.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'In what year was the pueblo that grew into Los Angeles founded by 44 settlers?',
            choices: ['1781', '1492', '1920', '1865'],
            answer: '1781',
            explain: 'In 1781, a diverse group of 44 settlers (Los Pobladores) founded the pueblo of Los Angeles.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which historic street in downtown Los Angeles celebrates Mexican heritage near the city’s birthplace?',
            choices: ['Olvera Street', 'Wall Street', 'Bourbon Street', 'Lombard Street'],
            answer: 'Olvera Street',
            explain: 'Olvera Street is part of El Pueblo de Los Ángeles Historical Monument and preserves early city history.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Why did early settlers build the pueblo of Los Angeles beside the Los Angeles River?',
            choices: ['For fresh water for drinking and farming', 'For snow skiing', 'To mine diamonds', 'To build skyscrapers'],
            answer: 'For fresh water for drinking and farming',
            explain: 'Settlers dug irrigation canals called zanjas from the Los Angeles River to water crops and homes.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which major creative industry in Hollywood helped Los Angeles grow rapidly in the early 1900s?',
            choices: ['Moviemaking', 'Whaling', 'Coal mining', 'Shipbuilding only'],
            answer: 'Moviemaking',
            explain: 'Sunny weather and diverse scenery drew early film studios to Hollywood in the early 1900s.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'What famous landmark in Los Angeles is a historic Spanish-style train station opened in 1939?',
            choices: ['Union Station', 'Grand Central Pier', 'Space Needle', 'Alamo'],
            answer: 'Union Station',
            explain: 'Los Angeles Union Station opened in 1939 and still connects trains and transit across Southern California.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'What famous cracked bell in Philadelphia is an American symbol of liberty?',
            choices: ['Liberty Bell', 'Big Ben', 'School Bell', 'Golden Bell'],
            answer: 'Liberty Bell',
            explain: 'The Liberty Bell in Philadelphia bears an inscription proclaiming liberty throughout the land.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which mountain monument in South Dakota features the carved faces of four U.S. Presidents?',
            choices: ['Mount Rushmore', 'Mount Whitney', 'Mount Shasta', 'Half Dome'],
            answer: 'Mount Rushmore',
            explain: 'Mount Rushmore shows George Washington, Thomas Jefferson, Theodore Roosevelt, and Abraham Lincoln.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which national holiday in November honors everyone who has served in the U.S. military?',
            choices: ['Veterans Day', 'Labor Day', 'Arbor Day', 'Earth Day'],
            answer: 'Veterans Day',
            explain: 'Veterans Day is observed every November 11 to thank all military veterans.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which national holiday in May remembers soldiers who gave their lives serving the United States?',
            choices: ['Memorial Day', 'Presidents’ Day', 'Flag Day', 'Thanksgiving'],
            answer: 'Memorial Day',
            explain: 'Memorial Day honors the men and women who died while serving in the U.S. armed forces.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which holiday in February honors U.S. Presidents, especially George Washington and Abraham Lincoln?',
            choices: ['Presidents’ Day', 'Independence Day', 'Veterans Day', 'Labor Day'],
            answer: 'Presidents’ Day',
            explain: 'Presidents’ Day falls in February near the birthdays of Washington and Lincoln.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which national holiday in June celebrates the end of slavery in the United States?',
            choices: ['Juneteenth', 'Arbor Day', 'Flag Day', 'Groundhog Day'],
            answer: 'Juneteenth',
            explain: 'Juneteenth marks June 19, 1865, when enslaved people in Galveston, Texas learned they were free.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which national holiday in September honors the hard work of American workers?',
            choices: ['Labor Day', 'Memorial Day', 'MLK Jr. Day', 'New Year’s Day'],
            answer: 'Labor Day',
            explain: 'Labor Day celebrates the contributions and rights of workers across the United States.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which U.S. President led the nation during the Civil War and helped end slavery?',
            choices: ['Abraham Lincoln', 'John Adams', 'Theodore Roosevelt', 'John F. Kennedy'],
            answer: 'Abraham Lincoln',
            explain: 'Abraham Lincoln was the 16th President and issued the Emancipation Proclamation in 1863.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Who bravely guided enslaved people to freedom along the Underground Railroad?',
            choices: ['Harriet Tubman', 'Betsy Ross', 'Amelia Earhart', 'Clara Barton'],
            answer: 'Harriet Tubman',
            explain: 'Harriet Tubman escaped slavery and risked her life many times to lead others to freedom.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Whose refusal to give up her bus seat in 1955 sparked the Montgomery Bus Boycott?',
            choices: ['Rosa Parks', 'Sally Ride', 'Helen Keller', 'Susan B. Anthony'],
            answer: 'Rosa Parks',
            explain: 'Rosa Parks stood up against unfair segregation laws and became a hero of the Civil Rights Movement.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which California labor leader worked peacefully to win fair pay and safety for farmworkers?',
            choices: ['Cesar Chavez', 'John Sutter', 'Paul Revere', 'Henry Ford'],
            answer: 'Cesar Chavez',
            explain: 'Cesar Chavez used peaceful marches and boycotts to improve life for California farmworkers.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Who co-founded the United Farm Workers with Cesar Chavez and inspired the motto "Sí, se puede"?',
            choices: ['Dolores Huerta', 'Sacagawea', 'Eleanor Roosevelt', 'Jane Addams'],
            answer: 'Dolores Huerta',
            explain: 'Dolores Huerta is a California civil rights leader who championed farmworkers’ rights.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which American inventor created a practical electric light bulb and the phonograph?',
            choices: ['Thomas Edison', 'George Washington', 'Mark Twain', 'Neil Armstrong'],
            answer: 'Thomas Edison',
            explain: 'Thomas Edison held over 1,000 patents and helped bring electric lighting to homes and cities.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which two brothers flew the first powered airplane in 1903 at Kitty Hawk, North Carolina?',
            choices: ['The Wright brothers', 'The Lewis brothers', 'The Adams brothers', 'The Grimm brothers'],
            answer: 'The Wright brothers',
            explain: 'Orville and Wilbur Wright designed and flew the first controlled powered airplane.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which scientist and inventor developed hundreds of products from peanuts and sweet potatoes to help farmers?',
            choices: ['George Washington Carver', 'Alexander Graham Bell', 'Eli Whitney', 'Benjamin Banneker'],
            answer: 'George Washington Carver',
            explain: 'George Washington Carver taught crop rotation and created many new uses for Southern crops.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'Which American founder and inventor studied lightning and helped write the U.S. Constitution?',
            choices: ['Benjamin Franklin', 'Abraham Lincoln', 'Frederick Douglass', 'Ulysses S. Grant'],
            answer: 'Benjamin Franklin',
            explain: 'Benjamin Franklin invented bifocals and the lightning rod and helped start public libraries.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'What is a timeline?',
            choices: ['A chart showing events in the order they happened', 'A map of ocean currents', 'A list of classroom rules', 'A weather forecast'],
            answer: 'A chart showing events in the order they happened',
            explain: 'Timelines help historians see when events happened and how they connect over time.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'On a timeline, how many years make one decade?',
            choices: ['10 years', '5 years', '50 years', '100 years'],
            answer: '10 years',
            explain: 'A decade is a period of 10 years, such as from 2010 to 2020.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'On a timeline, how many years make one century?',
            choices: ['100 years', '10 years', '25 years', '1,000 years'],
            answer: '100 years',
            explain: 'A century equals 100 years, or ten decades.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'What is a primary source in history?',
            choices: ['A firsthand record from the time of an event, like a diary or photo', 'A modern movie about the past', 'A textbook written years later', 'A fictional comic book'],
            answer: 'A firsthand record from the time of an event, like a diary or photo',
            explain: 'Primary sources like letters, photographs, and artifacts come directly from people who lived through the event.'
        },
        {
            grade: 3, topic: 'history',
            prompt: 'What is a secondary source in history?',
            choices: ['An account written later by someone who studied the event, like a textbook', 'A letter written during a battle', 'An ancient pottery bowl', 'An eyewitness photograph'],
            answer: 'An account written later by someone who studied the event, like a textbook',
            explain: 'Secondary sources summarize or explain history using primary sources as evidence.'
        }
    ];
})(window);
