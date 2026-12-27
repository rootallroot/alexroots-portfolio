const PROJECTS = [
  {
    id: "P01",
    title: "WarmStone",
    tag: "Digital Life Lab · ACM C&C 2026",
    img: "a00f3f01.jpg",
    blurb: "Personalized ceramic objects for stress relief through touch.",
    href: "projects/warm-stone.html",
    lede: "Personalized ceramics, co-designed with participants, that support everyday emotion regulation through touch.",
    body: [
      "How can personalized ceramic objects help people relieve everyday stress through tactile interaction? As HCI Researcher and Participatory Designer at the Digital Life Lab, I recruited participants and ran 6 ceramic co-creation workshops.",
      "I designed interview guides and conducted 30+ user interviews and tests, then coded and thematically analyzed the data in ATLAS.ti to surface user needs and design implications.",
      "On the product side, I built a taxonomy of ceramic shapes, textures and tactile interactions and contributed to prototype iterations. I wrote up findings and revised the paper as second author, accepted to ACM Creativity & Cognition 2026."
    ],
    gallery: ["a00f3f01.jpg", "24d76c3a.jpg", "5d11ddc9.jpg", "fb7d48a7.jpg", "07102c1c.jpg", "c89d1616.jpg", "7dee870e.jpg"]
  },
  {
    id: "P02",
    title: "MindJourney",
    tag: "Digital Life Lab · IMWUT",
    img: "5f73e4cf.jpg",
    blurb: "AI journaling app that generates reflection prompts from photos and notes.",
    href: "projects/mind-journey.html",
    lede: "An AI journaling tool that turns photos and notes into personalized prompts for reflection.",
    body: [
      "MindJourney uses multimodal large language models to generate personalized reflective journaling prompts from the photos and text users upload. As HCI Researcher and UX Researcher, I tested the system's functionality, usability and interaction flow.",
      "I ran a 4-day within-subjects study with 42 participants, collecting and organizing 504 reflection records, and designed and conducted user interviews.",
      "Through open coding, thematic analysis and user behavior research, I turned findings into concrete improvements to the product's interaction flow and experience. I co-wrote the Methods, Qualitative Results and Discussion as third author; the paper is under review at IMWUT."
    ],
    gallery: ["5f73e4cf.jpg", "5011885b.jpg", "4e384d07.jpg", "496dfd24.jpg", "7d1fd10b.jpg", "783d02ca.jpg", "88ca1c77.jpg", "158a0a16.jpg", "6426b3ff.jpg"]
  },  {
    id: "P03",
    title: "SKIPPIN'",
    tag: "NYU ITP · Winter Show 2026",
    img: "skippin-main.jpg",
    blurb: "Embodied stone-skipping game with a sensor stone controller.",
    href: "projects/skippin.html",
    lede: "Throw a real stone, and each ripple adds a tree ring that slowly wraps a written worry.",
    body: [
      "Exhibited at NYU ITP Winter Show 2026 (Dec 18–19, 2026). Created with Amanda Wang for Intro to Physical Computing.",
      "The player names a tree and writes a worry or secret into its trunk, where the words morph into an abstract scar. Holding a real stone controller, they swing and release three throws. Each bounce sends ripples across a projected river and adds a ring to the tree; ring by ring, the scar is gradually enclosed — not erased, but carried. Every player's tree joins a shared forest of pain and healing.",
      "A stone housing an Arduino Nano 33 IoT (IMU + Bluetooth) senses throw force, tilt and spin. A p5.js river and tree visualization responds in real time, linking the gesture of skipping stones to the slow time of tree rings."
    ],
    extra: { label: "Process blog", href: "https://app.notion.com/p/pcomp-Shape-of-Healing-42b95f6db73280e1990eed418021b881", text: "Shape of Healing — build log" },
    extra: { text: "Watch the SKIPPIN' video on Vimeo →", href: "https://vimeo.com/1258119510" },
    gallery: ["skippin-main.jpg", "skippin-setup.jpg", "skippin-visual.jpg"]
  },  {
    id: "P04",
    title: "The Clock",
    tag: "Interactive Installation · NYU ITP Hypercinema",
    img: "the-clock-cover.jpg",
    blurb: "Installation that projects your silhouette into four distant cities.",
    href: "https://app.notion.com/p/Final-Anytime-Anywhere-The-Clock-43895f6db732803f948fe0fe0553d1db",
    lede: "Turn a physical clock hand and step, as a glowing silhouette, into another city.",
    body: [
      "A physical clock is divided into four regions: New York, Lahore, Zhuhai and Amsterdam, cities that hold personal significance for the three of us. Turning the clock hand activates that city's video footage and ambient sound.",
      "A camera captures the participant in real time and MediaPipe segmentation transforms their body into a glowing white silhouette composited into the distant scene. You move, explore, and exist somewhere else without leaving the room.",
      "The clock hand connects to a rotary potentiometer read by Arduino, sending serial data to TouchDesigner to switch audiovisual scenes. A clock usually measures time; here it navigates distance. What if turning the hand of a clock could take us somewhere else?"
    ],
    extra: { label: "Watch", href: "https://vimeo.com/1258117230", text: "Project video on Vimeo" },
    extra: { text: "Watch The Clock video on Vimeo →", href: "https://vimeo.com/1258117230" },
    gallery: ["the-clock-cover.jpg", "the-clock-1.jpeg"]
  },  {
    id: "P05",
    title: "Offside Dream",
    tag: "Game Projects",
    img: "33133eec.jpg",
    blurb: "AI narrative game about a women's football team.",
    href: "projects/offside-dream.html",
    lede: "An AI-driven women's football narrative game where your choices shape teammates, matches and story.",
    body: [
      "Offside Dream places the player inside a women's football story where conversation, loyalty, and match decisions change how teammates relate to one another.",
      "The work uses AI-driven narrative response to examine structural inequality on and off the pitch, and how player choices can open or close relational paths."
    ],
    gallery: ["33133eec.jpg", "ef8e20d8.jpg", "4951d063.jpg", "6cda9007.jpg", "5d464cf6.jpg", "86d91489.jpg", "1bfd6acd.jpg", "44943da6.jpg", "3eafa2e4.jpg", "f2559bee.jpg", "19faa287.jpg", "7a7a4d8d.jpg"]
  },  {
    id: "P06",
    title: "Answer Campus",
    tag: "Narrative Game · NERDLab, University of Miami",
    img: "answer-campus-2.jpg",
    blurb: "Narrative game about social pressure in the first year of college.",
    href: "https://nerdlab.itch.io/answer-campus",
    lede: "A branching narrative game about identity, belonging and the difficult conversations of first-year college life.",
    body: [
      "Players step into their first year of college and choose how to respond in uncomfortable conversations, from hallway encounters to classroom icebreakers, around stereotypes, microaggressions and social pressure.",
      "My research on student mental health and coping strategies became the game's core system: avoidance, problem-solving and emotion regulation are translated into distinct decision mechanics, driven by a dual-variable model of Social Pressure x Relationship Value. Choices shift NPC relationships and unlock different story paths.",
      "I built multi-branch dialogue trees with conditional triggers and state checks, then tuned narrative pacing, decision feedback and engagement through playtesting. My core contribution: turning psychology research into narrative mechanics and interaction systems people can actually play."
    ],
    extra: { label: "Play", href: "https://nerdlab.itch.io/answer-campus", text: "Answer Campus on itch.io" },
    gallery: ["answer-campus-2.jpg", "answer-campus-1.jpg", "answer-campus-3.jpg"]
  },  {
    id: "P07",
    title: "Digital Ukulele",
    tag: "Physical Computing · NYU ITP",
    img: "ukulele-cover.jpeg",
    blurb: "Electronic ukulele built with Arduino and p5.js.",
    href: "https://vimeo.com/1258117895",
    lede: "A playable electronic ukulele with button strings and a sliding pitch control, built with Arduino and p5.js.",
    body: [
      "Interaction design: four physical buttons simulate the strings while a sliding potentiometer controls pitch, supporting multi-note playing that keeps the gesture of strumming and fretting.",
      "Hardware and software: an Arduino circuit reads button and potentiometer input, linked by serial communication to a p5.js sound system I programmed for real-time audio interaction.",
      "Physical fabrication: a cardboard body houses the electronics and forms the playing interface. My core contribution was the complete loop, from interaction design and circuit building to software and a finished functional prototype."
    ],
    extra: { label: "Watch", href: "https://vimeo.com/1258117895", text: "Demo video on Vimeo" },
    extra: { text: "Watch the Digital Ukulele video on Vimeo →", href: "https://vimeo.com/1258117895" },
    gallery: ["ukulele-cover.jpeg", "ukulele-1.jpeg", "ukulele-2.jpeg", "ukulele-3.jpeg"]
  },  {
    id: "P08",
    title: "Waste !t",
    tag: "Product · NYU UXC Designathon 2026",
    img: "waste!t_cover.png",
    blurb: "Anti-productivity web prototype for time spent waiting online.",
    href: "https://waste-your-way.base44.app/",
    lede: "An anti-productivity web prototype that turns waiting time into playful interaction.",
    body: [
      "Ideation: our team brainstormed 30 to 40 concepts, using mind maps to filter and settle the product direction: instead of optimizing every minute, celebrate wasting it well.",
      "UX design: I designed floating interactive components, playful activities and personalization settings, including trigger frequency and how weird each activity gets. Pick a way to waste it, browse the pointless, answer, draw, skip.",
      "AI-assisted prototyping and UI: built and iterated in Base44 with AI-assisted coding, refining features and interaction logic, alongside visual design, interface polish and accessibility."
    ],
    extra: { label: "Try it", href: "https://waste-your-way.base44.app/", text: "waste-your-way.base44.app" },
    gallery: ["waste!t_cover.png"]
  },  {
    id: "P09",
    title: "Winter Show Poster",
    tag: "Visual Design · NYU ITP/IMA",
    img: "wintershow_posters_collection.png",
    blurb: "Official poster and campaign visuals for ITP Winter Show 2026.",
    href: "https://app.notion.com/p/Winter-Show-2026-Poster-43a95f6db73280809c8df79ce1421959",
    lede: "The official poster for NYU ITP/IMA Winter Show 2026: pigeons peering in at the show.",
    body: [
      "Concept: pigeons are always peering through the classroom windows at 370 Jay Street. Do they want to come to class? They definitely want to see the Winter Show. I cast three curious pigeons, fries in hand, as the audience outside the exhibition window.",
      "Graphic design in Figma, Illustrator and Photoshop: photo cutouts, black-and-white collage, halftone and grain textures, bold yellow typography, evolving from saturated cartoon illustration to vintage cut-paper and Risograph print language.",
      "Cross-platform extension: Instagram post and story, official website, Eventbrite, landscape and portrait digital signage, lobby video wall, plus a 30-second looping motion poster. Selected as the official Winter Show 2026 poster."
    ],
    extra: { label: "Process", href: "https://app.notion.com/p/Winter-Show-2026-Poster-43a95f6db73280809c8df79ce1421959", text: "Design process on Notion" },
    gallery: ["wintershow_posters_collection.png"]
  }
];

