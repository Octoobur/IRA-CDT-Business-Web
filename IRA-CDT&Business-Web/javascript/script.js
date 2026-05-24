/* Meets 1.2 - Variables and data structure - it meets the
criteria because it uses const to declare a variable and the data
inside it uses multiple different data structure types such as strings
arrays and nested objects. */

// this is basically the main brain of the whole site
// every subject lives in here as its own little object
// the short key like 'admin' or 'eng' is what i use everywhere else in the code to refer to that subject
const SUBJECTS = {
  admin: {
    name: 'Admin & IT',
    tag: 'Digital - Office skills',
    icon: 'images/admin.png',
    // cls is just the css class name so each subject card can have its own colour scheme in the stylesheet
    cls: 'subj-admin',
    // accent = the main colour used for buttons and highlights
    // bg = a lighter version used for backgrounds and panels
    // dark = a dark version so text is still readable when sitting on top of bg
    accent: '#4a9eff', bg: '#dbeeff', dark: '#0a3d6b',
    level: 'National 5 / Higher',
    assessment: 'Portfolio + written exam',
    skills: 'Organisation, IT, communication, data entry, scheduling',
    description: 'Admin & IT develops essential office and digital skills used in every industry. Pupils learn to manage data, create professional documents, and use industry-standard software with confidence.',
    // careers is just a plain list of job titles linked to this subject
    careers: ['Office administrator', 'IT support technician', 'Data entry clerk', 'HR administrator', 'Personal assistant'],
    // careerSubjects maps each job title to the subjects that lead to it
    // so when a career chip shows on screen it knows which coloured subject tags to show next to it
    careerSubjects: {
      'Office administrator': ['admin', 'npa'],
      'IT support technician': ['admin', 'eng'],
      'Data entry clerk': ['admin', 'npa'],
      'HR administrator': ['admin', 'bm'],
      'Personal assistant': ['admin', 'bm']
    }
  },
  graphic: {
    name: 'Graphic Communication',
    tag: 'Design - Visual media',
    icon: 'images/graphic.png',
    cls: 'subj-graphic',
    accent: '#2e7dcc', bg: '#c8e0ff', dark: '#0a2e50',
    level: 'National 5 / Higher',
    assessment: 'Folio + design exam',
    skills: 'Visual design, technical drawing, CAD, typography, layout',
    description: 'Graphic Communication combines creative design with technical drawing skills. Pupils explore digital media, CAD software, and visual communication to produce professional-quality design work.',
    careers: ['Graphic designer', 'CAD technician', 'Architect', 'Product designer', 'Web designer'],
    careerSubjects: {
      'Graphic designer': ['graphic', 'creative'],
      'CAD technician': ['graphic', 'eng'],
      'Architect': ['graphic', 'eng'],
      'Product designer': ['graphic', 'wood'],
      'Web designer': ['graphic', 'admin']
    }
  },
  npa: {
    name: 'NPA Business & IT',
    tag: 'Business - Technology',
    icon: 'images/npa.png',
    cls: 'subj-npa',
    accent: '#d4a800', bg: '#fff7cc', dark: '#5a4200',
    level: 'NPA Level 5',
    assessment: 'Unit assessments + project',
    skills: 'IT applications, business concepts, digital literacy, teamwork',
    description: 'NPA Business & IT provides a practical introduction to both the business world and digital technology. Pupils gain a nationally recognised qualification while developing skills employers value highly.',
    careers: ['Business analyst', 'IT project coordinator', 'Digital marketing assistant', 'Accounts administrator', 'Operations assistant'],
    careerSubjects: {
      'Business analyst': ['npa', 'bm'],
      'IT project coordinator': ['npa', 'admin'],
      'Digital marketing assistant': ['npa', 'creative'],
      'Accounts administrator': ['npa', 'bm'],
      'Operations assistant': ['npa', 'admin']
    }
  },
  eng: {
    name: 'Engineering Science',
    tag: 'STEM - Practical',
    icon: 'images/eng.png',
    cls: 'subj-eng',
    accent: '#7c5cbf', bg: '#ede8ff', dark: '#2e1a6e',
    level: 'National 5 / Higher',
    assessment: 'Assignment + written exam',
    skills: 'Problem-solving, physics principles, CAD, electronics, structures',
    description: 'Engineering Science applies scientific and mathematical principles to real-world design challenges. Pupils work with electronics, structures, and mechanisms while developing strong analytical and problem-solving skills.',
    careers: ['Civil engineer', 'Mechanical engineer', 'Electronics technician', 'Engineering apprentice', 'CAD designer'],
    careerSubjects: {
      'Civil engineer': ['eng', 'graphic'],
      'Mechanical engineer': ['eng', 'wood'],
      'Electronics technician': ['eng', 'admin'],
      'Engineering apprentice': ['eng', 'wood'],
      'CAD designer': ['eng', 'graphic']
    }
  },
  bm: {
    name: 'Business Management',
    tag: 'Enterprise - Leadership',
    icon: 'images/bm.png',
    cls: 'subj-bm',
    accent: '#5a3fa0', bg: '#d8d0f0', dark: '#1e0f4a',
    level: 'National 5 / Higher',
    assessment: 'Assignment + written exam',
    skills: 'Leadership, strategy, finance, marketing, decision-making',
    description: 'Business Management teaches pupils how organisations operate and how effective decisions are made. From marketing to finance, this subject opens doors to careers across every sector.',
    careers: ['Business manager', 'Marketing executive', 'Entrepreneur', 'HR manager', 'Finance officer'],
    careerSubjects: {
      'Business manager': ['bm', 'npa'],
      'Marketing executive': ['bm', 'creative'],
      'Entrepreneur': ['bm', 'npa'],
      'HR manager': ['bm', 'admin'],
      'Finance officer': ['bm', 'npa']
    }
  },
  wood: {
    name: 'Practical Woodworking',
    tag: 'Craft - Making',
    icon: 'images/wood.png',
    cls: 'subj-wood',
    accent: '#d4a800', bg: '#fff0b3', dark: '#4a3500',
    level: 'National 5',
    assessment: 'Practical project + written',
    skills: 'Craft skills, precision, material knowledge, design, construction',
    description: 'Practical Woodworking develops hands-on making skills through designing and constructing real wooden objects. Pupils learn to use professional tools safely and produce high-quality finished pieces.',
    careers: ['Joiner / cabinet maker', 'Furniture designer', 'Construction tradesperson', 'Set designer', 'Timber specialist'],
    careerSubjects: {
      'Joiner / cabinet maker': ['wood'],
      'Furniture designer': ['wood', 'graphic'],
      'Construction tradesperson': ['wood', 'eng'],
      'Set designer': ['wood', 'creative'],
      'Timber specialist': ['wood', 'eng']
    }
  },
  creative: {
    name: 'Creative Industries',
    tag: 'Media - Arts',
    icon: 'images/creative.png',
    cls: 'subj-creative',
    accent: '#e87ab0', bg: '#ffe8f4', dark: '#5a0030',
    level: 'National 5 / Higher',
    assessment: 'Portfolio + creative project',
    skills: 'Photography, film, music, performance, digital media, storytelling',
    description: 'Creative Industries explores the full range of creative careers, from film and music to photography and digital media. Pupils develop creative confidence and practical skills for the modern creative economy.',
    careers: ['Film & media producer', 'Photographer', 'Social media manager', 'Music producer', 'Games developer'],
    careerSubjects: {
      'Film & media producer': ['creative', 'graphic'],
      'Photographer': ['creative'],
      'Social media manager': ['creative', 'bm'],
      'Music producer': ['creative'],
      'Games developer': ['creative', 'admin']
    }
  },
  jewel: {
    name: 'Jewellery Making',
    tag: 'Craft - Design',
    icon: 'images/jewel.png',
    cls: 'subj-jewel',
    accent: '#c0446e', bg: '#f4c8dc', dark: '#3d0020',
    level: 'National 5',
    assessment: 'Portfolio + practical project',
    skills: 'Metalwork, design, precision craft, finishing, creativity',
    description: 'Jewellery Making is a unique craft subject combining artistic design with skilled metalwork. Pupils design and create their own pieces using professional techniques, developing patience, precision, and a strong creative eye.',
    careers: ['Jewellery designer', 'Goldsmith / silversmith', 'Craft workshop teacher', 'Accessories designer', 'Gallery curator'],
    careerSubjects: {
      'Jewellery designer': ['jewel', 'creative'],
      'Goldsmith / silversmith': ['jewel'],
      'Craft workshop teacher': ['jewel', 'wood'],
      'Accessories designer': ['jewel', 'creative'],
      'Gallery curator': ['jewel', 'bm']
    }
  }
};

