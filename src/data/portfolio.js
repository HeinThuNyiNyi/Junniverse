// Content for the Portfolio page: four space stations.
// Edit the text here; the design lives in src/pages/Portfolio.
//
// Each station has groups, and each group has items.
// Item fields (all optional except id and title):
//   subtitle   Team / event / institution line under the title
//   category   Short category label
//   year       Year or date
//   summary    One or two sentences for the card
//   description  Longer text for the detail view (falls back to summary)
//   outcome    Factual result, e.g. "Participant"
//   status     e.g. "Prototype"
//   sections   [{ heading, items: [...] }] lists for the detail view
//   skills     Skills demonstrated
//   tech       Technologies / tools
//   links      { github: "", live: "" }  real URLs only
//   repoPending  true = show "Repository link coming soon" until github is set
//   cover      { src, caption } picture for the card only (e.g. an
//              illustration); the detail view then shows the photos below
//   images     ["/images/portfolio/your-photo.jpg", ...] or
//              [{ src, caption: "Team photo", fit: "contain" }, ...]
//              fit "contain" = show the whole picture (logos, certificates)
//   videos     [{ src: "/videos/x.mp4", caption, poster: "/images/..." }]
//   documents  [{ label, view: "/documents/x.pdf", download: "/documents/x.docx" }]
//              view opens in the browser (use PDF); download is optional
//   moreSoon   true = show "More details coming soon"
//
// HOW TO ADD PICTURES
// 1. Put the picture in public/images/portfolio/ (e.g. calm-clicks.jpg)
// 2. Add it to the item: images: ["/images/portfolio/calm-clicks.jpg"]
// The first picture is used on the card; all show in the detail view.

