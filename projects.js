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
        "id": "rave-art",
        "category": "art",
        "title": "Rave Poser",
        "style": "rave",
        "tag": "2D Art · Animation",

        "overview": "Rave Poser is a single-player rhythm game in which players experience a local rave through the perspective of a young girl. Players match the beat, immerse themselves in the music, and enjoy the atmosphere of the rave.",

        "cover": "PortfolioAssets/Images/raveposer.png",
        "video": "StreamingAssets/Videos/RAVEPoser.mp4",
        "itchURL": "",

        "sections": [
            {
                "heading": "Art Direction",
                "text": "I adopted a minimalist black-and-white cartoon style to capture the playful energy of rave culture rather than presenting a realistic depiction of nightlife. The visual direction emphasizes enjoyment and self-expression.\n\nWhen the protagonist chooses to drink, the art style shifts toward more realistic human proportions. This visual contrast introduces a more serious tone, emphasizing the potential negative consequences of alcohol consumption, which mechanically increases the game's difficulty and can eventually end the game.\n\nTo balance environmental liveliness with gameplay readability, a visual hierarchy is established through color, contrast, and movement. The background dancers are rendered as muted silhouettes, while the protagonist and DJ retain distinct white outlines. Highly saturated colors are reserved for rhythm indicators and performance feedback, directing the player's attention toward time-sensitive interactions without sacrificing the energetic atmosphere of the rave.",
                "layout": "stack"
            },
            {
                "heading": "Animation Style",
                "text": "I adopted a two-frame looping animation style to establish a consistent, playful visual identity. By carefully controlling the timing of each frame, I aimed to minimize distracting visual jitter while preserving the charm of limited animation.\n\nRather than pursuing realistic, fluid movement, this limited animation establishes a distinctive hand-drawn aesthetic. Subtle line boil creates a sense of continuous movement, bringing otherwise static illustrations to life. This technique extends beyond character animation to environmental elements, creating an animated world that feels energetic even when the player is not actively interacting with it. This approach also reduced production time, allowing me to animate a greater variety of environmental elements.",
                "layout": "stack"
            },
            {
                "heading": "Interactive Character Animation",
                "text": "The drinking sequence is designed around the player's continuous input. Players hold the mouse button to drink and can release it at any moment to stop. To accommodate this interaction, I divided the animation into four distinct states: holding, pre-drinking, drinking, and death.",
                "image": "PortfolioAssets/Images/raveposer/drinking spritesheet1.png",
                "layout": "stack"
            },
            {
                "heading": "",
                "text": "The pre-drinking animation serves as a transitional movement, creating anticipation when entering the drinking state. When played in reverse, it allows the character to return naturally to the holding position.",
                "images": [
                    "PortfolioAssets/Images/raveposer/dead spritesheet.png",
                    "PortfolioAssets/Images/raveposer/drinking animator.png"
                ],
                "layout": "gallery"
            },
            {
                "heading": "",
                "text": "Through an animation state machine, these individual sequences are connected to create responsive transitions while maintaining visual continuity. Rather than treating animation as a purely visual element, it is integrated directly into the gameplay system, allowing character movement to communicate player actions and their consequences.",
                "layout": "subsection"
            },
            {
                "heading": "Procedural Dance Animation",
                "text": "To maintain visual variety during the rhythm gameplay, I created six distinct dance animations that are selected randomly. Without relying on dialogue or detailed facial expressions, the protagonist communicates her enjoyment of music through body language. Distinct arm gestures, body orientations, and expressive poses create variation in her dancing.",
                "images": [
                    "PortfolioAssets/Images/raveposer/dance animator.png",
                    "PortfolioAssets/Images/raveposer/dance code.png"
                ],
                "layout": "gallery"
            },
            {
                "heading": "",
                "text": "Each dance cycle repeats four times before transitioning to another, creating recognizable movement patterns inspired by the four-beat structure commonly found in dance music. This combination of handcrafted animation loops and randomized sequencing reduces visual repetition while maintaining the energetic atmosphere of the rave.",
                "image": "PortfolioAssets/Images/raveposer/dance spritesheet.png",
                "layout": "stack"
            },
            {
                "heading": "",
                "images": [
                    "PortfolioAssets/Images/raveposer/dance1.png",
                    "PortfolioAssets/Images/raveposer/dance2.png",
                    "PortfolioAssets/Images/raveposer/dance3.png"
                ],
                "layout": "gallery-three"
            },
            {
                "heading": "Solo Project",
                "text": "2D Art · 2D Animation · System Design · Sound Design · Programming",
                "layout": "stack"
            }
        ]
    },
        {
        "id": "forest-art",
        "category": "art",
        "title": "Human Forest",
        "style": "forest",
        "tag": "2D Art · Creature Design · Animation",

        "overview": "An idle game in which a surreal forest gradually grows from blood, ash, and tears. Players can interact with the environment by dragging objects and adjusting their viewpoint, immersing themselves in a slow-paced, contemplative experience.",

        "cover": "PortfolioAssets/Images/forest.png",
        "video": "StreamingAssets/Videos/forest.mp4",
        "itchURL": "",

        "sections": [
            {
                "heading": "Art Direction",
                "text": "The entire game serves as a visual metaphor for pain and growth. A girl rendered in unstable, hand-drawn lines repeatedly opens and closes her eyes, suggesting a state between dreaming and consciousness.\n\nThe creatures inhabiting the forest are manifestations of her imagination and physical pain, originating from blood, ash, and tears. By combining familiar botanical silhouettes with visceral bodily elements, I aimed to create creatures that feel simultaneously natural and unsettling. Their ambiguity reflects the coexistence of suffering and growth.\n\nI adopted a loose, sketch-like aesthetic to capture this ambiguous state of mind. Red, gray, and blue establish a consistent visual language for the creatures, while their organic forms draw inspiration from seeds, grass, trees, flowers, and rocks.",
                "layout": "stack"
            },
            {
                "heading": "Creature Design",
                "text": "The creatures follow a hierarchical evolution system, gradually transforming from simple materials into increasingly complex organic forms.\n\nEach evolved creature inherits visual characteristics from its original materials, preserving recognizable elements through color, texture, and shape. These characteristics are combined with natural forms to create surreal organisms that exist somewhere between the familiar and the unsettling.",
                "image": "PortfolioAssets/Images/forest/evolve.png",
                "layout": "stack"
            },
            {
                "heading": "",
                "text": "As the creatures evolve, their original associations with pain gradually become less recognizable, transforming into increasingly elaborate forms of life. This visual transformation serves as a metaphor for how people internalize pain and gradually transform it into something more bearable.",
                "layout": "subsection"
            },
            {
                "heading": "Animation",
                "text": "I adopted a two-frame looping animation technique throughout the environment. Subtle variations between hand-drawn frames create an organic sense of movement, giving the impression that the forest is continuously breathing and growing.\n\nThe girl in the background follows a five-frame animation sequence, repeatedly opening and closing her eyes. The spawning of new objects is synchronized with the fourth frame of her animation, establishing a visual connection between her physical presence and the imaginary forest.",
                "image": "PortfolioAssets/Images/forest/wakeup%20spritesheet.png",
                "layout": "stack"
            },
            {
                "heading": "",
                "text": "Rather than emphasizing dramatic gestures or exaggerated movement, I intentionally kept the animations restrained. The subtle motion and repetitive pacing contribute to an intimate, melancholic atmosphere, allowing players to observe the gradual transformation of the environment.",
                "layout": "subsection"
            },
            {
                "heading": "Solo Project",
                "text": "2D Art · 2D Animation · System Design · Sound Design · Programming",
                "layout": "stack"
            }
        ]
    },
        {
        "id": "delivercoo-sound",
        "category": "sound",
        "title": "Delivercoo",
        "style": "delivery",
        "tag": "Music · Environmental Audio",
        "overview": "A single-player speedrunning game in which players take on the role of a pigeon delivering pizzas across New York City before an approaching storm intensifies. Players must navigate different routes, complete tasks, and maintain the quality of their pizzas under time pressure.",
        "cover": "PortfolioAssets/Images/delivercoo.png",
        "video": "StreamingAssets/Videos/delivercoo.mp4",
        "itchURL": "",
        "sections": [
            {
                "heading": "Sound Direction",
                "text": "The game embraces a humorous, chaotic, and fast-paced atmosphere. Players must balance multiple responsibilities while navigating the unpredictable urban environment.\n\nTo complement this experience, I designed an energetic and playful soundtrack that reinforces the urgency of pizza delivery while maintaining the game's lighthearted personality. The overall sound direction combines electronic music, unconventional sound samples, and layered environmental audio.",
                "image": "",
                "audio": ""
            },
            {
                "heading": "Title Music",
                "text": "The title music is composed at 120 BPM, establishing an energetic atmosphere before the gameplay begins.\n\nThe composition consists of seven tracks, combining instrumental sounds with electronic synthesizers to create a playful and layered sonic identity.\n\nWhile the underlying drum pattern remains consistent, the drum kit alternates after eight bars. This introduces timbral variation without disrupting the rhythmic continuity, reducing the monotony of repetition.\n\nDJ scratching is used as a transitional element between different sections, creating a playful connection between contrasting instrumental textures.",
                "image": "PortfolioAssets/Images/delivercoo/title music.png",
                "audio": "PortfolioAssets/Audio/delivercoo/title.mp3"
            },
            {
                "heading": "Main Scene Music",
                "text": "The main gameplay soundtrack increases the tempo to 140 BPM to reinforce the urgency and chaotic energy.\n\nCompared to the title music, the composition features nine tracks with more melodic and harmonic layers. I incorporated a Jersey Club-inspired drum pattern, drawing on the regional club music culture associated with the New York metropolitan area.\n\nShort chord patterns create a more rhythmic and energetic texture. To maintain sonic consistency between the title and gameplay music, I reused the Brainfreeze drum kit and the eight-bar drum kit alternation structure.\n\nEnvironmental sounds, including car horns and restaurant bells, are incorporated as musical transition elements. A pitch-processed vocal sample saying “I want pizza” further reinforces the humorous identity of the game.\n\nBy integrating recognizable everyday sounds into the composition, I aimed to blur the boundary between the soundtrack and the urban environment.",
                "image": "PortfolioAssets/Images/delivercoo/main scene music.png",
                "audio": "PortfolioAssets/Audio/delivercoo/MainSong.mp3"
            },
            {
                "heading": "Environmental Sound",
                "text": "To create a lively urban soundscape, I implemented spatial audio for environmental elements such as moving cars, pedestrians, skaters, and subway stations.\n\nThese sounds are positioned within the 3D environment, allowing their presence and intensity to change according to the player's location.\n\nA continuous layer of city ambience plays alongside the soundtrack, maintaining a consistent sense of place while localized sound sources introduce environmental variation.",
                "image": "",
                "audio": ""
            },
            {
                "heading": "Interactive Movement Audio",
                "text": "Different modes of transportation are accompanied by distinct movement sounds. Walking, cycling, and skateboarding each have their own sonic identity, reinforcing the physical characteristics of the player's movement.\n\nMovement sounds respond dynamically to player input, strengthening the connection between player actions and auditory feedback.\n\nTogether, these interactive audio layers contribute to a responsive and immersive urban environment.",
                "image": "",
                "audio": ""
            },
            {
                "heading": "My Contributions",
                "text": "Sound Design · 2D Art · 2D Animation · System Design",
                "image": "",
                "audio": ""
            },
            {
                "heading": "Team",
                "text": "A collaborative project developed by Joy Yu, Rui Xu, Paige Nanjo, Serena Li, and Casey Varnelis.",
                "image": "",
                "audio": ""
            }
        ]
    },
        {
        "id": "dusk-sound",
        "category": "sound",
        "title": "The Light at Dusk",
        "style": "dusk",
        "tag": "Music · Auditory Storytelling",
        "overview": "A nostalgic, liminal experience in which the player embarks on a cathartic and introspective journey through their life's memories in the moments before passing away.",
        "cover": "PortfolioAssets/Images/dusk-sound.png",
        "video": "StreamingAssets/Videos/dusk.mp4",
        "itchURL": "",
        "sections": [
            {
                "heading": "Sound Direction",
                "text": "The sound direction centers on nostalgia, loss, and catharsis. The game consists of five environments: three memories representing childhood, adulthood, and middle age, a liminal space connecting these memories, and a final sequence.\n\nI intentionally separated diegetic and non-diegetic sound to distinguish lived experiences from the protagonist's internal psychological state.\n\nDiegetic environmental sounds dominate the memory sequences, grounding players in the protagonist's past and creating a sense of presence. Non-diegetic music is primarily used in the liminal space and ending sequence, emphasizing their emotional and psychological significance.\n\nThe music within the liminal space is inspired by the experience of hearing music internally while immersed in one's thoughts. Rather than representing a physical location, the space exists within the protagonist's consciousness.",
                "image": "",
                "audio": ""
            },
            {
                "heading": "Musical Direction",
                "text": "The three original soundtracks share a recurring harmonic progression in D major, balancing warmth and tranquility with an underlying sense of melancholy.\n\nBy maintaining a consistent harmonic foundation while varying instrumentation, tempo, and texture, I aimed to establish musical coherence and develop a recognizable emotional identity throughout the experience.",
                "image": "",
                "audio": ""
            },
            {
                "heading": "Title Music",
                "text": "The title music features a minimalist arrangement of three tracks. Extensive reverb and delay create a hollow, spacious soundscape, reflecting the emptiness of the game's mountainous environment.\n\nA subtle heartbeat is layered beneath the instrumental sounds, foreshadowing the game's central themes of life and mortality.\n\nThe sparse instrumentation establishes a sense of isolation and uncertainty before the narrative begins.",
                "image": "PortfolioAssets/Images/dusk/title.png",
                "audio": "PortfolioAssets/Audio/dusk/title.mp3"
            },
            {
                "heading": "Liminal Space Music",
                "text": "The electronic synthesizers introduced in the title music are replaced with acoustic-style instrumentation, creating a softer and more nostalgic atmosphere. The slow tempo encourages players to move through the environment without urgency, allowing time for contemplation.\n\nThe arrangement introduces melodic elements through three instrumental textures: soft keys, piano-like keys, and bells. The soft keys enrich the harmonic layers, while the bells introduce a delicate, airy quality to the composition.\n\nAfter two repetitions, an alternative chord progression introduces harmonic variation. Sparse bell sounds remain prominent in this section, functioning almost as environmental ambience rather than conventional melodic instrumentation.",
                "image": "PortfolioAssets/Images/dusk/main.png",
                "audio": "PortfolioAssets/Audio/dusk/Main ver2.mp3"
            },
            {
                "heading": "Ending Music",
                "text": "The ending soundtrack is composed specifically around the timing and visual progression of the final cutscene.\n\nThe tempo gradually accelerates from 130 BPM to 200 BPM, creating an increasing sense of urgency as the protagonist approaches the moment of accepting his death. A ticking clock is introduced as an additional rhythmic layer, emphasizing the passage of time.\n\nThe piano and pad textures are replaced with string instruments, whose sustained dynamics and fluid, expressive qualities intensify the emotional character of the recurring chord progression.\n\nRather than following a conventional pattern of musical tension and release throughout the composition, the arrangement continuously accumulates instrumental layers, volume, and reverberation toward a single emotional climax.\n\nAt the final moment, the music ends abruptly without a gradual fade-out. This sudden transition from accumulated sonic intensity to silence is intended to create a cathartic release.",
                "image": "PortfolioAssets/Images/dusk/ending.png",
                "audio": "PortfolioAssets/Audio/dusk/EndingNew.mp3"
            },
            {
                "heading": "Auditory Storytelling",
                "text": "The memory sequences intentionally incorporate distant human voices, despite the absence of visible people in the environment.\n\nThis contrast between auditory presence and visual absence reinforces the feeling of revisiting a past that no longer exists. The voices function as traces of lost experiences, suggesting a world that once surrounded the protagonist.\n\nIn contrast, the childhood fishing sequence excludes background human voices. The mother's physical presence and the quieter environmental soundscape create a more intimate atmosphere, emphasizing the personal connection between the two characters.",
                "image": "",
                "audio": ""
            },
            {
                "heading": "My Contributions",
                "text": "Sound Design · System Design · Narrative Design · 2D Art · Programming",
                "image": "",
                "audio": ""
            },
            {
                "heading": "Team",
                "text": "A collaborative project developed by Joy Yu, Rui Xu, James Li, and Darren Ma.",
                "image": "",
                "audio": ""
            }
        ]
    }
];
