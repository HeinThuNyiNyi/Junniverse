// Content for the About page. Edit the text here;
// the design lives in src/pages/About.

import { stations, countItems } from "./portfolio";

// Highlights strip (numbers count up when scrolled into view).
// showOnHome = also shown in the Home page's "Meet the Creator" preview.
export const highlights = [
  {
    value: 4.0,
    decimals: 1,
    label: "Semester GPA",
    detail: "Director's Roll of Honour",
    showOnHome: true,
  },
  {
    // Counted from the Projects Station, so it stays up to date
    value: countItems(stations[0]),
    decimals: 0,
    label: "Projects",
    detail: "Competitions, coursework & personal",
  },
  {
    text: "2025",
    label: "Started at RP",
    detail: "School of Infocomm",
    showOnHome: true,
  },
  {
    text: "2025",
    label: "Lecturer at NK Robotics",
    detail: "Teaching robotics in Singapore",
  },
];

// Toolkit orbit: inner ring = core skills, outer ring = more tools.
// Check these match what you actually use, and edit freely.
export const toolkit = {
  inner: ["CSS/HTML", "JavaScript", "React"],
  outer: [
    "Git",
    "Tableau",
    "AI Apps",
    "Figma",
    "Adobe Photoshop",
    "MongoDB",
    "Automated Workflows",
  ],
};