/* Temporarily hidden
  {
    id: "P08",
    title: "Drunk Date Simulator",
    tag: "Game Projects",
    img: "18888cac.jpg",
    blurb: "A chaotic low-poly dating game where staying charming is just as hard as staying balanced.",
    href: "projects/drunk-date-simulator.html",
    lede: "A chaotic low-poly dating game where staying charming is just as hard as staying balanced.",
    body: [
      "Drunk Date Simulator turns a familiar social scene into a physical comedy of balance, timing, and awkward charm.",
      "The low-poly world asks the player to keep a conversation going while the body itself becomes unreliable."
    ],
    gallery: ["18888cac.jpg", "f831943b.jpg", "2e6eb479.jpg", "1062fda0.jpg", "265bdd65.jpg"]
  },*/

const RESEARCH = [
  {
    id: "R01",
    title: "AI-NPC In Game",
    tag: "University of Amsterdam",
    img: "0efd0fc1.jpg",
    blurb: "Graduation project (N=84): how AI-generated NPC dialogue shapes player experience in narrative games.",
    href: "projects/ai-npc-in-game.html",
    lede: "Graduation project (N=84): how AI-generated NPC dialogue shapes player experience in narrative games.",
    body: [
      "This graduation study examines how AI-generated NPC dialogue affects immersion, engagement, and the player's sense of autonomy.",
      "With 84 participants, the work looks at social presence in narrative games and what changes when a character can answer in unscripted language."
    ],
    gallery: ["0efd0fc1.jpg", "dbe5952f.jpg", "5183631a.jpg"]
  },
  {
    id: "R02",
    title: "Video Game & Anger Control",
    tag: "University of Amsterdam",
    img: "82eae92f.jpg",
    blurb: "A quantitative study (N=126) on why game difficulty alone cannot explain players' anger.",
    href: "projects/videogame-anger-control.html",
    lede: "A quantitative study (N=126) on why game difficulty alone cannot explain players' anger.",
    body: [
      "The study asks why difficulty alone is a weak explanation for player anger.",
      "With 126 participants, it looks at game experience and anger regulation together, treating frustration as more than a difficulty setting."
    ],
    gallery: ["82eae92f.jpg", "e76cfdb2.jpg", "d1457dfa.jpg", "bea65341.jpg"]
  },
  {
    id: "R03",
    title: "Empathy & Thai Elephant Protection",
    tag: "University of Amsterdam",
    img: "d9873eb7.jpg",
    blurb: "A controlled 2×2 experiment (N=159) on narrative perspective, media format, empathy and conservation intention.",
    href: "projects/thai-elephant-protection.html",
    lede: "A controlled 2×2 experiment (N=159) on narrative perspective, media format, empathy and conservation intention.",
    body: [
      "This experiment tests how narrative perspective and media format shape empathy and the intention to support elephant conservation.",
      "A 2×2 design with 159 participants compares how a story is told with how willing people are to act afterward."
    ],
    gallery: ["d9873eb7.jpg", "83e7e4b9.jpg", "436c42ad.jpg", "3525fdff.jpg", "e6edf31c.jpg", "0210eb93.jpg", "3ecfd608.jpg"]
  },
  {
    id: "R04",
    title: "Gender & Sports Marketing",
    tag: "University of Amsterdam",
    img: "a96941a5.jpg",
    blurb: "An Instagram-based experiment (N=100) on how visual cues in sports ads shape female users' motivation.",
    href: "projects/gender-sports-marketing.html",
    lede: "An Instagram-based experiment (N=100) on how visual cues in sports ads shape female users' motivation.",
    body: [
      "The study looks at gender representation in sports advertising and how visual cues on Instagram affect female users' motivation.",
      "With 100 participants, it examines audience attitudes toward women's sport and the images used to sell it."
    ],
    gallery: ["a96941a5.jpg", "43bd9342.jpg", "720f3851.jpg", "35083364.jpg"]
  }
];