const PROJECTS = {
  competitions: [
    {
      id: "calm-clicks",
      title: "Calm Clicks",
      subtitle: "NTU Hackathon 2026 · Team: The Byte Serpents",
      category: "Hackathon · Social Innovation",
      year: "2026",
      outcome: "Participant",
      summary:
        "A technology-driven initiative to improve digital confidence among senior citizens and raise awareness of online scams.",
      description:
        "Calm Clicks is a technology-driven initiative designed to improve digital confidence among senior citizens and increase awareness of online scams. Our proposal is a mobile application that combines digital literacy education with scam awareness and protection, building confidence first so elderly users can recognise and respond to threats independently.",
      sections: [
        {
          heading: "Learn → Practice → Protect framework",
          items: [
            "Learn: guided lessons on essential smartphone skills and scam awareness.",
            "Practice: scam simulators with realistic scenarios in a safe, controlled environment.",
            "Protect: explanations of safe actions after each simulation, plus alerts and guidance in real-life situations.",
          ],
        },
        {
          heading: "Proposed features",
          items: [
            "Step-by-step digital literacy training",
            "Scam simulator",
            "Voice and vibration interfaces for accessibility",
            "Scam Awareness Hub community space",
            "Connect with trusted contacts for support",
            "Language alternatives for Singapore's diverse communities",
          ],
        },
      ],
      skills: [
        "Social innovation",
        "Team collaboration",
        "Problem-solving",
        "User-centred thinking",
        "Digital inclusivity",
      ],
      images: [
        {
          src: "/images/portfolio/calm-clicks-byte-serpents.jpg",
          caption: "Team logo: The Byte Serpents",
          fit: "contain",
        },
      ],
      documents: [
        {
          label: "Project Proposal",
          view: "/documents/calm-clicks-proposal.pdf",
          download: "/documents/calm-clicks-proposal.docx",
        },
      ],
    },
    {
      id: "project-nexus-2075",
      title: "Project Nexus 2075",
      subtitle: "PMI Singapore",
      category: "Innovation · Project Management · Sustainability",
      year: "2026",
      summary:
        "A futuristic underwater city concept designed for around five million residents, built around sustainable and resilient living.",
      description:
        "A futuristic underwater city concept designed to accommodate approximately five million residents while maintaining a sustainable and resilient living environment.",
      sections: [
        {
          heading: "Project components",
          items: [
            "Oceanic Citadel",
            "Abyssal Vault",
            "Underwater residential infrastructure",
            "Renewable energy generation",
            "Sustainable oxygen production",
            "Water purification and recycling",
            "Hydroponics and aquaculture",
            "Underwater transportation",
            "Emergency evacuation systems",
            "Preservation of biological and cultural heritage",
          ],
        },
      ],
      skills: [
        "Project management",
        "Systems thinking",
        "Sustainability",
        "Research and innovation",
        "Infrastructure planning",
        "Cost estimation",
      ],
      // Drawn concept art for now; replace with your own visuals later
      images: [
        {
          src: "/images/portfolio/project-nexus-concept.svg",
          caption: "Concept illustration",
        },
      ],
    },
    {
      id: "swiftcare",
      title: "SwiftCare",
      subtitle: "BrainHack 2026 · Team: Ctrl X",
      category: "Hackathon · Technology Innovation",
      year: "2026",
      summary:
        "An AI-powered emergency healthcare coordination platform designed to improve emergency response during healthcare crises in Singapore.",
      description:
        "SwiftCare is an AI-powered emergency healthcare coordination platform designed to improve emergency response during national healthcare crises and pandemics in Singapore. It brings intelligent emergency classification, ambulance routing, volunteer escalation and hospital bed availability tracking into one centralised system, aiming to reduce emergency delays, prevent hotline congestion and improve healthcare coordination.",
      sections: [
        {
          heading: "Objectives",
          items: [
            "Reduce emergency response delays",
            "Reduce congestion of the 995 emergency hotline",
            "Improve ambulance routing efficiency",
            "Provide real-time hospital bed availability visibility",
            "Support faster healthcare coordination during crises",
            "Improve emergency escalation through volunteers and nearby users",
            "Enhance emergency decision-making through AI analytics",
          ],
        },
        {
          heading: "Planned features",
          items: [
            "AI chatbot with text and voice input",
            "AI emergency assessment: critical and non-critical classification",
            "Routing to 995 or 1777 services",
            "Ambulance ETA and live map tracking",
            "Driver dashboard with shortest-route and hospital bed vacancy routing",
            "Volunteer escalation: accept or decline requests and share ETA",
            "Singpass login and third-party verification for drivers and volunteers",
          ],
        },
        {
          heading: "Planned APIs and data",
          items: [
            "Google Maps API / OneMap API",
            "Hospital bed vacancy dataset",
            "Traffic data APIs",
            "Geolocation services",
            "AI speech-to-text APIs",
            "Notification APIs",
          ],
        },
      ],
      repoPending: true,
      images: [
        {
          src: "/images/portfolio/swiftcare-logo.webp",
          caption: "SwiftCare logo",
          fit: "contain",
        },
      ],
      documents: [
        {
          label: "BrainHack Event Planning Document",
          view: "/documents/swiftcare-plan.pdf",
          download: "/documents/swiftcare-plan.docx",
        },
      ],
    },
    {
      id: "ideatecomm",
      title: "IdeateCOMM: MINTH Adventure Guide",
      subtitle: "ideateCOMM Challenge 2026 · Team: 404 Culture",
      category: "Web Development · Digital Innovation · Gamification",
      year: "2026",
      outcome: "Certificate of Participation",
      status: "Prototype",
      summary:
        "A mobile-friendly museum adventure guide for the MINT Museum of Toys, using interactive technology and gamification to boost visitor engagement.",
      description:
        "A mobile-friendly museum adventure guide designed for visitors to the MINT Museum of Toys. The application explores how interactive technology and gamification can improve museum engagement and visitor experiences.",
      sections: [
        {
          heading: "Problem Statement 1",
          items: [
            "How might we redesign MINT's content and navigation system to be universally accessible, intuitive, and engaging for visitors of all ages, backgrounds, and special abilities?",
          ],
        },
        {
          heading: "My role",
          items: [
            "Shared floor plan and marker data",
            "Sign-in and profile flow",
            "Map layout and design across the navigation and game views",
          ],
        },
        {
          heading: "Implemented or prototyped features",
          items: [
            "Visitor dashboard",
            "Staff dashboard",
            "Interactive discovery trail",
            "Toy discovery game",
            "QR-based destination links",
            "Digital stamps",
            "Reward points",
            "Visitor profile",
            "Museum map interface",
            "Museum chatbot interface",
            "Help request interface",
            "Responsive mobile navigation",
          ],
        },
        {
          heading: "Development status",
          items: [
            "Prototype. Authentication, secure backend storage, live chatbot services and certain museum functions remain incomplete according to the repository documentation.",
          ],
        },
      ],
      skills: [
        "Frontend development",
        "User experience design",
        "Gamification",
        "Team collaboration",
        "Digital innovation",
        "Responsive web development",
      ],
      tech: ["React", "Vite", "TypeScript", "CSS", "Node.js", "GitHub"],
      links: { github: "https://github.com/EiHtet250/ideatecomm" },
      images: [
        {
          src: "/images/portfolio/ideatecomm-team.jpg",
          caption: "Team 404 Culture at work",
        },
        {
          src: "/images/portfolio/ideatecomm-certificate.jpg",
          caption: "Certificate of Participation, 3 October 2026",
          fit: "contain",
        },
      ],
      documents: [
        {
          label: "Team Planning Document",
          view: "/documents/ideatecomm-plan.pdf",
          download: "/documents/ideatecomm-plan.docx",
        },
      ],
    },
    {
      id: "robotx",
      title: "RobotX",
      subtitle: "Trident-X Maritime Robotics Challenge 2026",
      category: "Robotics · Technology Innovation · Competition",
      year: "2026",
      outcome: "Certificate of Participation",
      summary:
        "Competed with a Republic Polytechnic team in the Trident-X Maritime Robotics Challenge 2026.",
      description:
        "Took part in the Trident-X Maritime Robotics Challenge 2026 as part of a Republic Polytechnic team, receiving a Certificate of Participation for our ingenuity, teamwork and passion in science and technology.",
      // Technical details (robot, programming, contributions) to be supplied
      moreSoon: true,
      images: [
        {
          src: "/images/portfolio/robotx-team.jpg",
          caption: "Our Republic Polytechnic team at Trident-X 2026",
        },
        {
          src: "/images/portfolio/robotx-certificate.jpg",
          caption: "Certificate of Participation",
          fit: "contain",
        },
      ],
      videos: [
        {
          src: "/videos/robotx-robot.mp4",
          caption: "Our robot in action",
          poster: "/images/portfolio/robotx-team.jpg",
        },
      ],
    },
  ],

  inClass: [
    {
      id: "campuscycle",
      title: "CampusCycle",
      category: "Full Stack Web Development",
      summary:
        "A Republic Polytechnic-exclusive marketplace promoting sustainable and affordable student-to-student transactions.",
      sections: [
        {
          heading: "Features",
          items: [
            "Student and administrator roles",
            "Student email authentication",
            "User profiles",
            "Product listings",
            "Product categories",
            "Product filtering",
            "Wishlist",
            "Reservations",
            "Ratings",
            "Reports",
            "Administrative management",
          ],
        },
      ],
      tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "EJS", "Bootstrap", "MongoDB"],
      repoPending: true,
      images: [
        { src: "/images/portfolio/cover-campuscycle.svg", caption: "Cover illustration" },
      ],
    },
    {
      id: "studybuddy-butler",
      title: "StudyBuddy Butler",
      category: "AI, Mobile & DevOps",
      summary:
        "An AI-powered study assistant that helps students manage their learning activities and notes, developed with a modern DevOps setup.",
      description:
        "An AI-powered study assistant designed to support students in managing their learning activities and notes. As an academic DevOps project, it also involved modern development environments, containerisation, database integration and application troubleshooting.",
      sections: [
        {
          heading: "Features",
          items: [
            "AI-powered study assistance",
            "Study management",
            "Note management",
            "PIN-based application lock",
            "Local data storage",
            "Application settings",
          ],
        },
        {
          heading: "DevOps",
          items: [
            "Modern development environments",
            "Containerisation with Docker",
            "Database integration with MongoDB",
            "Monorepo tooling with PNPM and Turborepo",
            "Application troubleshooting",
          ],
        },
      ],
      tech: [
        "React Native",
        "Expo",
        "Expo Router",
        "Gemini API",
        "AsyncStorage",
        "Next.js",
        "React",
        "Docker",
        "MongoDB",
        "PNPM",
        "Turborepo",
      ],
      links: { github: "https://github.com/HeinThuNyiNyi/butler-devops-CA2" },
      images: [
        { src: "/images/portfolio/cover-studybuddy.svg", caption: "Cover illustration" },
      ],
    },
    {
      id: "ecothread",
      title: "EcoThread",
      category: "UI/UX Design",
      summary:
        "A sustainable fashion e-commerce website prototype designed to encourage environmentally responsible shopping.",
      sections: [
        {
          heading: "Features and deliverables",
          items: [
            "Moodboard",
            "Sitemap",
            "Low-fidelity wireframes",
            "High-fidelity prototypes",
            "Homepage",
            "Women's collection",
            "Men's collection",
            "Sustainable fashion section",
            "Shopping cart",
            "Checkout",
            "Interactive navigation",
          ],
        },
      ],
      tech: ["Figma", "Interactive prototyping", "Wireframing", "Visual design"],
      images: [
        { src: "/images/portfolio/cover-ecothread.svg", caption: "Cover illustration" },
      ],
    },
    {
      id: "to-greater-me-tracker",
      title: "TO GREATER ME Tracker",
      category: "Full Stack Web Development",
      summary:
        "A personal development tracker for organising academic, CCA and volunteering activities.",
      sections: [
        {
          heading: "Features",
          items: [
            "Create activity records",
            "View activity records",
            "Update activities",
            "Delete activities",
            "Search functionality",
            "Activity categories",
          ],
        },
      ],
      tech: ["Node.js", "Express.js", "EJS", "JavaScript", "Bootstrap"],
      repoPending: true,
      images: [
        { src: "/images/portfolio/cover-greater-me.svg", caption: "Cover illustration" },
      ],
    },
    {
      id: "parking-meter-testing",
      title: "Parking Meter Software Testing",
      category: "Software Testing & Quality Assurance",
      summary:
        "A team project identifying defects in an existing parking meter system and validating it through automated unit testing.",
      sections: [
        {
          heading: "Testing areas",
          items: [
            "Parking fee calculations",
            "Parking permit validation",
            "Boundary value testing",
            "Invalid input handling",
            "Defect identification",
            "Automated unit testing",
            "Continuous integration",
          ],
        },
      ],
      tech: ["Python", "Pytest", "Git", "GitHub", "GitHub Actions"],
      links: { github: "https://github.com/HeinThuNyiNyi/C339-CA1-Parking-Meter" },
      images: [
        { src: "/images/portfolio/cover-parking-meter.svg", caption: "Cover illustration" },
      ],
    },
    {
      id: "smartenergy-tracker",
      title: "SmartEnergy Tracker",
      category: "Python Programming",
      summary:
        "A menu-driven Python application that monitors appliance electricity consumption and estimates long-term energy usage.",
      sections: [
        {
          heading: "Features",
          items: [
            "Appliance usage tracking",
            "Input validation",
            "Weekly energy calculations",
            "Annual energy consumption estimates",
          ],
        },
      ],
      tech: ["Python"],
      repoPending: true,
      images: [
        { src: "/images/portfolio/cover-smartenergy.svg", caption: "Cover illustration" },
      ],
    },
    {
      id: "travel-list-app",
      title: "Travel List App",
      category: "Frontend Web Development",
      summary:
        "A React application that helps users organise their travel packing items.",
      tech: ["React", "JavaScript", "GitHub", "Vercel"],
      links: {
        github: "https://github.com/HeinThuNyiNyi/C304-Travel-List-App",
        live: "https://c304-travel-list-app.vercel.app",
      },
      images: [
        { src: "/images/portfolio/travel-list-app.png", caption: "Screenshot of the live website" },
      ],
    },
    {
      id: "kpop-album-collection",
      title: "K-pop Album Collection",
      category: "Mobile Application Development",
      summary:
        "A mobile application developed for C346 coursework to organise and display K-pop albums.",
      tech: ["React Native", "Expo", "JavaScript"],
      links: {
        github:
          "https://github.com/HeinThuNyiNyi/C346-Mobile-App-Development/tree/master/WorkSpace/L10_KpopCollection_25028720",
      },
      images: [
        { src: "/images/portfolio/cover-kpop.svg", caption: "Cover illustration" },
      ],
    },
    {
      id: "boat-mobile-app",
      title: "Boat Mobile Application",
      category: "Mobile Application Development",
      summary:
        "A boat-themed mobile application demonstrating mobile interface development and reusable components.",
      tech: ["React Native", "Expo"],
      links: {
        github:
          "https://github.com/HeinThuNyiNyi/C346-Mobile-App-Development/tree/master/WorkSpace/L08_boat_25028720",
      },
      images: [
        { src: "/images/portfolio/cover-boat.svg", caption: "Cover illustration" },
      ],
    },
    {
      id: "pizza-react-website",
      title: "Pizza React Website",
      category: "Frontend Web Development",
      summary:
        "A React website demonstrating reusable components, component-based architecture and data-driven user interfaces.",
      tech: ["React", "JavaScript", "HTML", "CSS"],
      links: { github: "https://github.com/HeinThuNyiNyi/pizza-lesson7" },
      images: [
        { src: "/images/portfolio/cover-pizza.svg", caption: "Cover illustration" },
      ],
    },
  ],

  personal: [
    {
      id: "junniverse",
      title: "Junniverse",
      category: "Personal Portfolio · Creative Web Development",
      summary:
        "An immersive, cinematic space-inspired portfolio showcasing my technical capabilities, creativity, leadership, community contributions and personal journey.",
      sections: [
        {
          heading: "Development features",
          items: [
            "Cinematic spaceship introduction",
            "Interactive planetary environments",
            "Animated navigation",
            "Immersive space-inspired environments",
            "Responsive design",
            "Personal storytelling",
            "Interactive portfolio sections",
          ],
        },
      ],
      tech: [
        "React",
        "Vite",
        "Three.js",
        "React Three Fiber",
        "React Router",
        "Framer Motion",
        "JavaScript",
        "CSS",
      ],
      links: { github: "https://github.com/HeinThuNyiNyi/Junniverse" },
      images: [
        { src: "/images/portfolio/junniverse-home.jpg", caption: "The Junniverse Home page" },
      ],
    },
    // Future personal full-stack projects go here. Only add a project once
    // it exists; each can use: description, tech (frontend, backend and
    // database), sections (main features), images, links.github, links.live.
  ],
};