/* Meets 2.2 - Define user functions to replace repeating code sequences -
it meets the criteria because instead of copy pasting the nav HTML
into every single page the function gets called on each page instead
if you ever need to change the nav you change it in one place and 
it updates everywhere */

// activePage gets passed in so the function knows which link to highlight
// e.g. if youre on jobs.html it receives 'jobs' and adds the active class to that link
function getNavHTML(activePage) {
  // just a plain list of the normal nav links with their href and display label
  const pages = [
    { href: 'index.html',    label: 'Home' },
    { href: 'jobs.html',     label: 'Jobs' },
    { href: 'quiz.html',     label: 'Find my subject' },
    { href: 'team.html',     label: 'Our team' }
  ];

  // the subjects dropdown is built separately because it needs to loop through all subjects
  // Object.entries turns the SUBJECTS object into an array of [key, value] pairs so i can loop it
  // each subject gets a little coloured dot using its own accent colour
  const subjectDropdown = `
    <div class="nav-dropdown">
      <a class="${activePage === 'subjects' ? 'active' : ''}">Subjects</a>
      <div class="dropdown-menu">
        ${Object.entries(SUBJECTS).map(([key, s]) => `
          <a href="subjects.html#${key}">
            <span class="dropdown-dot" style="background:${s.accent};"></span>
            ${s.name}
          </a>
        `).join('')}
      </div>
    </div>`;

  // loops through the pages array and builds each link
  // .replace('.html', '') strips the extension so i can compare it to activePage cleanly
  // the ternary just slaps the active class on if its the current page, otherwise leaves it blank
  const links = pages.map(p => {
    const pageKey = p.href.replace('.html', '');
    const isActive = activePage === pageKey || (activePage === 'index' && p.href === 'index.html');
    return `<a href="${p.href}" class="${isActive ? 'active' : ''}">${p.label}</a>`;
  });

  // splice(1, 0, ...) inserts the dropdown at position 1 (right after Home) without removing anything
  links.splice(1, 0, subjectDropdown);

  return `
    <nav class="nav">
      <div class="nav-logo">
        <img src="images/logo.png" alt="Inverness Royal Academy Logo">
        <span>Inverness Royal Academy - CDT & Business Subject Guide</span>
      </div>
      <button class="burger" id="burger-button" aria-label="Toggle menu">
        <span></span><span></span><span></span>
      </button>
      <div class="nav-links">
        ${links.join('')}
      </div>
    </nav>`;
}