const LIFE_PHOTOS = [
  "68da691f.jpg", "9b191e8a.jpg", "e3e1472e.jpg", "0ab4443a.jpg",
  "dbb82c11.jpg", "c1518877.jpg", "7f5c702e.jpg", "c9a61a26.jpg",
  "fefa7a54.jpg", "59a08907.jpg", "4e78c1de.jpg", "f9858cd1.jpg"
];

const SECTIONS = ["profile", "projects", "research", "contact"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  drawn: false,
  open: false,
  section: "profile",
  view: "list",
  spread: 0,
  itemId: null,
  turning: false
};

const els = {
  leftPage: document.getElementById("left-page"),
  rightPage: document.getElementById("right-page"),
  leftNo: document.getElementById("left-no"),
  rightNo: document.getElementById("right-no"),
  prev: document.getElementById("prev-page"),
  next: document.getElementById("next-page"),
  leaf: document.getElementById("leaf"),
  live: document.getElementById("live")
};

function itemsFor(section) {
  return section === "research" ? RESEARCH : PROJECTS;
}

function chunk(list, size) {
  const out = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}

function spreadCount() {
  if (state.view === "detail") {
    const item = findItem(state.itemId);
    const extra = Math.max(0, Math.ceil((item.gallery.length - 1) / 4));
    return 1 + extra;
  }
  if (state.section === "profile") return 2;
  if (state.section === "contact") return 1;
  return Math.max(1, chunk(itemsFor(state.section), 4).length);
}