export const stations = [
  {
    id: "projects",
    name: "Projects Station",
    short: "Projects",
    tagline: "Competitions, academic work and personal builds.",
    accent: "84, 140, 255",
    groups: [
      {
        id: "competitions",
        title: "Competitions & Hackathons",
        items: PROJECTS.competitions,
      },
      {
        id: "in-class",
        title: "In-Class & Academic Projects",
        items: PROJECTS.inClass,
      },
      {
        id: "personal",
        title: "Personal Projects",
        items: PROJECTS.personal,
        note: "More independently built full-stack projects are on the way.",
      },
    ],
  },
  {
    id: "ccas",
    name: "CCA Station",
    short: "CCAs",
    tagline: "Clubs and communities I'm part of.",
    accent: "167, 139, 250",
    groups: [
      {
        id: "ccas",
        items: [
          {
            id: "soi-club",
            title: "School of Infocomm Club",
            subtitle: "Republic Polytechnic · School of Infocomm",
            category: "School Community",
            summary:
              "Part of the School of Infocomm community, taking part in school activities and student engagement.",
            description:
              "As a member of the School of Infocomm Club, I take part in the school's community life: joining school activities, engaging with fellow students and connecting with others who share an interest in technology. It keeps me involved beyond the classroom and part of a supportive community of infocomm students.",
            sections: [
              {
                heading: "Focus areas",
                items: [
                  "School of Infocomm community",
                  "School activities",
                  "Student engagement",
                ],
              },
            ],
            skills: ["Community involvement", "Teamwork", "Communication"],
            images: [
              { src: "/images/portfolio/cover-soi-club.svg", caption: "Cover illustration" },
            ],
          },
          {
            id: "student-council",
            title: "Student Council",
            subtitle: "Republic Polytechnic",
            category: "Student Leadership",
            summary:
              "Involved in student engagement and school community activities, growing as a leader along the way.",
            description:
              "Being part of the Student Council lets me contribute to student engagement and school community activities. It is also where I develop my leadership: communicating with different groups, collaborating with fellow students and supporting the wider student community.",
            sections: [
              {
                heading: "Focus areas",
                items: [
                  "Student engagement",
                  "School community activities",
                  "Personal leadership development",
                ],
              },
            ],
            skills: ["Communication", "Collaboration", "Student development"],
            images: [
              { src: "/images/portfolio/cover-student-council.svg", caption: "Cover illustration" },
            ],
          },
          {
            id: "service-learning-club",
            title: "Service-Learning Club",
            subtitle: "Republic Polytechnic",
            category: "Community Service",
            summary:
              "Taking part in meaningful community service and social initiatives.",
            description:
              "Through the Service-Learning Club, I take part in meaningful community service and social initiatives. It is where learning meets giving back: understanding the needs of different communities and contributing in ways that make a real difference.",
            sections: [
              {
                heading: "Focus areas",
                items: [
                  "Community service",
                  "Social initiatives",
                  "Learning through service",
                ],
              },
            ],
            skills: ["Empathy", "Social responsibility", "Community engagement"],
            images: [
              { src: "/images/portfolio/cover-service-learning.svg", caption: "Cover illustration" },
            ],
          },
          {
            id: "globalities",
            title: "Globalities",
            subtitle: "Republic Polytechnic",
            category: "Global Awareness",
            summary:
              "Exploring global awareness, cultural understanding and international affairs.",
            description:
              "Globalities is where I explore the world beyond my own: taking part in activities on global awareness, cultural understanding and international affairs. It broadens my perspective and helps me appreciate different cultures and global issues.",
            sections: [
              {
                heading: "Focus areas",
                items: [
                  "Global awareness",
                  "Cultural understanding",
                  "International affairs",
                ],
              },
            ],
            skills: ["Cultural awareness", "Global perspective", "Open-mindedness"],
            images: [
              { src: "/images/portfolio/cover-globalities.svg", caption: "Cover illustration" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "volunteering",
    name: "Volunteering Station",
    short: "Volunteering",
    tagline: "Giving back to the community through service and outreach.",
    accent: "35, 213, 232",
    groups: [
      {
        id: "volunteering",
        items: [
          {
            id: "purple-parade",
            title: "The Purple Parade",
            category: "Disability Inclusion",
            summary:
              "Joined The Purple Parade to celebrate and champion the inclusion of persons with disabilities.",
            description:
              "I joined The Purple Parade, a movement that celebrates the abilities of persons with disabilities and champions a more inclusive society. Standing among a sea of purple alongside fellow volunteers and supporters, I took part in community activities that raise awareness and show that everyone deserves to belong.",
            skills: ["Disability inclusion", "Social awareness", "Community spirit"],
            cover: { src: "/images/portfolio/cover-purple-parade.svg", caption: "Cover illustration" },
            images: [
              { src: "/images/portfolio/purple-parade-2.jpg", caption: "A sea of purple with fellow supporters" },
              { src: "/images/portfolio/purple-parade-1.jpg", caption: "Purple pom-poms and flags, ready to parade", fit: "contain" },
            ],
          },
          {
            id: "racial-harmony-day",
            title: "Racial Harmony Day",
            category: "Cultural Diversity",
            summary:
              "Took part in activities promoting cultural understanding, mutual respect and racial harmony.",
            description:
              "Racial Harmony Day celebrates what makes Singapore special: people of different races, cultures and beliefs living together in mutual respect. I took part in activities that promote cultural understanding and appreciation, helping to strengthen the bonds within our diverse community.",
            skills: ["Cultural diversity", "Community engagement", "Respect"],
            cover: { src: "/images/portfolio/cover-racial-harmony.svg", caption: "Cover illustration" },
            images: [],
          },
          {
            id: "ntuc-health",
            title: "NTUC Health: Seniors Engagement",
            category: "Elderly Well-being",
            summary:
              "Supported meaningful social interactions and engagement activities with senior citizens.",
            description:
              "With NTUC Health, I supported engagement activities for senior citizens, spending time with them through meaningful conversations and social interaction. It taught me patience, empathy and how much a little company can brighten someone's day.",
            skills: ["Elderly well-being", "Empathy", "Communication"],
            cover: { src: "/images/portfolio/cover-ntuc-health.svg", caption: "Cover illustration" },
            images: [],
          },
          {
            id: "dream-big-sg",
            title: "Dream Big SG",
            category: "Youth & Community",
            year: "2-day programme",
            summary:
              "A 6-hour, 2-day programme that gave me the courage to engage the public and broadened my view of our community.",
            description:
              "I volunteered in a 6-hour programme over two days to fulfil my volunteer time, but I was honoured to be part of Dream Big Singapore, which gave me the courage to engage with the public and broadened my perspective on our community. I am grateful to have had Ms Jeniffer alongside me, who gave me the spirit to spark my inner resilience for community interaction. As I embark on this journey, I hope to give more to the community rather than what I get from it.",
            sections: [
              {
                heading: "Highlights",
                items: [
                  "6 hours of volunteering across 2 days",
                  "Public engagement at the Dream Big Singapore booth",
                  "Youth engagement through creative arts and self-expression",
                ],
              },
            ],
            skills: ["Public engagement", "Resilience", "Youth development", "Community service"],
            cover: { src: "/images/portfolio/cover-dream-big.svg", caption: "Cover illustration" },
            images: [
              { src: "/images/portfolio/dream-big-1.jpg", caption: "With the Dream Big Singapore team" },
              { src: "/images/portfolio/dream-big-2.jpg", caption: "At the Dream Big Singapore booth" },
            ],
          },
          {
            id: "little-bits",
            title: "Little Bits Education",
            subtitle: "Robotics Education Volunteer · Bukit Canberra",
            category: "Robotics Education",
            year: "30 December",
            summary:
              "Spent 4 hours helping young children explore their creativity and passion for robotics.",
            description:
              "On 30 December, I passionately volunteered to help facilitate robotics education for young children. Throughout the 4 hours of volunteering, I had fun helping children discover their creativity and their passion to explore more of the robotics field. This was not just a volunteering opportunity; it was one of those memorable moments where I got to engage with young children and share skills and knowledge that will hopefully be useful to them.",
            sections: [
              {
                heading: "Highlights",
                items: [
                  "4 hours of hands-on robotics facilitation",
                  "Guided young children through building with robotics kits",
                  "Encouraged creativity and curiosity in technology",
                ],
              },
            ],
            skills: ["Teaching & facilitation", "Patience", "Robotics", "Communication"],
            cover: { src: "/images/portfolio/cover-little-bits.svg", caption: "Cover illustration" },
            images: [
              { src: "/images/portfolio/little-bits-2.jpg", caption: "Helping a young learner build with a robotics kit" },
              { src: "/images/portfolio/little-bits-1.jpg", caption: "Our volunteer team at Bukit Canberra" },
            ],
          },
          {
            id: "fresh-off-the-hook",
            title: "Fresh Off the Hook",
            category: "Elderly Engagement",
            summary:
              "Took part in service-learning activities with senior citizens, supporting meaningful interactions and social engagement.",
            description:
              "Through Fresh Off the Hook, I took part in service-learning activities with senior citizens. By creating meaningful interactions and encouraging social engagement, I learnt how to connect across generations and contribute to the well-being of our elderly community.",
            skills: ["Elderly engagement", "Community service", "Intergenerational connection"],
            cover: { src: "/images/portfolio/cover-fresh-off-the-hook.svg", caption: "Cover illustration" },
            images: [],
          },
          {
            id: "homeless-befriending",
            title: "Homeless Befriending",
            category: "Community Outreach",
            summary:
              "Took part in community outreach with individuals experiencing homelessness.",
            description:
              "Homeless befriending gave me the chance to reach out to individuals experiencing homelessness, listening to their stories and offering companionship. It opened my eyes to challenges that are often unseen, and strengthened my belief in treating everyone with dignity, compassion and kindness.",
            skills: ["Compassion", "Social awareness", "Empathy", "Interpersonal communication"],
            cover: { src: "/images/portfolio/cover-homeless-befriending.svg", caption: "Cover illustration" },
            images: [],
          },
          {
            id: "rp-open-house",
            title: "Republic Polytechnic Open House",
            category: "Educational Outreach",
            summary:
              "Volunteered in educational outreach, supporting prospective students and visitors during the school's Open House.",
            description:
              "At Republic Polytechnic's Open House, I volunteered alongside fellow students and staff to welcome prospective students and visitors and share what student life and learning at RP are like. Visitors could explore hands-on experiences such as the Cyber Escape Room.",
            skills: ["Student engagement", "Communication", "Educational outreach"],
            cover: { src: "/images/portfolio/cover-open-house.svg", caption: "Cover illustration" },
            images: [
              { src: "/images/portfolio/open-house-1.jpg", caption: "With fellow student volunteers and staff", fit: "contain" },
              { src: "/images/portfolio/open-house-2.jpg", caption: "With the team at the Cyber Escape Room" },
            ],
          },
          {
            id: "early-admission-exercise",
            title: "Early Admission Exercise",
            subtitle: "Republic Polytechnic",
            category: "Student Outreach",
            summary:
              "Supported Republic Polytechnic's Early Admission Exercise, helping welcome prospective students.",
            description:
              "I volunteered to support Republic Polytechnic's Early Admission Exercise, helping to welcome prospective students at the Diploma in Information Technology booth. Visitors could try PROMPTR, an AI deepfake detection game, and get a feel for what studying IT at RP is like as they take their next step into polytechnic life.",
            skills: ["Student engagement", "Teamwork", "Communication"],
            cover: { src: "/images/portfolio/cover-early-admission.svg", caption: "Cover illustration" },
            images: [
              { src: "/images/portfolio/early-admission-1.jpg", caption: "At the Diploma in IT booth showcasing PROMPTR" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "leadership",
    name: "Leadership Station",
    short: "Leadership",
    tagline: "Roles and experiences that shaped my growth.",
    accent: "245, 199, 107",
    groups: [
      {
        id: "leadership",
        items: [
          {
            id: "dtech-bonding",
            title: "DTECH Bonding Event",
            subtitle: "Student Facilitator",
            year: "2026",
            summary:
              "Helped facilitate a full-day bonding event that strengthened relationships and teamwork across the DTECH community.",
            description:
              "As a student facilitator, I helped run a full-day bonding event that brought the DTECH community together. From guiding team activities to keeping more than 60 participants energised, I worked alongside fellow student leaders and lecturers to create a day full of teamwork, laughter and new friendships.",
            sections: [
              {
                heading: "Responsibilities and highlights",
                items: [
                  "Supported a programme running from approximately 9 AM to 5 PM.",
                  "Facilitated activities involving five teams of approximately seven to ten participants each.",
                  "Assisted with refreshments for more than 60 participants.",
                  "Encouraged teamwork and communication.",
                  "Collaborated with fellow student leaders and lecturers.",
                  "Helped strengthen relationships within the DTECH community.",
                ],
              },
            ],
            skills: ["Facilitation", "Event coordination", "Teamwork", "Communication"],
            cover: { src: "/images/portfolio/cover-dtech-bonding.svg", caption: "Cover illustration" },
            images: [
              { src: "/images/portfolio/dtech-bonding-1.jpg", caption: "The DTECH community, student leaders and lecturers together" },
            ],
          },
          {
            id: "opsl",
            title: "Orientation Programme Student Leader (OPSL)",
            subtitle: "Republic Polytechnic",
            summary:
              "Supported incoming students during their transition into polytechnic life.",
            description:
              "As an Orientation Programme Student Leader, I helped welcome freshmen to Republic Polytechnic. I guided my group through games and activities, answered their questions about school life and helped them make their first friends, so that their first days at RP felt exciting rather than overwhelming.",
            skills: [
              "Student facilitation",
              "Communication",
              "Teamwork",
              "Relationship building",
              "Adaptability",
            ],
            cover: { src: "/images/portfolio/cover-opsl.svg", caption: "Cover illustration" },
            images: [
              { src: "/images/portfolio/opsl-1.jpg", caption: "With fellow orientation student leaders", fit: "contain" },
            ],
          },
          {
            id: "cip-camp-2026",
            title: "Common ICT Programme Camp 2026",
            subtitle: "Student Helper · Republic Polytechnic, School of Infocomm",
            year: "2026",
            summary:
              "Returned as a Year 2 DTECH student to support Year 1 Common ICT Programme students during their camp.",
            description:
              "Having been a Common ICT Programme student myself, I came back as a Year 2 DTECH student helper to give the new Year 1 cohort the same warm start I had. I supported camp activities, engaged with juniors and helped run Debug the Melody, a creative challenge with Boomwhackers that turned debugging into music.",
            sections: [
              {
                heading: "Contributions",
                items: [
                  "Supported camp activities.",
                  "Assisted with junior student engagement.",
                  "Contributed to the Debug the Melody activity involving Boomwhackers.",
                  "Encouraged collaboration and creativity.",
                  "Worked alongside fellow student helpers and lecturers.",
                ],
              },
            ],
            skills: ["Mentoring", "Student engagement", "Teamwork", "Creativity"],
            cover: { src: "/images/portfolio/cover-cip-camp.svg", caption: "Cover illustration" },
            images: [
              { src: "/images/portfolio/cip-camp-1.jpg", caption: "The CIP Camp 2026 cohort with student helpers and lecturers" },
              { src: "/images/portfolio/cip-camp-2.jpg", caption: "With fellow student helpers in the lecture theatre" },
            ],
          },
          {
            id: "cip-diploma-sharing",
            title: "CIP Diploma Sharing",
            subtitle: "Republic Polytechnic, School of Infocomm",
            summary:
              "Took part in the Common ICT Programme (CIP) Diploma Sharing.",
            // Details to be supplied
            moreSoon: true,
            cover: { src: "/images/portfolio/cover-cip-diploma-sharing.svg", caption: "Cover illustration" },
            images: [],
          },
          {
            id: "international-student-welcome",
            title: "International Student Welcome",
            subtitle: "Student Facilitator",
            summary:
              "Served as a student facilitator at the International Student Welcome.",
            // Details to be supplied
            moreSoon: true,
            cover: { src: "/images/portfolio/cover-international-welcome.svg", caption: "Cover illustration" },
            images: [],
          },
          {
            id: "tgmun-ay26",
            title: "TGMUN AY26: Model United Nations",
            subtitle: "France Representative · United Nations Security Council",
            year: "30 Sep – 1 Oct 2026",
            summary:
              "Represented France on the UN Security Council, addressing the Belarus–European border crisis.",
            description:
              "Over two days at The Globalites Model United Nations, I served as a delegate of the French Republic on the United Nations Security Council alongside a fellow delegate. We debated the Belarus–European Border Crisis, negotiating with other nations on border security, humanitarian protection and international cooperation, and worked towards resolutions that balanced national interests with human rights.",
            sections: [
              {
                heading: "Committee details",
                items: [
                  "Committee: United Nations Security Council",
                  "Country represented: France",
                  "Topic: Belarus–European Border Crisis",
                ],
              },
            ],
            skills: [
              "Public speaking",
              "Diplomacy",
              "Negotiation",
              "Critical thinking",
              "International affairs",
              "Collaborative problem-solving",
            ],
            cover: { src: "/images/portfolio/cover-tgmun.svg", caption: "Cover illustration" },
            images: [
              { src: "/images/portfolio/tgmun-delegate-cards.jpg", caption: "Delegate cards for the French Republic", fit: "contain" },
              { src: "/images/portfolio/tgmun-certificate.jpg", caption: "Certificate of Participation", fit: "contain" },
            ],
          },
        ],
      },
    ],
  },
];

// Total number of items in a station (used for the count under it)
export function countItems(station) {
  return station.groups.reduce((sum, group) => sum + group.items.length, 0);
}