function initBurger() {
  const button = document.getElementById('burger-button');
  const links = document.querySelector('.nav-links');
  if (!button || !links) return;
  button.addEventListener('click', () => {
    links.classList.toggle('open');
  });
  // tap on a subject dropdown label to toggle it on mobile
  document.querySelectorAll('.nav-dropdown > a').forEach(a => {
    a.addEventListener('click', e => {
      if (window.innerWidth > 768) return;
      e.preventDefault();
      a.closest('.nav-dropdown').classList.toggle('open');
    });
  });
}

/* Meets 4.1 - Create on screen help to assist the users of a computer program - 
it meets the criteria because the text inside it is literally on screen help
to the user telling them what accessibility heatures the side has so it is
technically considered a help displayed on screen to assist users*/

// just returns the little accessibility notice bar at the top of every page
// the svg is a hand coded info icon - a circle with a little i shape drawn inside it
function getAccessBar() {
  return `
    <div class="access-bar container" style="max-width:100%;border-radius:0;">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style="flex-shrink:0;">
        <circle cx="7" cy="7" r="6" stroke="#4a9eff" stroke-width="1.5"/>
        <path d="M7 6v4M7 4.5v.5" stroke="#4a9eff" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
      <p>This site uses dyslexia-friendly fonts, open spacing, and high contrast for accessibility.</p>
    </div>`;
}

