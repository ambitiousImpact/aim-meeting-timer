// segments.js: what fills the break slot in the meeting. One segment per
// meeting, rotating weekly (script_6.js picks it). Each list is walked in
// order week by week, so a question isn't repeated until the list runs out.

// Trivia: `answer` is the index of the right option; `fact` shows on reveal.
const TRIVIA = [
    { q: 'Which charity\'s name is the Hausa word for "help"?',
      options: ['Lafiya', 'Suvita', 'Taimaka', 'Ansh'],
      answer: 2, fact: 'Lafiya is a Hausa word too, but it means "health".' },
    { q: 'In which country do Shrimp Welfare Project\'s stunner agreements help the most shrimps?',
      options: ['Ecuador', 'India', 'Honduras', 'Vietnam'],
      answer: 3, fact: 'About 2.5 billion shrimps a year in expectation, nearly double second-placed Honduras. Ecuador is only fifth.' },
    { q: 'In which country was the randomized trial behind Family Empowerment Media\'s radio model?',
      options: ['Burkina Faso', 'Ethiopia', 'Uganda', 'Ghana'],
      answer: 0, fact: 'The trial found radio campaigns raised modern contraceptive use by 5.9 percentage points.' },
    { q: 'How big was GiveWell\'s first grant to Fortify Health, in 2018?',
      options: ['$45,000', '$295,000', '$1 million', '$3.2 million'],
      answer: 1, fact: '$295,217, to be exact. By 2021 GiveWell was giving it $8.2 million in one go.' },
    { q: 'Kaya Guides\' depression course is adapted from which WHO program?',
      options: ['Problem Management Plus', 'Self-Help Plus', 'Thinking Healthy', 'Step-by-Step'],
      answer: 3, fact: 'All four are real WHO programs. Step-by-Step is its flagship guided self-help one.' },
    { q: 'How many people graduated from our 2019 incubation program, and how many charities did they launch?',
      options: ['6 people, 3 charities', '9 people, 4 charities', '13 people, 6 charities', '20 people, 9 charities'],
      answer: 2, fact: 'Suvita and Fish Welfare Initiative both came out of that first group.' },
    { q: '60% of the Malawian paints LEEP tested in 2021 had detectable lead. And in 2023?',
      options: ['4%', '33%', '18%', '47%'],
      answer: 1, fact: 'That compares the same paints. The estimated market share of brands selling lead paint for homes fell from about 67% to 24%.' },
    { q: 'Fish Welfare Initiative\'s farm program is in which Indian state?',
      options: ['Andhra Pradesh', 'West Bengal', 'Kerala', 'Odisha'],
      answer: 0, fact: 'Its Alliance for Responsible Aquaculture started there in 2021, with farmers of Indian major carp.' },
    { q: 'Giving Green launched in 2019 with the support of which organization?',
      options: ['J-PAL', 'Founders Pledge', 'IDinsight', 'Giving What We Can'],
      answer: 2, fact: 'Founder Dan Stein launched it with IDinsight as its incubator.' },
    { q: 'How many hospitals were in Ansh\'s first kangaroo care pilot, in early 2024?',
      options: ['1', '2', '5', '12'],
      answer: 1, fact: 'Two district hospitals in Rajasthan, from January to March 2024.' },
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
