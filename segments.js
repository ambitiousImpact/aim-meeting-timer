// segments.js: what fills the break slot in the meeting. One segment per
// meeting, rotating weekly (script_6.js picks it). Each list is walked in
// order week by week, so a question isn't repeated until the list runs out.

// Trivia: `answer` is the index of the right option; `fact` shows on reveal.
const TRIVIA = [
    { q: 'Until 2024, AIM was called…',
      options: ['Charity Science', 'Charity Entrepreneurship', 'Impact Incubator', 'Effective Founders'],
      answer: 1, fact: 'Charity Entrepreneurship became AIM (Ambitious Impact) in 2024, when we grew beyond the one incubation program.' },
    { q: 'What does LEEP stand for?',
      options: ['Lead Exposure Elimination Project', 'Low-Emission Energy Program', 'Livelihoods, Education & Empowerment Project', 'Lead Elimination in Every Paint'],
      answer: 0, fact: 'LEEP works with governments to end lead exposure, starting with lead paint.' },
    { q: 'What does Shrimp Welfare Project help farms and processors install?',
      options: ['Shrimp-sized hammocks', 'Electrical stunners', 'Underwater cameras', 'Bigger ponds'],
      answer: 1, fact: 'Stunning shrimp before slaughter means they are unconscious rather than dying slowly in ice slurry.' },
    { q: 'Fortify Health fortifies which food in India?',
      options: ['Rice', 'Salt', 'Wheat flour', 'Cooking oil'],
      answer: 2, fact: 'Adding iron, folic acid and vitamin B12 to wheat flour (atta) targets anaemia.' },
    { q: 'Which tool is at the heart of Suvita\'s work on childhood vaccinations?',
      options: ['SMS reminders', 'Drones', 'Cash lotteries', 'Mobile clinics'],
      answer: 0, fact: 'Suvita sends caregivers reminders when vaccinations are due, alongside community "immunisation ambassadors".' },
    { q: 'In which country does Fish Welfare Initiative do most of its work with fish farmers?',
      options: ['Vietnam', 'Norway', 'Brazil', 'India'],
      answer: 3, fact: 'FWI works with farmers on welfare improvements such as better water quality.' },
    { q: 'Family Empowerment Media gets its family planning messages out mainly through…',
      options: ['Billboards', 'Radio', 'TikTok', 'Door-to-door visits'],
      answer: 1, fact: 'FEM runs radio campaigns in Nigeria, reaching millions of listeners.' },
    { q: 'Taimaka treats children for what?',
      options: ['Malaria', 'Acute malnutrition', 'Lead poisoning', 'Tuberculosis'],
      answer: 1, fact: 'Taimaka runs outpatient treatment for acute malnutrition in northern Nigeria.' },
    { q: 'Kaya Guides delivers guided self-help for depression through which app?',
      options: ['Instagram', 'Telegram', 'WhatsApp', 'Its own app'],
      answer: 2, fact: 'Meeting people on an app they already use keeps costs down and reach up.' },
    { q: 'Giving Green recommends where to give in which cause area?',
      options: ['Climate', 'Animal welfare', 'Global health', 'AI safety'],
      answer: 0, fact: 'Giving Green started out of the Charity Entrepreneurship incubation program.' },
];

// Show of hands: read out, then count the hands on camera.
const HANDS = [
    'Hands up if you have more than 20 browser tabs open right now',
    'Hands up if you ate lunch at your desk today',
    'Hands up if you\'ve visited one of our charities in person',
    'Hands up if you\'re drinking tea, not coffee, right now',
    'Hands up if you\'ve used Claude for something that wasn\'t work this week',
    'Hands up if you could name every charity from the last incubation round',
    'Hands up if you\'ve tried to explain AIM to a relative and they still don\'t get it',
    'Hands up if your inbox is under 10 unread',
    'Hands up if you changed your mind about something big this year',
    'Hands up if you\'re a morning person',
    'Hands up if you\'ve read a cost-effectiveness analysis all the way to the last tab',
    'Hands up if you\'ve ever owned a pet worm',
];

// Throw to Emma for a sassy remark.
const EMMA_PROMPTS = [
    'Emma, the floor is yours: one sassy remark about the meeting so far',
    'Emma, rate this meeting out of 10. Don\'t be kind',
    'Emma, which update deserved an eye-roll?',
    'Emma, say what we\'re all thinking',
    'Emma, roast the last team update in one sentence',
    'Emma, what\'s everyone pretending not to have noticed?',
    'Emma, give us your hottest take of the week',
];