/* Meets 1.8 - Make effective use of operations and predefined functions -
It meets the criteria because it uses multiple predefined Javascript functions
that come built into the language for example Object.entries() .map()
.join() net Date() and .getFullYear rather than me writting them from scratch */
function getFooterHTML() {
  return `
    <footer>
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-brand-name">CDT & Business Department</div>
          <div class="footer-brand-desc">Helping pupils and parents discover the right CDT or Business subject with clear information on courses, careers, and the team behind each subject.</div>
        </div>
        <div class="footer-col">
          <div class="footer-col-title">Subjects</div>
          <!-- loops through every subject and spits out a footer link for each one automatically -->
          ${Object.entries(SUBJECTS).map(([key, s]) =>
            `<a href="subjects.html#${key}">${s.name}</a>`
          ).join('')}
        </div>
        <div class="footer-col">
          <div class="footer-col-title">Site</div>
          <a href="index.html">Home</a>
          <a href="subjects.html">All subjects</a>
          <a href="jobs.html">Career pathways</a>
          <a href="quiz.html">Find my subject</a>
          <a href="team.html">Our team</a>
        </div>
        <div class="footer-col">
          <div class="footer-col-title">Policies</div>
          <a href="https://www.invernessroyalacademy.org.uk/page/?title=Standards+%26amp%3B+Quality+Report&pid=59">Learning, Teaching &amp; Assessment</a>
          <a href="https://www.invernessroyalacademy.org.uk/page/?title=Mobile+Phone+Policy&pid=50">Mobile Phone Policy</a>
          <a href="https://www.invernessroyalacademy.org.uk/page/?title=Anti%2DBullying&pid=46">Anti Bullying Policy</a>
          <a href="https://www.invernessroyalacademy.org.uk/page/?title=Positive+Relationships&pid=72">Positive Relationships Policy</a>
          <a href="https://www.invernessroyalacademy.org.uk/page/?title=Absence+Reporting&pid=43">Attendance/School Procedures</a>
        </div>
      </div>
      <div class="footer-bottom">
        <!-- new Date().getFullYear() just grabs the current year automatically so i never need to update it -->
        <!-- Meets 2.6 - Follow organisation procedures to preserve the security and confidentiality of information -
        it meets the criteria because the footer includes a GDPR statement and copyright notice
        which inform users that their data is handled securely, kept confidential and only used
        for its intended purpose, showing awareness of data protection procedures -->
        <div class="footer-bottom-text">&copy; ${new Date().getFullYear()} Inverness Royal Academy | 
        We follow UK GDPR guidelines and ensure all user data is handled securely, kept confidential, 
        and only used for its intended purpose.</div>
        <div class="footer-policy-links">
          <a href="https://www.invernessroyalacademy.org.uk/page/?title=Key+Information&pid=7">Policies</a>
        </div>
      </div>
    </footer>`;
}

