// Edit project content here. Keep each id unique.
const projects = [
    {
        "category": "games",
        "title": "The Light at Dusk",
        "style": "dusk",
        "tag": "Narrative · System Design",
        "overview": "A nostalgic, liminal experience in which the player embarks on a cathartic and introspective journey through their life's memories in the moments before passing away.",
        "cover": "PortfolioAssets/Images/dusk.png",
        "video": "StreamingAssets/Videos/dusk.mp4",
        "itchURL": "",
        "sections": [
            {
                "heading": "System Design",
                "text": "The game is a single-player walking simulator that incorporates narrative-driven mini-games to create an emotional catharsis.\n\nInspired by the phenomenon of life flashing before one's eyes, the experience is structured around a series of fragmented memories. Each memory functions as a self-contained vignette with distinct gameplay mechanics, maintaining player engagement while reinforcing the emotional significance of each narrative stage.\n\nRather than treating mini-games as separate gameplay, I designed interactions as narrative devices, allowing players to experience the protagonist's emotional journey through their own actions.",
                "image": "PortfolioAssets/Images/dusk/duskflowchart.png",
                "layout": "stack"
            },
            {
                "heading": "Mechanics as Narrative",
                "layout": "heading"
            },
            {
                "heading": "Fishing — Nostalgia",
                "text": "Fishing represents the innocence of the protagonist's childhood and the emotional bonds between family members. Through its slow-paced and repetitive interactions, the mechanic evokes a sense of serenity and nostalgia.",
                "image": "PortfolioAssets/Images/dusk/fishing.png",
                "layout": "right"
            },
            {
                "heading": "Typing — Reflection",
                "text": "At this stage of the protagonist's life, his family begins to fall apart. Typing transforms the passive experience of reading a narrative into an active process of reflection. By physically typing out the protagonist's words, players embody his repetitive work routine, experiencing how his devotion to work gradually leads to the neglect of his family. The mechanic reinforces the emotional disconnect between his professional ambitions and personal relationships.",
                "image": "PortfolioAssets/Images/dusk/typing.png",
                "layout": "left"
            },
            {
                "heading": "Scratching Lottery Tickets — Desperation",
                "text": "The protagonist's later life is defined by an insatiable desire for more, driven by the belief that money could resolve all his problems. Repeatedly scratching lottery tickets reflects his growing desperation and relentless pursuit of fulfilment.\n\nUnexpected visual glitches introduce other scratchable objects, such as his son's college savings, his wife's tumour report, and his family photograph. By applying the same gambling mechanic to these deeply personal objects, the boundaries between financial desire and emotional loss begin to blur, revealing the destructive consequences of his obsession.",
                "image": "PortfolioAssets/Images/dusk/scratching.png",
                "layout": "stack"
            },
            {
                "heading": "My Contributions",
                "text": "System Design · Narrative Design · 2D Art · Sound Design · Programming"
            },
            {
                "heading": "Team",
                "text": "A collaborative project developed by Joy Yu, Rui Xu, James Li, and Darren Ma."
            }
        ],
        "id": "dusk-mechanics"
    },
    {
        "id": "love-mechanics",
        "category": "games",
        "title": "Love, Actually?",
        "style": "love",
        "tag": "Interaction · Psychology",
        "overview": "A physically interactive dating game and exploratory psychology experiment that investigates the factors influencing interpersonal attraction. Through narrative choices, physical cards, and a character-specific affection system, the game explores how players approach romantic relationships and develop preferences.",

        "cover": "PortfolioAssets/Images/love.png",
        "video": "StreamingAssets/Videos/love.mp4",
        "itchURL": "",

        "sections": [
            {
                "heading": "System Design",
                "text": "The game incorporates six psychological factors of attraction:\n\n• Physical Attraction\n• Propinquity\n• Similarity\n• Scarcity\n• Social Comparison\n• Affective Influences",
                "image": "PortfolioAssets/Images/love/physicalbox.png",
                "layout": "right"
            },
            {
                "heading": "",
                "text": "Each factor is represented by a physical RFID card that players use to interact with and pursue different characters. Psychological concepts are translated into actionable gameplay mechanics, allowing players to explore different approaches to interpersonal attraction.",
                "image": "PortfolioAssets/Images/love/cards.png",
                "layout": "stack"
            },
            {
                "heading": "Design Goals",
                "layout": "heading"
            },
            {
                "heading": "Encouraging Deliberation",
                "text": "The physical card interface introduces intentional friction into the decision-making process. Unlike conventional digital dialogue selections, players must physically examine and select a card before committing to a decision. This interaction encourages more thoughtful choices while aiming to reduce habitual and impulsive selections.",
                "layout": "subsection"
            },
            {
                "heading": "Supporting Playful Exploration",
                "text": "Engaging visuals, character-specific dialogue, and unpredictable interactions encourage curiosity and experimentation. The playful nature of the experience allows players to explore psychological concepts through interaction rather than direct instruction.",
                "layout": "subsection"
            },
            {
                "heading": "Facilitating a Safe Space",
                "text": "The game creates an intimate and private environment in which players can explore romantic preferences and relationship dynamics without the social pressure associated with real-life interactions.",
                "layout": "subsection"
            },
            {
                "heading": "Character-Specific Affection System",
                "text": "Each character has a unique distribution of attraction preferences, represented through a weighted affection system. The same card generates different levels of affection depending on the character it is used on.",
                "image": "PortfolioAssets/Images/love/charactersystem.png",
                "layout": "stack"
            },
            {
                "heading": "",
                "text": "To prevent players from relying on a single strategy, each in-game day favors a particular factor of attraction, temporarily increasing its effectiveness and encouraging players to diversify their choices.\n\nThis creates a dynamic relationship between individual preferences, situational influences, and player decisions, reflecting the complexity of interpersonal attraction.",
                "images": [
                    "PortfolioAssets/Images/love/day3.png",
                    "PortfolioAssets/Images/love/day4.png"
                ],
                "layout": "gallery"
            },
            {
                "heading": "Psychological Experiment",
                "layout": "heading"
            },
            {
                "heading": "Research Question",
                "text": "How do individuals prioritize different factors of attraction when pursuing romantic relationships, and how do their behavioral choices relate to their character preferences?",
                "layout": "subsection"
            },
            {
                "heading": "Experimental Design",
                "text": "The dating game serves as an interactive environment for observing player behavior. Instead of directly asking participants which factors they consider most important in romantic relationships, the system collects behavioral data through their card selections throughout the experience.\n\nThe character-specific affection weights and daily modifiers introduce different conditions under which players make romantic decisions.",
                "layout": "subsection"
            },
            {
                "heading": "Behavioral Data Collection",
                "text": "Throughout the experience, the system records:\n\n• The frequency of each factor of attraction selected by the player.\n• The accumulated affection level with each character.\n• The player's favorite character and that character's attraction preferences.",
                "layout": "subsection"
            },
            {
                "heading": "Comparative Analysis",
                "text": "At the end of the game, the system presents the player's three most frequently selected factors alongside their favorite character's preferred factors of attraction.\n\nThis comparison is designed to explore whether players tend to favor characters who share similar attraction preferences, as well as whether their behavioral choices align with their perceived romantic preferences.\n\nRather than treating the final outcome as a conventional winning or losing condition, the system presents it as an opportunity for psychological interpretation and self-discovery.",
                "images": [
                    "PortfolioAssets/Images/love/dailysummary.png",
                    "PortfolioAssets/Images/love/finalsummary.png"
                ],
                "layout": "gallery-summary"
            },
            {
                "heading": "My Contributions",
                "text": "System Design · 2D Art · Sound Design · Programming",
                "layout": "stack"
            },
            {
                "heading": "Team",
                "text": "A collaborative project developed by Joy Yu, Nataly Li, and Saun Chen.",
                "layout": "subsection"
            }
        ]
    },
    {
        "category": "art",
        "title": "RAVEPoser",
        "style": "rave",
        "tag": "2D Art · Animation",
        "overview": "A rave-inspired game combining hand-drawn animation and rhythmic interaction.",
        "cover": "PortfolioAssets/Images/raveposer.png",
        "video": "StreamingAssets/Videos/RAVEPoser.mp4",
        "itchURL": "",
        "sections": [
            {
                "heading": "Art Direction",
                "text": "Playful black-and-white cartoons contrast with more realistic drinking animations and a colorful disco sequence.",
                "image": "",
                "audio": ""
            },
            {
                "heading": "Animation",
                "text": "Two-frame animations at one frame per second create a deliberately sketchy visual rhythm.",
                "image": "",
                "audio": ""
            },
            {
                "heading": "Interactive Animation",
                "text": "Holding and releasing the mouse controls drinking, with transitional animation states. Six background dances are randomized and repeat in four-loop patterns.",
                "image": "",
                "audio": ""
            },
            {
                "heading": "Contributions",
                "text": "Solo project: 2D art, system design, sound design and programming.",
                "image": "",
                "audio": ""
            }
        ],
        "id": "raveposer"
    },
    {
        "category": "art",
        "title": "Forest project",
        "style": "forest",
        "tag": "2D Art · Creature Design",
        "overview": "A quiet forest-growing experience exploring pain and growth through organic forms.",
        "cover": "PortfolioAssets/Images/forest.png",
        "video": "StreamingAssets/Videos/forest.mp4",
        "itchURL": "",
        "sections": [
            {
                "heading": "Art Direction",
                "text": "Blood, ash and tears become the materials from which a forest grows. Sketchy lines and muted red, gray and blue creatures evoke an intimate, dreamlike atmosphere.",
                "image": "",
                "audio": ""
            },
            {
                "heading": "Creature Design",
                "text": "Natural forms and bodily motifs develop into increasingly complex creatures.",
                "image": "",
                "audio": ""
            },
            {
                "heading": "Animation",
                "text": "Subtle two-frame creature loops and a five-frame blinking animation bring the scene to life.",
                "image": "",
                "audio": ""
            }
        ],
        "id": "forest"
    },
    {
        "category": "sound",
        "title": "Delivercoo",
        "style": "delivery",
        "tag": "Music · Environmental Audio",
        "overview": "Original electronic music and urban soundscapes for a fast-paced pigeon pizza delivery game set in New York City.",
        "cover": "PortfolioAssets/Images/delivercoo.png",
        "video": "StreamingAssets/Videos/delivercoo.mp4",
        "itchURL": "",
        "sections": [
            {
                "heading": "Title Music",
                "text": "A 120 BPM track combines electronic and acoustic textures, drum kit changes and DJ scratches.",
                "image": "",
                "audio": ""
            },
            {
                "heading": "Main Scene Music",
                "text": "A 140 BPM Jersey club-inspired track incorporates car horns, a restaurant bell and a processed voice sample.",
                "image": "",
                "audio": ""
            },
            {
                "heading": "Environmental Sound",
                "text": "Street crowds, cars, skaters and subway ambience establish the city. Movement sounds respond to player actions.",
                "image": "",
                "audio": ""
            },
            {
                "heading": "Team",
                "text": "Joy Yu, Rui Xu, Paige Nanjo, Serena Li, Casey Varnelis.",
                "image": "",
                "audio": ""
            }
        ],
        "id": "delivercoo-sound"
    },
    {
        "category": "sound",
        "title": "The Light at Dusk",
        "style": "dusk",
        "tag": "Music · Auditory Storytelling",
        "overview": "Original soundtracks and soundscapes connect memory, repetition and emotion.",
        "cover": "PortfolioAssets/Images/dusk.png",
        "video": "StreamingAssets/Videos/dusk.mp4",
        "itchURL": "",
        "sections": [
            {
                "heading": "Sound Direction",
                "text": "Diegetic sounds ground the memories, while non-diegetic music shapes the liminal space and ending.",
                "image": "",
                "audio": ""
            },
            {
                "heading": "Musical Direction",
                "text": "Three related soundtracks develop a shared musical identity. The title uses reverb, delay and a heartbeat; the liminal scene uses soft keys and bells; the ending accelerates from 130 to 200 BPM before sudden silence.",
                "image": "",
                "audio": ""
            },
            {
                "heading": "Auditory Storytelling",
                "text": "Unseen voices evoke absence. Ear ringing connects blink transitions, while repetitive fishing, typing and scratching sounds reinforce the narrative.",
                "image": "",
                "audio": ""
            }
        ],
        "id": "dusk-sound"
    }
];