// Passions: clickable cards in the About intro that open a pop-up.
// accent = "r, g, b" colour for the card and its pop-up.
// Anything marked PLACEHOLDER is for you to replace.
export const passions = [
  {
    id: "poetry",
    icon: "poetry",
    label: "PASSION",
    title: "Poetry",
    teaser: "Words written in starlight",
    accent: "245, 199, 107",
    heading: "Between the Stars and Words",
    paragraphs: [
      "Beyond programming lies another universe of mine: poetry. Writing lets me capture emotions that ordinary conversation cannot express, preserve memories that time may erase, and find meaning in life's simplest moments.",
      "Coding builds worlds through logic; poetry builds them through emotion. Both are forms of creation, and both are part of who I am. Here lies a collection of my thoughts, experiences and emotions, immortalised through words.",
    ],
    // Each poem: title, date line, and stanzas (each stanza is a list of lines)
    poems: [
      {
        title: "The Life of a True Poet",
        meta: "Original poetry · 11 September 2026",
        stanzas: [
          [
            "No two souls settle the same,",
            "Nor did da Vinci paint as Van Gogh,",
            "Nor Mona Lisa resemble Starry Night.",
          ],
          [
            "Every story stretches deep,",
            "Holding different memories of the past.",
            "Once passion is deeply immersed,",
            "Creation reaches far and beyond,",
            "And there, art is born—",
            "—Yes… art, yet in different styles.",
          ],
          [
            "We, too, hold pages filled with memories,",
            "—Or rather, emotions and buried feelings.",
            "Though every new chapter turns,",
            "Be it silence or a voice,",
            "The emotions our hearts mutter,",
            "The precision of words,",
            "The rhythm in their flow—",
            "Never dries, never leaves.",
          ],
          [
            "That’s the life of a true poet.",
          ],
        ],
      },
      {
        title: "My Dream for a Dawn",
        meta: "Original poetry · 2 September 2026 · 7:07 AM (SGT)",
        stanzas: [
          [
            "The sky awaken as the sun rises,",
            "When the usual cock-a-doodle-doo goes,",
            "Us, amidst the floral realm,",
            "As the aroma of a dawn kisses gently,",
            "I’d love to run to where the wind takes us,",
            "Or to where this morning glory ends.",
          ],
        ],
      },
    ],
    author: "Hein Thu Nyi Nyi",
    note: "I'm building an app where I'll share all of my poems. Stay tuned!",
  },
  {
    id: "badminton",
    icon: "badminton",
    label: "PASSION",
    title: "Badminton",
    teaser: "Fast rallies, full energy",
    accent: "52, 211, 153",
    heading: "Badminton",
    paragraphs: [
      "Whenever I feel drained or need to recharge, I grab my racket and head to the court. A few fast rallies are all it takes to clear my mind and get my energy back.",
      "I usually play with my friends, sometimes as a serious match and sometimes just freestyle for fun. Either way, it keeps me active, sharpens my reflexes and always ends with a lot of laughter.",
    ],
    photos: [
      { src: "/images/passions/badminton-1.jpg", caption: "Night badminton with friends" },
    ],
    listTitle: "On the court",
    list: [
      "My go-to way to recharge when I feel drained",
      "Played with friends, both serious matches and freestyle",
      "Keeps me active, focused and energised",
    ],
  },
  {
    id: "kpop",
    icon: "kpop",
    label: "PASSION",
    title: "K-Pop",
    teaser: "BLACKPINK & BABYMONSTER",
    accent: "255, 105, 180",
    heading: "K-Pop: BLACKPINK & BABYMONSTER",
    paragraphs: [
      "Music is my favourite way to recharge, and K-pop has my whole heart, especially BLACKPINK and BABYMONSTER.",
      "Their confidence, energy and stage presence inspire me to chase my goals with the same fierce sparkle.",
    ],
    // One section per group: favourite song, tour and photos
    artists: [
      {
        name: "BLACKPINK",
        song: "DDU-DU DDU-DU",
        tour: "DEADLINE World Tour",
        photos: [
          { src: "/images/passions/blackpink-1.jpg", caption: "Before the show at the DEADLINE World Tour" },
          { src: "/images/passions/blackpink-2.jpg", caption: "BLACKPINK on stage" },
        ],
      },
      {
        name: "BABYMONSTER",
        song: "WE GO UP",
        tour: "CHOOM World Tour",
        photos: [
          { src: "/images/passions/babymonster-1.jpg", caption: "BABYMONSTER on stage" },
          { src: "/images/passions/babymonster-2.jpg", caption: "Lightstick up at the CHOOM World Tour" },
        ],
      },
    ],
  },
  {
    id: "friends",
    icon: "friends",
    label: "PEOPLE",
    title: "My Circle",
    teaser: "The friends who keep me going",
    accent: "251, 146, 120",
    heading: "My Circle: The People Who Keep Me Going",
    paragraphs: [
      "Behind every project, late-night study session and little adventure are the friends who make the journey brighter. They are the people I laugh with, learn with and lean on.",
      "My friends taught me what great teamwork really feels like: showing up for each other, celebrating the small wins and pushing each other to grow. It is the same spirit I bring to every team I join.",
    ],
    // tags: x/y = dot on the person, lx/ly = label (all % of the photo)
    photos: [
      {
        src: "/images/passions/friends-1.jpg",
        caption: "A night out with my circle",
        tags: [
          { name: "Thiha", x: 17.5, y: 26, lx: 13, ly: 15 },
          { name: "Alvin", x: 51, y: 26, lx: 49, ly: 13 },
          { name: "June (me)", x: 69, y: 34, lx: 82, ly: 24, me: true },
          { name: "Ei", x: 15.5, y: 78, lx: 13, ly: 91 },
          { name: "May", x: 56, y: 80, lx: 60, ly: 92 },
        ],
      },
    ],
    listTitle: "What friendship means to me",
    list: [
      "Showing up for each other, on good days and hard ones",
      "Growing together and celebrating every small win",
      "Badminton nights, food runs and endless laughter",
    ],
  },
];

// Beyond the code
export const values = [
  {
    icon: "leadership",
    title: "Leadership",
    text:
      "Taking initiative in CCAs and team projects, and supporting the people around me.",
  },
  {
    icon: "community",
    title: "Community",
    text:
      "Taking part in competitions and community service, learning by giving back.",
  },
  {
    icon: "growth",
    title: "Growth",
    text:
      "A 4.0 semester GPA and a place on the Director's Roll of Honour, always aiming higher.",
  },
];