/* Meets 1.4 - Select associate events (including parameter passing) to screen components to implement design requirements -
it meets the criteria because it attaches an onlick event directly to the card element and
passes key as parameter into togglePanel() so it is theoretically considered and event
associated to a screen component with a parameter being passed through it*/
// linkToPage controls whether clicking the card navigates to subjects.html or opens a panel on the same page
// it defaults to false so by default cards open a panel, but on the homepage it gets passed true to link away instead
function subjectCardHTML(key, s, linkToPage = false) {
  const href = linkToPage ? `subjects.html#${key}` : `#${key}`;
  // the onclick checks whether the href contains a # (same page panel) or not (different page link)
  // if it has a # it blocks the default link behaviour and calls togglePanel instead
  // if theres no # it just lets the link do its thing normally
  return `
    <a class="subject-card ${s.cls}" href="${href}" data-key="${key}" 
    onclick="if(this.getAttribute('href').startsWith('#')){event.preventDefault();togglePanel('${key}');}">
    <div class="subject-card-img">
        <div class="subject-card-circle">
          ${s.icon ? `<img src="${s.icon}" alt="${s.name} icon" class="subject-card-icon">` : ''}
        </div>
      </div>
      <div class="subject-card-body">
        <div class="subject-card-name">${s.name}</div>
        <div class="subject-card-tag">${s.tag}</div>
      </div>
    </a>`;
}

/* Meets 2.4 - Identify and implement opportunities for error handling and reporting -
because the || [] on the career subject lookup is error handling so if the data for
a career doesn't exist it could crash the whole thing but instead it goes into
an empty array and carries on safety so its deliverately handling a possible error */
function subjectPanelHTML(key, s) {
  // builds all the career chips that appear inside the expanded panel
  // for each career it looks up which subjects are linked to it via careerSubjects
  // the || [] is the error handling bit - if a career somehow isnt in careerSubjects it uses an empty array instead of crashing
  const careerChips = s.careers.map(c => {
    const related = (s.careerSubjects[c] || []).map(k => SUBJECTS[k]);
    // each related subject becomes a little coloured tag using that subjects own bg and dark colours
    const tags = related.map(r => `<span class="job-tag" style="background:${r.bg};color:${r.dark};">${r.name}</span>`).join('');
    return `
      <div style="margin-bottom:12px;">
        <div style="font-size:0.88rem;font-weight:600;margin-bottom:5px;">${c}</div>
        <div class="job-tags">${tags}</div>
      </div>`;
  }).join('');

  // the id is panel-${key} so togglePanel can find the right panel to open or close
  return `
    <div class="subject-panel" id="panel-${key}">
      <div class="panel-header" style="background:${s.bg};">
        <div class="panel-circle" style="background:${s.accent};"></div>
        <div>
          <div class="panel-title" style="color:${s.dark};">${s.name}</div>
          <div class="panel-dept">${s.level} - CDT & Business Department</div>
        </div>
        <!-- clicking the x calls togglePanel with the same key - since the panel is already open it closes it -->
        <button onclick="togglePanel('${key}')" style="margin-left:auto;background:none;border:none;font-size:1.2rem;cursor:pointer;color:${s.dark};opacity:.6;">✕</button>
      </div>
      <div class="panel-body">
        <p style="margin-bottom:20px;">${s.description}</p>
        <div class="panel-grid">
          <div class="panel-pill">
            <div class="panel-pill-label">Level</div>
            <div class="panel-pill-val">${s.level}</div>
          </div>
          <div class="panel-pill">
            <div class="panel-pill-label">Assessment</div>
            <div class="panel-pill-val">${s.assessment}</div>
          </div>
          <div class="panel-pill">
            <div class="panel-pill-label">Skills developed</div>
            <div class="panel-pill-val" style="font-size:0.78rem;">${s.skills}</div>
          </div>
        </div>
        <div class="panel-two">
          <div>
            <div class="panel-section-title">Career pathways</div>
            ${careerChips}
          </div>
          <div>
            <div class="panel-section-title">Hear from the teacher</div>
            <div class="video-placeholder"> Video embed placeholder</div>
            <a href="quiz.html" class="button button-primary" style="background:${s.accent};width:100%;justify-content:center;">Find out if this suits you</a>
          </div>
        </div>
      </div>
    </div>`;
}