function findItem(id) {
  return PROJECTS.concat(RESEARCH).find((item) => item.id === id);
}

function pageNumbers() {
  const base = SECTIONS.indexOf(state.section) * 10 + state.spread * 2 + 1;
  return [String(base).padStart(2, "0"), String(base + 1).padStart(2, "0")];
}

function printPhoto(src, alt) {
  if (src.startsWith("vimeo:")) {
    const id = src.slice(6);
    return `<figure class="print"><span class="tape"></span><div style="position:relative;padding-top:56.25%"><iframe src="https://player.vimeo.com/video/${id}" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${alt}"></iframe></div></figure>`;
  }
  return `<figure class="print"><span class="tape"></span><img src="${src}" alt="${alt}"></figure>`;
}

function entryButton(item) {
  return `<button class="entry" data-open="${item.id}">
    ${printPhoto(item.img, item.title)}
    <span>
      <span class="kicker">${item.id} · ${item.tag}</span>
      <h3>${item.title}</h3>
      <p>${item.blurb}</p>
      <span class="meta">Open file →</span>
    </span>
  </button>`;
}

function renderProfile(spread) {
  if (spread === 0) {
    return {
      left: `<p class="kicker">01 · Player Profile</p>
        <h2 class="section-title">About Me</h2>
        <div class="rule"></div>
        <p class="body-copy">Hi, I'm Alex! I'm a human-computer interaction (HCI) researcher and designer at <a href="https://itp.nyu.edu/itp/" target="_blank" rel="noopener">NYU ITP</a>. I make games, playful physical interfaces, and interactive experiences to explore human emotions and how we connect with the world around us.</p>
        <p class="body-copy">Before New York: Communication Science at the University of Amsterdam, research at the Digital Life Lab.</p>
        <p class="body-copy">Also a footballer, hiphop dancer, climber, tattoo artist. I founded Phoenix Football Club, the first Asian women's football community in the Netherlands.</p>`,
      right: `<p class="kicker">Education · Field notes</p>
        <h2 class="section-title">A glimpse of my life</h2>
        <div class="rule"></div>
        <p class="meta">Communication Science · University of Amsterdam</p>
        <p class="meta" style="margin-top:6px">Master's · NYU ITP</p>
        <div class="photo-row">
          ${LIFE_PHOTOS.slice(0, 4).map((src) => printPhoto(src, "Alex Zhou")).join("")}
        </div>`
    };
  }
  return {
    left: `<p class="kicker">Publications</p>
      <h2 class="section-title">Research notes</h2>
      <div class="rule"></div>
      <p class="body-copy"><strong>MindJourney: Personalized Reflective Journaling for Young Adults Through Photos, Notes, and Multimodal LLMs</strong><br>Yu, B., Bruno, S., Zhou, Z., &amp; Ben Allouch, S. — IMWUT, under review</p>
      <p class="body-copy"><strong>WarmStone: Craft Your Calm with Personalized Ceramics</strong><br>Yu, B., Zhou, Z., Chen, J., Wang, B., &amp; Ben Allouch, S. — ACM Creativity &amp; Cognition 2026, accepted</p>
      <p class="body-copy">Latest: SKIPPIN' (NYU ITP Winter Show 2026); game projects; research assistant work at the Digital Life Lab; research projects at University of Amsterdam.</p>`,
    right: `<p class="kicker">Archive photographs</p>
      <h2 class="section-title">Off the pitch</h2>
      <div class="rule"></div>
      <div class="photo-row">
        ${LIFE_PHOTOS.slice(4, 8).map((src) => printPhoto(src, "Alex Zhou")).join("")}
      </div>`
  };
}

