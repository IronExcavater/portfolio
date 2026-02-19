export interface Profile {
  name: string
  location: string
  email: string
  phone: string
  githubUsername: string
  links: {
    linkedin: string
    github: string
    itch: string
  }
}

export interface Project {
  slug: string
  title: string
  summary: string
  details: string[]
  skills: string[]
  awards?: (string | { label: string; url?: string })[]
  featured?: boolean
  year?: string
  repo?: string
  url?: string
  images?: string[]
}

export interface Experience {
  role: string
  company: string
  timeframe: string
  location: string
  summary: string
  details?: string[]
  skills: string[]
  current?: boolean
  icon?: string
  images?: string[]
  certificates?: string[]
}

export interface Education {
  school: string
  program: string
  timeframe: string
  detail: string
  details?: string[]
  record?: string[]
  skills?: string[]
}

export interface Content {
  profile: Profile
  projects: Project[]
  experiences: Experience[]
  education: Education[]
}

export const defaultContent: Content = {
  profile: {
    name: 'Niclas Rogulski',
    location: 'Miranda, NSW, Australia',
    email: 'niclas.rogulski@gmail.com',
    phone: '0451 062 006',
    githubUsername: 'niclasrogulski',
    links: {
      linkedin: 'https://www.linkedin.com/in/niclas-rogulski-459845302/',
      github: 'https://github.com/IronExcavater',
      itch: 'https://niclas-rogulski.itch.io',
    },
  },
  projects: [
    {
      slug: 'cat-climber',
      title: 'Cat Climber',
      summary: 'A Unity platformer with momentum-driven movement and tight level pacing.',
      details: [
        'Momentum-driven movement with wall jumps, slides, and air control.',
        'Level flow tuned around readable challenges and player rhythm.',
        'Responsive input and animation timing for a crisp feel.',
      ],
      skills: ['Unity', 'C#', 'Game Design', 'Movement Systems', 'Physics Tuning', 'Input Systems'],
      awards: [
        {
          label: 'Most Promising – UTS Tech Fest 2024 Game Jam',
          url: 'https://www.uts.edu.au/engage/industry/tech-festival',
        },
        'Showcased at SXSW Sydney 2025 Student Showcase (Nominee)',
      ],
      featured: true,
      year: '2024',
      url: 'https://niclas-rogulski.itch.io/cat-climber',
      images: ['Movement System', 'Level Flow', 'Polish Pass'],
    },
    {
      slug: 'liminality',
      title: 'Liminality',
      summary: 'A Three.js horror experience built around procedural maze generation.',
      details: [
        'Procedural maze generation with controlled loops and dead-end tension.',
        'Atmospheric lighting pipeline using custom post-processing shaders.',
        'Audio-driven pacing to heighten directionlessness and scale.',
      ],
      skills: ['Three.js', 'GLSL', 'Procedural Generation', 'Post-Processing', 'Audio Design'],
      awards: [{ label: 'Nominee – Best Computer Graphics Project 2025' }],
      featured: true,
      year: '2025',
      repo: 'niclasrogulski/liminality',
      url: 'https://niclas-rogulski.itch.io/liminality',
      images: ['Procedural Maze', 'Lighting Mood', 'Audio Pass'],
    },
    {
      slug: 'the-five-floors',
      title: 'The Five Floors',
      summary: 'A Unity 3D horror project with curated lighting and atmosphere.',
      details: [
        'Layered lighting and post-processing to sustain dread without fatigue.',
        'Level flow built around quiet reveals and narrow sightlines.',
        'Systems work to keep interaction readable in low‑light spaces.',
      ],
      skills: ['Unity', 'Systems Design', 'Level Design', 'Lighting', 'Post-Processing'],
      featured: true,
      year: '2025',
      url: 'https://salierix009.itch.io/the-five-floors',
      images: ['Atmosphere', 'Lighting', 'Combat Loop'],
    },
    {
      slug: 'stealth-game',
      title: 'Stealth Game (Unreal)',
      summary: 'An Unreal FPS tech demo with adaptive AI and multiplayer support.',
      details: [
        'Adaptive AI behaviours that flank, search, and re‑engage based on context.',
        'Networked gameplay supporting peer‑to‑peer and dedicated servers.',
        'Procedural encounters tuned to keep combat readable.',
      ],
      skills: [
        'Unreal Engine',
        'C++',
        'AI Systems',
        'Networking',
        'Gameplay Systems',
        'Replication',
      ],
      year: '2025',
      url: 'https://www.linkedin.com/in/niclas-rogulski-459845302/',
      images: ['AI Behaviours', 'Multiplayer', 'Level Blockout'],
    },
    {
      slug: 'pac-boy',
      title: 'Pac-Boy',
      summary: 'A Gameboy-inspired arcade remake with hand-drawn assets.',
      details: [
        'Rebuilt classic Pac‑Man logic with custom pixel movement timing.',
        'Hand‑drawn assets and UI tuned for a small‑screen aesthetic.',
      ],
      skills: ['Unity', '2D Art', 'Gameplay', 'Pixel Animation', 'UI Design'],
      url: 'https://niclas-rogulski.itch.io/pac-boy',
      images: ['Pixel UI', 'Enemy Patterns', 'Score Loop'],
    },
    {
      slug: 'extra-domain-filters',
      title: 'Extra Domain Filters',
      summary: 'A Chrome extension that adds smart filtering to Domain listings.',
      details: [
        'Injects filters directly into live listings without breaking native UI.',
        'Persists user preferences and supports rapid toggle workflows.',
      ],
      skills: ['JavaScript', 'Web Scraping', 'Browser Extensions', 'DOM APIs', 'UX'],
      url: 'https://github.com/IronExcavater',
      images: ['Filters UI', 'Listing View', 'Saved Searches'],
    },
    {
      slug: 'grade-tracker',
      title: 'GradeTracker',
      summary: 'A JavaFX GPA tracker with import/export tooling.',
      details: [
        'Custom grading schemes with weighted categories and targets.',
        'Excel import/export for quick migration and backups.',
      ],
      skills: ['JavaFX', 'Java', 'UX', 'Data Modeling'],
      url: 'https://github.com/IronExcavater',
      images: ['Dashboard', 'Grade Input', 'Reports'],
    },
    {
      slug: 'modlist-manager',
      title: 'Modlist Manager',
      summary: 'A Python Tkinter app for managing Minecraft mod lists.',
      details: [
        'Automated mod validation and version checks via API data.',
        'Batch selection tools for large mod lists and dependencies.',
      ],
      skills: ['Python', 'Tkinter', 'API Integration', 'Automation'],
      url: 'https://github.com/IronExcavater',
      images: ['Mod List', 'Status Checks', 'Sync Tools'],
    },
  ],
  experiences: [
    {
      role: 'Software Engineering Intern',
      company: 'Karbon',
      timeframe: 'May 2025 – Current',
      location: 'Sydney, NSW',
      summary:
        'Building features that help accountants move faster with confidence, spanning UI, services, and automated testing.',
      details: [
        'Owned small-to-medium improvements end to end, from refinement through release.',
        'Worked across Ember and React surfaces while pairing with backend teams on C# and SQL.',
        'Focused on reducing user friction, with crisp UI polish and predictable behaviour.',
        'Kept feedback loops tight with QA and support to validate fixes quickly.',
      ],
      skills: ['Ember.js', 'React', 'C#', 'SQL', 'Cypress', 'Product Delivery', 'UI Polish'],
      current: true,
    },
    {
      role: 'Vice Captain Lifesaver',
      company: 'Surf Lifesaving Australia',
      timeframe: 'Sep 2020 – Current',
      location: 'Cronulla, NSW',
      summary: 'Beach safety, first aid, and calm decision-making under pressure on patrol.',
      details: [
        'Responded to incidents quickly with a focus on clear communication.',
        'Built steady situational awareness in dynamic, public environments.',
        'Stayed calm under pressure and trusted procedure when it mattered most.',
      ],
      certificates: [
        'Beach Management Silver Medallion',
        'IRB Crew Certificate',
        'Bronze Medallion',
      ],
      skills: ['Leadership', 'First Aid', 'Teamwork', 'Situational Awareness'],
    },
    {
      role: 'Kitchen Hand',
      company: 'Juliana Village',
      timeframe: 'Dec 2023 – Jan 2026',
      location: 'Miranda, NSW',
      summary: 'Keeping a fast, reliable service rhythm while supporting residents with care.',
      details: [
        'Maintained consistency and quality during busy service windows.',
        'Built strong rapport with residents through calm, empathetic communication.',
        'Learned to keep pace without dropping care or attention to detail.',
      ],
      skills: ['Communication', 'Reliability', 'Empathy', 'Service Rhythm'],
    },
    {
      role: 'Replenishment Team Member',
      company: 'Woolworths Supermarkets',
      timeframe: 'Aug 2022 – Feb 2024',
      location: 'Caringbah, NSW',
      summary: 'Maintained stock flow and visual presentation in fast-paced shifts.',
      details: [
        'Balanced speed and accuracy to keep shelves replenished and tidy.',
        'Collaborated closely with shift teams to keep operations smooth.',
        'Improved efficiency by learning store layouts and peak-hour rhythms.',
      ],
      skills: ['Operations', 'Speed', 'Attention to Detail', 'Team Coordination'],
    },
  ],
  education: [
    {
      school: 'University of Technology, Sydney',
      program: 'Bachelor of Games Development',
      timeframe: 'Expected Nov 2026',
      detail: 'CGPA 6.83 (7-point scale)',
      details: [
        'Focused on gameplay systems, graphics programming, and game production.',
        'Coursework includes C#, C++, Unity, Unreal, shaders, and technical design.',
        'Studied level design, AI behaviours, and real-time rendering pipelines.',
      ],
      record: [
        'Programming subjects delivered 95-98 results',
        'Game-development subjects delivered 94-96 results',
        'Project and communication subjects delivered 94+ results',
        '72 credits completed, WAM 93.5',
      ],
      skills: ['Systems Design', 'Graphics Programming', 'Game AI', 'Production Pipelines'],
    },
    {
      school: 'St Patrick’s College, Sutherland',
      program: 'High School Diploma',
      timeframe: 'Nov 2023',
      detail: 'ATAR 88.80',
      details: [
        'Built foundations in maths, engineering studies, and digital technologies.',
        'Developed strong habits for structured problem solving and teamwork.',
        'Balanced creative projects with analytical coursework and exams.',
      ],
      skills: ['Mathematics', 'Engineering Studies', 'Digital Tech', 'Teamwork'],
    },
  ],
}