/* Meets 1.5 - Implement event handling using control structures to meet the design algortithms -
it meets the criteria because it uses control structures it has two if statements and a .forEach()
loop inside an event driven function to decide what to open what to close and whether to scroll or not
the logic of the accordion entirely depends on those control structures running in the right order */
function togglePanel(key) {
  // find the panel on the page using its id
  // if it doesnt exist for some reason just bail out early to avoid an error
  const panel = document.getElementById(`panel-${key}`);
  if (!panel) return;

  // check if its already open BEFORE closing everything
  // this matters because the next line closes all panels including this one
  // so i need to remember whether it was open before that happens
  const isOpen = panel.classList.contains('open');

  // close every single panel so only one can be open at a time (accordion style)
  document.querySelectorAll('.subject-panel').forEach(p => p.classList.remove('open'));

  // if the panel wasnt already open then open it and scroll to it
  // if it was already open clicking it again just leaves it closed (acts as a toggle)
  if (!isOpen) {
    panel.classList.add('open');
    // the 50ms delay lets the panel start expanding before the scroll kicks in
    // without this the scroll fires before the panel has any height so it ends up in the wrong spot
    setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
  }
}

/* Project D - Changing Styles Programmatically (JavaScript) -
it meets the criteria because it directly changes the style.display property of
card elements using JavaScript based on what the user clicks */
function initJobsFilter() {
  const buttons = document.querySelectorAll('.filter-button');
  const cards = document.querySelectorAll('.job-card[data-subjects]');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      // remove active from all buttons first then add it to just the one that was clicked
      buttons.forEach(b => b.classList.remove('active'));
      button.classList.add('active');

      // dataset.filter reads the data-filter attribute off the button e.g. data-filter="admin"
      const filter = button.dataset.filter;

      // show or hide each card depending on whether it matches the selected filter
      // setting display to '' (empty string) resets it back to the css default which shows it
      // setting it to 'none' hides it
      cards.forEach(card => {
        const subjects = card.dataset.subjects;
        card.style.display = (filter === 'all' || subjects.includes(filter)) ? '' : 'none';
      });
    });
  });
}

/* Meets 2.3 - Implement data validation for inputs - it meets the criteria because the ?? 0 on the
asnswer lookup is data validation if a user somehow submits and answer that doesnt
match any of the expected options instead of returning undefined and breaking the scoring
it defaults to 0 checking and handling unexpected input */