function renderList(section, spread) {
  const pages = chunk(itemsFor(section), 4);
  const group = pages[spread] || [];
  const leftItems = group.slice(0, 2);
  const rightItems = group.slice(2, 4);
  const label = section === "research" ? "03 · Research" : "02 · Projects";
  const title = section === "research" ? "Field studies" : "Match files";
  return {
    left: `<p class="kicker">${label}</p>
      <h2 class="section-title">${title}</h2>
      <div class="rule"></div>
      ${leftItems.map(entryButton).join("") || `<p class="body-copy">No further files on this page.</p>`}`,
    right: `<p class="kicker">${label}</p>
      <h2 class="section-title">Continued</h2>
      <div class="rule"></div>
      ${rightItems.map(entryButton).join("") || `<p class="body-copy">Turn back for the remaining files, or open a printed photograph to read the full case.</p>`}`
  };
}

function renderContact() {
  return {
    left: `<p class="kicker">04 · Contact</p>
      <h2 class="section-title">Get in touch</h2>
      <div class="rule"></div>
      <p class="body-copy">Please reach out if you have anything to say to me!</p>
      <a class="contact-mail" href="mailto:laterdaysamigo1@gmail.com">laterdaysamigo1@gmail.com</a>`,
    right: `<p class="kicker">Correspondence</p>
      <h2 class="section-title">Notes</h2>
      <div class="rule"></div>
      <p class="body-copy">For project conversations, research collaboration, or a match on the pitch, email is the surest line.</p>
      <p class="meta" style="margin-top:16px">Alex Zhou · New York</p>`
  };
}

