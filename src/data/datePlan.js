export const DATE_PLAN = {
  couple: {
    glo: 'Glo',
    chris: 'Chris'
  },
  title: 'Ultimate Google Meet Date Night',
  headline: 'OUR 7 PM DATE NIGHT',
  tagline: 'Same screen, different place, but one heart.',
  footer: 'A little effort, a lot of memories. I love you.',
  date: {
    start: '7:00 PM',
    end: '11:00 PM',
    platform: 'Google Meet',
    theme: 'Romantic, playful, funny, creative and memorable'
  },
  acts: [
    { id: 'all', label: 'All 16 Events', range: '7:00 – 11:00 PM' },
    { id: 'act-1', label: 'Act I · Opening Spark', range: '7:00 – 8:10 PM' },
    { id: 'act-2', label: 'Act II · Playful Parlour', range: '8:10 – 8:55 PM' },
    { id: 'act-3', label: 'Act III · Cinema & Letters', range: '8:55 – 10:10 PM' },
    { id: 'act-4', label: 'Act IV · Late-Night Dreams', range: '10:10 – 11:00 PM' }
  ],
  schedule: [
    {
      index: 0,
      slug: 'the-grand-entrance',
      act: 'act-1',
      chapter: 'I',
      time: '7:00–7:10 PM',
      event: 'The Grand Entrance',
      mood: 'Opening Curtain',
      toolType: 'whisper',
      how_to_play: [
        'Dress up a little.',
        'Join the call as if meeting for the first time.',
        'Give each other creative introductions.'
      ]
    },
    {
      index: 1,
      slug: 'the-mystery-box',
      act: 'act-1',
      chapter: 'II',
      time: '7:10–7:25 PM',
      event: 'The Mystery Box',
      mood: 'Curiosity & Improv',
      toolType: 'timer',
      timerDefault: 90,
      how_to_play: [
        'Each person picks three random nearby objects.',
        'Invent a funny story connecting all three objects.'
      ]
    },
    {
      index: 2,
      slug: 'our-parallel-universe',
      act: 'act-1',
      chapter: 'III',
      time: '7:25–7:40 PM',
      event: 'Our Parallel Universe',
      mood: 'World-Building',
      toolType: 'parallelUniverse',
      linkedCityPage: true,
      prompts: [
        '1920s Paris bookshop during a sudden rainstorm',
        'Two rival astronomers on an island observatory',
        'A midnight sleeper train across the Swiss Alps in 1968',
        'Two bakers competing in a tiny coastal village in Italy',
        'Two strangers sharing an umbrella at a Kyoto lantern festival'
      ],
      how_to_play: [
        'Imagine meeting in another country, era or universe.',
        'Create the story of how you met and became a couple in that world.'
      ]
    },
    {
      index: 3,
      slug: 'couples-game-show',
      act: 'act-1',
      chapter: 'IV',
      time: '7:40–7:55 PM',
      event: "The Couple's Game Show",
      mood: 'Playful Rivalry',
      toolType: 'scoreboard',
      prompts: [
        'What was the exact moment you knew you really liked me?',
        'Challenge: Give a 20-second acceptance speech thanking your partner for being wonderful.',
        'If we opened a tiny late-night café together tomorrow, what would our signature drink be?',
        'Challenge: Do your most affectionate impression of how I react when I am excited.'
      ],
      how_to_play: [
        'Take turns asking playful questions and setting challenges.',
        'Award imaginary points for funny or creative answers.'
      ]
    },
    {
      index: 4,
      slug: 'three-word-plot-twist',
      act: 'act-1',
      chapter: 'V',
      time: '7:55–8:10 PM',
      event: 'The 3-Word Plot Twist',
      mood: 'House Original',
      original_game: true,
      toolType: 'plotTwist',
      example_words: ['Wedding', 'Crocodile', 'Wi-Fi'],
      how_to_play: [
        'Each person secretly chooses three unrelated words.',
        'Give your partner your three words.',
        'They have 60 seconds to invent a story containing all three.',
        'Swap roles and award points for creativity, comedy and plot twists.'
      ]
    },
    {
      index: 5,
      slug: 'the-blind-artist',
      act: 'act-2',
      chapter: 'VI',
      time: '8:10–8:25 PM',
      event: 'The Blind Artist',
      mood: 'Eyes Closed, Pens Out',
      toolType: 'sketchpad',
      how_to_play: [
        'One person describes an object or scene.',
        'The other draws without looking at the paper.',
        'Reveal the drawings together.'
      ]
    },
    {
      index: 6,
      slug: 'the-secret-detective',
      act: 'act-2',
      chapter: 'VII',
      time: '8:25–8:40 PM',
      event: 'The Secret Detective',
      mood: 'Parlour Mystery',
      toolType: 'detective',
      how_to_play: [
        'One person invents a light-hearted mystery.',
        'The other gets five yes-or-no questions to solve it.',
        'Swap roles.'
      ]
    },
    {
      index: 7,
      slug: 'act-it-dont-say-it',
      act: 'act-2',
      chapter: 'VIII',
      time: '8:40–8:55 PM',
      event: "Act It, Don't Say It",
      mood: 'Silent Cinema',
      toolType: 'charades',
      prompts: [
        'Trying to assemble furniture without reading the manual',
        'Ordering dinner in a language you do not speak',
        'Sneaking into the kitchen at 2 AM for snacks',
        'Titanic — the bow of the ship scene',
        'Trying to look composed right after tripping on the pavement',
        'Catching a bouquet at a wedding in slow motion'
      ],
      how_to_play: [
        'Act out a movie, object or situation without speaking.',
        'Your partner guesses what you are acting out.'
      ]
    },
    {
      index: 8,
      slug: 'cinema-under-the-stars',
      act: 'act-3',
      chapter: 'IX',
      time: '8:55–9:35 PM',
      event: 'Cinema Under the Stars',
      mood: 'Feature Screening',
      toolType: 'cinema',
      platforms: ['A streaming service available to both', 'YouTube'],
      how_to_play: [
        'Choose a movie together.',
        'Synchronize playback.',
        'Prepare snacks and drinks.',
        'Share favourite scenes or rate the movie afterwards.'
      ]
    },
    {
      index: 9,
      slug: 'the-unsent-letters',
      act: 'act-3',
      chapter: 'X',
      time: '9:35–9:50 PM',
      event: 'The Unsent Letters',
      mood: 'Quiet Honesty',
      toolType: 'unsentLetters',
      how_to_play: [
        'Each person shares three things they have wanted to say but have not found the right moment to express.',
        'Keep it kind and pressure-free.'
      ]
    },
    {
      index: 10,
      slug: 'mind-games',
      act: 'act-3',
      chapter: 'XI',
      time: '9:50–10:10 PM',
      event: 'Mind Games',
      mood: 'Late-Night Parlour',
      toolType: 'mindGames',
      games: ['20 Questions', 'Never Have I Ever', 'Would You Rather'],
      promptsByGame: {
        '20 Questions': [
          'Think of a dream city on our Virtual Cities page you want to visit together first.',
          'Think of an object sitting somewhere in your partner’s room.',
          'Think of a comfort meal, childhood film, or favourite place.'
        ],
        'Never Have I Ever': [
          'Never have I ever rehearsed a conversation with you in my head before calling.',
          'Never have I ever re-read our old messages just to smile.',
          'Never have I ever pretended to follow a movie plot when I was completely lost.'
        ],
        'Would You Rather': [
          'Would you rather wake up in a quiet Paris apartment or a cliffside villa overlooking Santorini?',
          'Would you rather replay our favourite memory anytime or peek five years into our future for 60 seconds?',
          'Would you rather cook midnight pasta together or dress up for a tiny candlelit jazz bar?'
        ]
      }
    },
    {
      index: 11,
      slug: 'the-random-mission',
      act: 'act-4',
      chapter: 'XII',
      time: '10:10–10:20 PM',
      event: 'The Random Mission',
      mood: 'Playful Mischief',
      toolType: 'missions',
      how_to_play: [
        'Give each other three silly, safe missions to complete during the call.',
        'Examples: find something blue, invent a handshake, or make a dramatic movie-trailer voice.'
      ]
    },
    {
      index: 12,
      slug: 'finish-that-song',
      act: 'act-4',
      chapter: 'XIII',
      time: '10:20–10:30 PM',
      event: 'Finish That Song',
      mood: 'Duet & Memory',
      toolType: 'scoreboard',
      how_to_play: [
        'Play or sing a short song section.',
        'Pause and let your partner continue from memory.',
        'Take turns choosing songs.'
      ]
    },
    {
      index: 13,
      slug: 'build-our-dream-life',
      act: 'act-4',
      chapter: 'XIV',
      time: '10:30–10:40 PM',
      event: 'Build Our Dream Life',
      mood: 'Daydreaming Together',
      toolType: 'dreamLife',
      linkedCityPage: true,
      how_to_play: [
        'Plan an imaginary perfect weekend together.',
        'Describe a dream destination, home, food, activities and little traditions.'
      ]
    },
    {
      index: 14,
      slug: 'secret-soundtrack',
      act: 'act-4',
      chapter: 'XV',
      time: '10:40–10:50 PM',
      event: 'Secret Soundtrack',
      mood: 'Dedications',
      toolType: 'soundtrack',
      how_to_play: [
        'Each person shares a song that reminds them of the other.',
        'Explain why they chose it.'
      ]
    },
    {
      index: 15,
      slug: 'the-final-chapter',
      act: 'act-4',
      chapter: 'XVI',
      time: '10:50–11:00 PM',
      event: 'The Final Chapter',
      mood: 'Goodnight & Keepsake',
      toolType: 'finalChapter',
      how_to_play: [
        'Share your favourite moment of the date.',
        'Give each other a thoughtful compliment.',
        'End with a warm goodnight.'
      ]
    }
  ],
  bonus_activities: [
    {
      numeral: '01',
      name: 'The Fake Advertisement',
      instructions: 'Advertise your partner like a rare luxury product, keeping it funny and complimentary.'
    },
    {
      numeral: '02',
      name: 'Guess My Memory',
      instructions: 'Describe a shared memory without immediately revealing the people, place or event. Let your partner guess.'
    },
    {
      numeral: '03',
      name: 'The Future Postcard',
      instructions: 'Describe a day in your lives five years in the future.'
    },
    {
      numeral: '04',
      name: 'Virtual Travel',
      instructions: 'Explore a dream destination together using Google Earth, photos or travel videos.',
      isCityPortal: true
    },
    {
      numeral: '05',
      name: 'The Screenshot Challenge',
      instructions: 'Recreate funny expressions, movie scenes or imaginary album covers and take screenshots.'
    },
    {
      numeral: '06',
      name: 'The 60-Second Portrait',
      instructions: 'Draw each other in one minute and reveal the portraits together.'
    },
    {
      numeral: '07',
      name: 'Couple Quiz',
      instructions: "Test how well you know each other's preferences, memories, habits and favourite things."
    },
    {
      numeral: '08',
      name: 'The 60-Second Artist',
      instructions: 'Choose a random object and draw it in 60 seconds.'
    }
  ],
  preparation_checklist: [
    'Choose and prepare the movie.',
    'Prepare snacks and drinks.',
    'Charge both phones or laptops.',
    'Test Google Meet and the internet connection.',
    'Prepare three mystery objects each.',
    'Prepare random words for The 3-Word Plot Twist.',
    'Choose songs for the music games.',
    'Get comfortable and dress up a little.',
    "Keep the poster as the evening's surprise."
  ],
  reminders: [
    'The schedule is flexible; do not rush just to finish every activity.',
    'If an activity or conversation is especially fun, let it continue and shorten or skip another item.',
    "The goal is to enjoy each other's company, laugh, connect and make memories."
  ]
};