/* Meets 1.7 - Select and use standard input / output commands to implement design requirements - 
This meets the criteria because the system uses standdard input commands through the form
where user responses are collected using input fields and passed into the scoring function
as an array. Standard output is implemented by displaying the processed results
on screen output by innerHTML which presents the final calculated quiz result to the
user */
function scoreQuiz(answers) {
  // start every subject at 0 - they all earn points as we go through the answers
  const scores = {};
  Object.keys(SUBJECTS).forEach(k => scores[k] = 0);

  // each entry in mapping corresponds to a quiz question by index like in parallel arrays
  // it lists which subjects should get points if the user agrees with that question
  // e.g. question 0 (enjoy computers) gives points to admin and npa
  // question 9 (interested in film/music/media) only gives points to creative
  const mapping = [
    ['admin', 'npa'],                  // 1.  Enjoy working with computers
    ['graphic', 'creative'],           // 2.  Enjoy creative work
    ['wood', 'jewel'],                 // 3.  Enjoy making things with hands
    ['bm', 'npa'],                     // 4.  Interested in running a business
    ['graphic', 'creative'],           // 5.  Enjoy drawing or design
    ['bm', 'admin'],                   // 6.  Prefer working in a team
    ['eng', 'graphic'],                // 7.  Interested in engineering or science
    ['jewel', 'creative'],             // 8.  Enjoy arts and crafts
    ['admin', 'bm'],                   // 9.  Like office environments
    ['creative'],                      // 10. Interested in film/music/media
    ['wood', 'eng'],                   // 11. Enjoy working with wood/materials
    ['jewel'],                         // 12. Interested in jewellery
    ['admin', 'bm'],                   // 13. Like planning and organising
    ['graphic'],                       // 14. Interested in graphic design
    ['eng', 'bm'],                     // 15. Enjoy problem-solving
    ['wood', 'eng'],                   // 16. Interested in construction
    ['eng', 'graphic'],                // 17. Like learning how things work
    ['wood', 'jewel', 'eng'],          // 18. Prefer practical over theory
    ['jewel', 'creative'],             // 19. Interested in fashion/retail
    ['creative', 'bm'],                // 20. Enjoy presenting/performing
    ['creative', 'bm', 'npa'],         // 21. Interested in social media/marketing
    ['admin', 'npa'],                  // 22. Enjoy data/spreadsheets
    ['bm'],                            // 23. Like managing/leading others
    ['wood', 'graphic'],               // 24. Interested in product/furniture design
    ['jewel', 'graphic', 'eng']        // 25. Enjoy detailed, precise work
  ];

  // go through each answer and add points to the relevant subjects
  // the object converts the text answer into a points value (strongly agree = 2, sometimes = 0.5 etc.)
  // ?? 0 is the safety net - if somehow the answer doesnt match anything it gives 0 instead of breaking
  answers.forEach((val, i) => {
    const score = { 'Strongly agree': 2, 'Yes': 2, 'Agree': 1, 'Sometimes': 0.5, 'No': 0, 'Disagree': 0 }[val] ?? 0;
    if (mapping[i]) mapping[i].forEach(k => scores[k] += score);
  });

  // sort all subjects from highest score to lowest so the winner is first
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);

  // top is the winner (first item after sorting)
  const top = sorted[0];

  // max is the highest score across all subjects - used to calculate the percentage match
  const max = sorted.reduce((a, b) => a[1] > b[1] ? a : b)[1];

  // work out what percentage the top subject scored relative to the max
  // the max > 0 check stops a divide by zero crash if someone answered no to literally everything
  const pct = max > 0 ? Math.round((top[1] / max) * 100) : 0;

  return { key: top[0], score: top[1], pct, ranking: sorted };
}

/* Meets 1.3 - Select and assign properties to screen components to implement design requirements -
it meets the criteria because it directly sets properties on a screen component at runtime wrap.innerHTML
sets the content wrap.classList.add('show') sets the class and every colour
and label inside is assigned dynamically from the subject data the elements properties are all being
set by the code baed on the quiz results */
function showResult(key, pct) {
  // look up the full subject data using the key e.g. 'admin' or 'eng'
  const s = SUBJECTS[key];

  // result-wrap is an empty div on quiz.html that waits to be filled in when the quiz is done
  const wrap = document.getElementById('result-wrap');

  // if the div doesnt exist on this page just stop - no point crashing
  if (!wrap) return;

  // build and inject the result card html
  // all the colours and text come straight from the SUBJECTS data so it matches the subject automatically
  wrap.innerHTML = `
    <div class="result-card" style="border-color:${s.accent};">
      <div class="result-header" style="background:${s.bg};">
        <div class="result-circle" style="background:${s.accent};"></div>
        <div>
          <div class="result-title" style="color:${s.dark};">${s.name}</div>
          <div class="result-pct" style="color:${s.accent};">${pct}% match based on your answers</div>
        </div>
      </div>
      <div class="result-body">
        <p style="margin-bottom:14px;">${s.description}</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <a href="subjects.html#${key}" class="button button-primary" style="background:${s.accent};">View subject</a>
          <a href="subjects.html" class="button button-outline" style="color:var(--text);border-color:var(--border);">See all subjects</a>
        </div>
      </div>
    </div>`;

  // adding show makes the result card visible (its hidden in css until this class gets added)
  // then scroll to it so the user doesnt have to scroll down to find it themselves
  wrap.classList.add('show');
  wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}