function renderDetail(spread) {
  const item = findItem(state.itemId);
  if (spread === 0) {
    return {
      left: `<button class="back-btn" data-back type="button">← Back to ${state.section === "research" ? "Research" : "Projects"}</button>
        <p class="kicker">${item.id} · ${item.tag}</p>
        <div class="case-photo">${printPhoto(item.img, item.title)}</div>
        <h2 class="case-title">${item.title}</h2>
        <p class="meta">${item.lede}</p>`,
      right: `<p class="kicker">Case file</p>
        <h2 class="section-title">Notes</h2>
        <div class="rule"></div>
        ${item.body.map((p) => `<p class="body-copy">${p}</p>`).join("")}
        ${item.extra ? `<p class="body-copy"><a class="archival-link" href="${item.extra.href}">${item.extra.text}</a></p>` : ""}
`
    };
  }
  const start = 1 + (spread - 1) * 4;
  const shots = item.gallery.slice(start, start + 4);
  const leftShots = shots.slice(0, 2);
  const rightShots = shots.slice(2, 4);
  return {
    left: `<button class="back-btn" data-back type="button">← Back to ${state.section === "research" ? "Research" : "Projects"}</button>
      <p class="kicker">${item.title} · Gallery</p>
      <h2 class="section-title">Prints</h2>
      <div class="rule"></div>
      <div class="gallery-strip">${leftShots.map((src) => printPhoto(src, item.title)).join("")}</div>`,
    right: `<p class="kicker">${item.title} · Gallery</p>
      <h2 class="section-title">Continued</h2>
      <div class="rule"></div>
      <div class="gallery-strip">${rightShots.map((src) => printPhoto(src, item.title)).join("") || `<p class="body-copy">End of file.</p>`}</div>
`
  };
}

