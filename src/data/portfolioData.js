/* ============================================================================
   PORTFOLIO DATA  —  THIS IS YOUR MAIN "CONTROL PANEL"
   ----------------------------------------------------------------------------
   Almost everything you will want to change lives in THIS one file.
   You do NOT need to understand React to edit it.

   RULES FOR EDITING (very important so you don't break the site):
   1. Only change the text INSIDE the quotes "like this".
   2. Keep the quotes. Keep the commas at the end of lines.
   3. Don't delete the { } or [ ] brackets.
   4. After saving, the website updates automatically while "npm run dev" runs.

   If something breaks, undo your last change (Ctrl + Z) and save again.
   ========================================================================== */

export const portfolioData = {
  /* ---------------------------------------------------------------------------
     1. BASIC PERSONAL INFO  (name, location, phone, email)
     --------------------------------------------------------------------------- */
  name: 'Nguyễn Quốc Anh',
  location: 'Hà Nội, Việt Nam',
  phone: '0789098999',

  // 👇 Your email. Change it here any time.
  email: 'quoocsanh@gmail.com',

  /* ---------------------------------------------------------------------------
     2. HERO SECTION  (the big opening screen — "The Gate")
     --------------------------------------------------------------------------- */
  hero: {
    // The short label above your name
    kicker: 'Hà Nội · Việt Nam',

    // 👇 THE BIG HERO NAME — shown as a 2-line comic-cover logo.
    //   line1 = the big DOMINANT top line
    //   line2 = the line underneath (a bit smaller)
    // To restyle, just change the words here. To swap the order, swap the two
    // lines. (The full name used elsewhere, e.g. the footer, is the top-level
    // "name" field above.)
    heroName: {
      line1: 'Quốc Anh',
      line2: 'Nguyễn',
    },

    // Your main headline. Use the | symbol to separate the three roles.
    headline:
      'Creative Storyteller | English Communicator | AI-Assisted Project Builder',

    // Short intro paragraph shown under the headline
    intro:
      'I turn ideas into stories, presentations, and projects — combining advanced English, creative writing, and AI tools to build things that feel cinematic and real. This is the world of Moss and Iron.',

    // The 4 buttons on the hero. "scrollTo" jumps to a section on the page.
    // "href" opens an external link. Leave the one you don't use empty ('').
    buttons: [
      { label: 'View My Work', scrollTo: 'projects', href: '', primary: true },
      { label: 'Watch Presentation', scrollTo: 'presentation', href: '' },
      { label: 'Read Moss and Iron', scrollTo: 'moss-and-iron', href: '' },
      { label: 'Contact Me', scrollTo: 'contact', href: '' },
    ],
  },

  /* ---------------------------------------------------------------------------
     3. ABOUT SECTION  ("The Alley")
     --------------------------------------------------------------------------- */
  about: {
    // Each string below becomes its own paragraph.
    paragraphs: [
      'I am Nguyễn Quốc Anh, based in Hà Nội, Việt Nam. My current strength is not years of formal web development experience — it is my ability to communicate in advanced English, develop creative stories, present ideas clearly, and use AI tools to turn ideas into real projects.',
      'My portfolio is built around three things: my creative project Moss and Iron, my English presentation and speaking work, and my growing journey into app and web development. I work the way a builder works in an old quarter — patiently, with whatever tools are on the bench, until the thing stands on its own.',
      'I am honest about where I am. I am early in the technical craft, but fast, curious, and serious about the work. What I bring today is clarity, creativity, language, and the discipline to finish what I start.',
    ],

    // Small "tag" chips shown in the About section
    highlights: [
      'Advanced English',
      'Storytelling',
      'Presentation & Speaking',
      'AI-Assisted Creation',
      'Visual Concept Development',
      'Self-Driven Builder',
    ],
  },

  /* ---------------------------------------------------------------------------
     4. PRESENTATION SECTION  (your YouTube video)
     👉 PASTE YOUR YOUTUBE LINK in "youtubeUrl" below.
        Both youtu.be/... and youtube.com/watch?v=... links work.
     --------------------------------------------------------------------------- */
  presentation: {
    category: 'English Communication · Speaking',
    title: 'English Classroom Presentation',
    description:
      'A classroom presentation delivered fully in English. It shows how I structure ideas, explain complex topics clearly, and hold an audience — the core of how I communicate in any room, in any language.',

    // 👇 PASTE YOUR YOUTUBE VIDEO LINK HERE
    youtubeUrl: 'https://youtu.be/dkft1adKWa8?si=V8KQwStjalatu76G',

    // Text on the button that opens YouTube in a new tab
    buttonText: 'Watch on YouTube',
  },

  /* ---------------------------------------------------------------------------
     5. MOSS AND IRON SECTION  (your main creative project — the heart of the site)
     👉 PASTE YOUR SUBSTACK LINK in "substackUrl" below.
     --------------------------------------------------------------------------- */
  mossAndIron: {
    category: 'Creative Writing · Vietnamese Noir Comic',
    title: 'Moss and Iron',
    tagline: 'A dark Vietnamese noir, told in rain and rust.',
    paragraphs: [
      'Moss and Iron is my ongoing comic and story project — a dark, surreal noir set in the wet alleys and old quarters of Hà Nội. It follows a man named Thành through a city that does not care, where sorrow has witnesses and every small event pulls threads from ten other lives.',
      'It is gritty, cinematic, and deeply cultural: temple gates, neon signs broken into trembling colors, melting clocks, and the slow weight of memory. It is the project that holds everything else I do together.',
    ],

    // 👇 PASTE YOUR SUBSTACK LINK HERE
    substackUrl: 'https://substack.com/@ordinarymyth1?utm_source=user-menu',

    buttonText: 'Read on Substack',
  },

  /* ---------------------------------------------------------------------------
     6. PROJECTS SECTION  ("The Wall of Evidence")
     ----------------------------------------------------------------------------
     To ADD a project: copy one full { ... } block (including the comma) and
     paste it, then change the text.
     To REMOVE a project: delete one full { ... } block including its comma.

     image  -> put your picture in  public/images/projects/  and write the path
               like '/images/projects/my-picture.jpg'. If the image is missing,
               the card still works (it shows a textured placeholder).
     link   -> external link to open. Leave '' if you have none yet.
     --------------------------------------------------------------------------- */
  projects: [
    {
      title: 'Moss and Iron — Comic / Story Project',
      category: 'Vietnamese Noir Fiction',
      description:
        'My flagship creative work: a dark, surreal noir comic set in Hà Nội. Writing, visual concept development, and AI-assisted illustration.',
      image: '/images/projects/moss-and-iron.jpg',
      skills: ['Creative Writing', 'Visual Concept', 'AI-Assisted Art'],
      link: 'https://substack.com/@ordinarymyth1?utm_source=user-menu',
      buttonText: 'Read on Substack',
    },
    {
      title: 'English Classroom Presentation',
      category: 'English Communication',
      description:
        'A full presentation delivered in English in front of a class — structuring, explaining, and holding an audience with clarity.',
      image: '/images/projects/presentation.jpg',
      skills: ['Public Speaking', 'English', 'Idea Structuring'],
      link: 'https://youtu.be/dkft1adKWa8?si=V8KQwStjalatu76G',
      buttonText: 'Watch Video',
    },
    {
      title: 'ReBuildIt — Fitness App Concept',
      category: 'App Concept / Product Thinking',
      description:
        'A personal fitness app concept focused on rebuilding habits. Product idea, feature planning, and early UI/UX direction.',
      image: '/images/projects/rebuildit.jpg',
      skills: ['Product Thinking', 'UI Concept', 'Planning'],
      link: '',
      buttonText: 'Coming Soon',
    },
    {
      title: 'Translation / Legal English Sample',
      category: 'Research & Translation',
      description:
        'Translation and English-language support work, including careful legal/technical English — accuracy, tone, and clarity across languages.',
      image: '/images/projects/translation.jpg',
      skills: ['Translation', 'Legal English', 'Research'],
      link: '',
      buttonText: 'Request Sample',
    },
    {
      title: 'Creative Portfolio Samples',
      category: 'Creative Writing',
      description:
        'A collection of short creative writing, world-building notes, and story fragments that feed into larger projects.',
      image: '/images/projects/creative-samples.jpg',
      skills: ['Storytelling', 'World-Building', 'Editing'],
      link: '',
      buttonText: 'View Samples',
    },
    {
      title: 'AI-Assisted Design & Writing Experiments',
      category: 'AI-Assisted Creation',
      description:
        'Experiments using AI tools for illustration, copy, and concept design — learning how to direct AI to get a specific cinematic look.',
      image: '/images/projects/ai-experiments.jpg',
      skills: ['AI Tools', 'Art Direction', 'Prompt Design'],
      link: '',
      buttonText: 'See Experiments',
    },
  ],

  /* ---------------------------------------------------------------------------
     7. SKILLS SECTION  ("Tools on the Workbench")
     ----------------------------------------------------------------------------
     "icon" is just an emoji — change it to any emoji you like.
     "level" (0–100) controls the little strength bar.
     --------------------------------------------------------------------------- */
  skills: [
    { name: 'Advanced English Communication', icon: '🗝️', level: 92, note: 'Reading, writing, and speaking at an advanced level.' },
    { name: 'Presentation & Speaking', icon: '🎙️', level: 88, note: 'Comfortable presenting and explaining ideas to an audience.' },
    { name: 'Creative Writing / Storytelling', icon: '📜', level: 90, note: 'Narrative, tone, world-building, and character.' },
    { name: 'Visual Concept Development', icon: '🏮', level: 80, note: 'Turning a mood or idea into a clear visual direction.' },
    { name: 'AI-Assisted Content Creation', icon: '⚙️', level: 85, note: 'Directing AI tools for art, writing, and design.' },
    { name: 'Research / Translation Support', icon: '🔎', level: 82, note: 'Accurate translation and careful research.' },
    { name: 'Beginner Web / App Development', icon: '💻', level: 45, note: 'Learning HTML, CSS, and the basics of building apps.' },
    { name: 'Project Thinking & Idea Development', icon: '🧭', level: 84, note: 'Taking an idea from spark to a finished project.' },
  ],

  /* ---------------------------------------------------------------------------
     8. TIMELINE SECTION  ("The Road")  — your journey, top to bottom.
     --------------------------------------------------------------------------- */
  timeline: [
    {
      year: 'Foundation',
      title: 'Learning English Communication',
      text: 'Built advanced English as my core strength — the tool that everything else runs on.',
    },
    {
      year: 'Practice',
      title: 'Classroom Presentations in English',
      text: 'Stood in front of a class and presented complex ideas clearly, in English.',
    },
    {
      year: 'Creation',
      title: 'Creating Moss and Iron',
      text: 'Started my dark Vietnamese noir comic — writing, concept, and visual world-building.',
    },
    {
      year: 'Tools',
      title: 'Using AI for Creative Work',
      text: 'Learned to direct AI tools to produce cinematic art, copy, and design experiments.',
    },
    {
      year: 'Building',
      title: 'Learning Web & App Development',
      text: 'Began the technical craft — HTML, CSS, and the basics of building real things.',
    },
    {
      year: 'Product',
      title: 'ReBuildIt App Concept',
      text: 'Designed a fitness app concept end to end: idea, features, and early UI direction.',
    },
    {
      year: 'Now',
      title: 'Open to Freelance & Job Opportunities',
      text: 'Bringing language, creativity, and a builder’s mindset to real work.',
    },
  ],

  /* ---------------------------------------------------------------------------
     9. CONTACT SECTION  ("The Signal")
     ----------------------------------------------------------------------------
     Fill in the links you have. Leave '' for any you don't use yet —
     empty ones are automatically hidden.
     --------------------------------------------------------------------------- */
  contact: {
    intro:
      'If you have a project, a story, or a role in mind — send a signal. I read everything.',

    // Social / external links. Empty '' links are hidden automatically.
    links: [
      { label: 'YouTube', href: 'https://youtu.be/dkft1adKWa8?si=V8KQwStjalatu76G', icon: '▶' },
      { label: 'Substack', href: 'https://substack.com/@ordinarymyth1?utm_source=user-menu', icon: '✒' },
      { label: 'Facebook', href: '', icon: 'f' }, // 👈 paste your Facebook link here
      { label: 'LinkedIn', href: '', icon: 'in' }, // 👈 paste your LinkedIn link here
    ],

    // CV / Resume download.
    // Put your PDF in  public/cv/  and write its path below, e.g. '/cv/my-cv.pdf'.
    // Leave '' to hide the download button until your CV is ready.
    cvFile: '', // example: '/cv/nguyen-quoc-anh-cv.pdf'
    cvButtonText: 'Download CV',
  },

  /* ---------------------------------------------------------------------------
     10. NAVIGATION MENU  (top bar links). "id" must match a section id.
     --------------------------------------------------------------------------- */
  nav: [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Presentation', id: 'presentation' },
    { label: 'Moss & Iron', id: 'moss-and-iron' },
    { label: 'Projects', id: 'projects' },
    { label: 'Skills', id: 'skills' },
    { label: 'Alley', id: 'showcase' },
    { label: 'Journey', id: 'timeline' },
    { label: 'Contact', id: 'contact' },
  ],
}