function currentSpread() {
  if (state.view === "detail") return renderDetail(state.spread);
  if (state.section === "profile") return renderProfile(state.spread);
  if (state.section === "contact") return renderContact();
  return renderList(state.section, state.spread);
}

function paint() {
  const spread = currentSpread();
  const [leftNo, rightNo] = pageNumbers();
  els.leftPage.innerHTML = spread.left;
  els.rightPage.innerHTML = spread.right;
  els.leftNo.textContent = leftNo;
  els.rightNo.textContent = rightNo;
  document.querySelectorAll(".tab").forEach((tab) => {
    const on = tab.dataset.tab === state.section;
    tab.classList.toggle("active", on);
    tab.setAttribute("aria-selected", on ? "true" : "false");
  });
  const onMobileRight = document.body.classList.contains("mobile-right");
  const atFirstPage = state.view === "list" && state.section === "profile" && state.spread === 0 && !onMobileRight;
  const atLastPage = state.view === "list" && state.section === "contact" && state.spread >= spreadCount() - 1 && (!isMobile() || onMobileRight);
  els.prev.disabled = atFirstPage;
  els.next.disabled = atLastPage;
  bindEntries();
  const title = state.view === "detail" ? findItem(state.itemId).title : state.section;
  els.live.textContent = `${title}, pages ${leftNo} and ${rightNo}`;
}

function bindEntries() {
  document.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => openDetail(btn.dataset.open));
  });
  document.querySelectorAll("[data-back]").forEach((btn) => {
    btn.addEventListener("click", () => turn("back", () => setSection(state.section, 0)));
  });
}

function isMobile() {
  return window.matchMedia("(max-width: 980px)").matches;
}

function setSection(section, spread = 0) {
  state.section = section;
  state.view = "list";
  state.itemId = null;
  state.spread = spread;
  document.body.classList.remove("mobile-right");
}

function openDetail(id) {
  const item = findItem(id);
  state.section = PROJECTS.some((p) => p.id === id) ? "projects" : "research";
  state.view = "detail";
  state.itemId = id;
  state.spread = 0;
  document.body.classList.remove("mobile-right");
  turn("forward");
}

function drawCard() {
  if (state.drawn) return;
  state.drawn = true;
  document.body.classList.add("drawn");
  const scene = document.getElementById("card-scene");
  scene.removeAttribute("role");
  scene.removeAttribute("tabindex");
  scene.setAttribute("aria-label", "Alex Zhou player card");
  window.setTimeout(openDossier, reduceMotion ? 0 : 2200);
}

function openDossier() {
  if (state.open) return;
  state.open = true;
  document.body.classList.add("open");
  const hash = (location.hash || "").replace("#", "");
  if (hash === "work" || hash === "projects") setSection("projects");
  else if (SECTIONS.includes(hash)) setSection(hash);
  else setSection("profile");
  paint();
  document.querySelector(".tab.active")?.focus({ preventScroll: true });
}

function resetDraw() {
  state.drawn = false;
  state.open = false;
  state.turning = false;
  setSection("profile");
  document.body.classList.remove("drawn", "open", "mobile-right");
  const scene = document.getElementById("card-scene");
  scene.setAttribute("role", "button");
  scene.setAttribute("tabindex", "0");
  scene.setAttribute("aria-label", "Draw the Alex Zhou player card");
  scene.focus({ preventScroll: true });
}

function turn(direction, after) {
  if (after) after();
  paint();
  document.querySelectorAll(".page-inner").forEach((el) => {
    el.classList.remove("page-in");
    void el.offsetWidth;
    el.classList.add("page-in");
  });
}

function goNext() {
  if (!state.open) return;
  if (isMobile() && !document.body.classList.contains("mobile-right")) {
    turn("forward", () => document.body.classList.add("mobile-right"));
    return;
  }
  if (state.spread < spreadCount() - 1) {
    turn("forward", () => {
      state.spread += 1;
      document.body.classList.remove("mobile-right");
    });
    return;
  }
  if (state.view === "detail") {
    turn("forward", () => {
      setSection(state.section, 0);
    });
    return;
  }
  const idx = SECTIONS.indexOf(state.section);
  if (idx < SECTIONS.length - 1) {
    turn("forward", () => setSection(SECTIONS[idx + 1]));
  }
}

function goPrev() {
  if (!state.open) return;
  if (isMobile() && document.body.classList.contains("mobile-right")) {
    turn("back", () => document.body.classList.remove("mobile-right"));
    return;
  }
  if (state.spread > 0) {
    turn("back", () => {
      state.spread -= 1;
      if (isMobile()) document.body.classList.add("mobile-right");
    });
    return;
  }
  if (state.view === "detail") {
    turn("back", () => setSection(state.section, 0));
    return;
  }
  const idx = SECTIONS.indexOf(state.section);
  if (idx > 0) {
    turn("back", () => {
      const prev = SECTIONS[idx - 1];
      setSection(prev, spreadCountFor(prev) - 1);
      if (isMobile()) document.body.classList.add("mobile-right");
    });
  }
}

function spreadCountFor(section) {
  if (section === "profile") return 2;
  if (section === "contact") return 1;
  return Math.max(1, chunk(itemsFor(section), 4).length);
}

function chooseSection(section) {
  if (!state.drawn) drawCard();
  if (!state.open) {
    openDossier();
  }
  if (state.section === section && state.view === "list" && state.spread === 0) {
    paint();
    return;
  }
  const forward = SECTIONS.indexOf(section) >= SECTIONS.indexOf(state.section);
  turn(forward ? "forward" : "back", () => setSection(section));
}

document.getElementById("card-scene").addEventListener("click", () => {
  if (!state.drawn) drawCard();
});
document.getElementById("card-scene").addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && !state.drawn) {
    e.preventDefault();
    drawCard();
  }
});
document.querySelectorAll(".hit, .tab").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.stopPropagation();
    chooseSection(el.dataset.tab);
  });
});
document.getElementById("draw-again").addEventListener("click", resetDraw);
els.prev.addEventListener("click", goPrev);
els.next.addEventListener("click", goNext);

document.addEventListener("keydown", (e) => {
  if (!state.open) return;
  if (e.key === "ArrowRight") { e.preventDefault(); goNext(); }
  if (e.key === "ArrowLeft") { e.preventDefault(); goPrev(); }
  if (e.key === "Escape" && state.view === "detail") {
    turn("back", () => setSection(state.section, 0));
  }
});

paint();

// Card tilt follows the mouse (before and after drawing)
const cardScene = document.getElementById("card-scene");
const card3d = cardScene.querySelector(".card-3d");
cardScene.addEventListener("mousemove", (e) => {
  const r = cardScene.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - .5;
  const y = (e.clientY - r.top) / r.height - .5;
  const base = state.drawn ? 180 : 0;
  card3d.style.transition = "transform .15s ease-out";
  card3d.style.transform = `rotateY(${base + x * 18}deg) rotateX(${-y * 12}deg)`;
});
cardScene.addEventListener("mouseleave", () => {
  card3d.style.transition = "";
  card3d.style.transform = "";
});

// Click any photo to enlarge
const lightbox = document.createElement("div");
lightbox.className = "lightbox";
lightbox.innerHTML = '<img alt="">';
document.body.appendChild(lightbox);
lightbox.addEventListener("click", () => lightbox.classList.remove("on"));
document.addEventListener("click", (e) => {
  const img = e.target.closest(".print img");
  if (!img) return;
  e.stopPropagation();
  e.preventDefault();
  lightbox.querySelector("img").src = img.src;
  lightbox.classList.add("on");
}, true);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") lightbox.classList.remove("on");
});
