/* 1. EDIT THESE SETTINGS FIRST.
   Add photographs in a folder named assets beside index.html.
   Replace empty profile strings with your actual URLs and CV path. */
const profiles = {
  linkedin: 'https://www.linkedin.com/in/saurab-rauniyar-phd-51072a17/',
  scholar: 'https://scholar.google.com/citations?user=uIqxfbkAAAAJ&hl=en&inst=4058163445224007304&oi=ao',
  github: 'https://github.com/SaurabRauniyar',
  cv: 'assets/documents/cv.pdf' // Example: 'assets/cv.pdf'
};



/* Homepage slideshow images and descriptions */

const photos = [
    {
        file: 'assets/home/UiO-1.jpg',
        title: 'University of Oslo',
        place: 'NORWAY',
        detail: 'Doctor of Philiosphy',
        type: 'campus'
    },
    {
        file: 'assets/home/itnac.jpg',
        title: 'Best Full Paper Award',
        place: 'SYDNEY, AUSTRALIA · 2024',
        detail: '34th International Telecommunication Networks and Applications Conference',
        type: 'certificate'
    },
    {
        file: 'assets/home/UiO-2.jpg',
        title: 'University of Oslo',
        place: 'NORWAY',
        detail: 'Academic & Research Journey',
        type: 'campus'
    },
    {
        file: 'assets/home/YZU-5.jpg',
        title: 'Yuan Ze University',
        place: 'TAIWAN',
        detail: 'Master of Science in Electrical and Communication Engineering',
        type: 'campus'
    },
    {
        file: 'assets/home/MNIT-8.jpg',
        title: 'MNIT Jaipur',
        place: 'INDIA',
        detail: 'Bachelor of Technology in Electronics and Communication Engineering',
        type: 'campus'
    },
    {
        file: 'assets/home/UiO-3.jpg',
        title: 'University of Oslo',
        place: 'NORWAY',
        detail: 'Research & Innovation',
        type: 'campus'
    },
    {
        file: 'assets/home/YZU-6.jpg',
        title: 'Yuan Ze University',
        place: 'TAIWAN',
        detail: 'Communication Engineering Department',
        type: 'campus'
    },
    {
        file: 'assets/home/UiO-4.jpg',
        title: 'University of Oslo',
        place: 'NORWAY',
        detail: 'Doctoral Studies',
        type: 'campus'
    },
    {
        file: 'assets/home/YZU-7.jpg',
        title: 'Yuan Ze University',
        place: 'TAIWAN',
        detail: 'MAIN ENTRANCE',
        type: 'campus'
    }
];


const intervalMs = 2000;

/* 2. Slideshow: these SVG illustrations are placeholders, not actual venues. */
function placeholder(type, index) {
  const campus = `<path fill="#d7e3eb" d="M0 310 120 240 250 320 370 215 600 330V680H0z"/><path fill="#a7bfce" d="M0 365 180 270 300 380 470 285 600 360V680H0z"/><rect x="84" y="275" width="432" height="250" rx="3" fill="#7895aa"/><path d="M60 275 300 160 540 275Z" fill="#59778e"/><rect x="262" y="338" width="76" height="187" fill="#395b73"/>${[116,188,356,428].map(x=>`<rect x="${x}" y="320" width="48" height="86" fill="#e1ebf2"/><rect x="${x}" y="432" width="48" height="58" fill="#c4d6e2"/>`).join('')}<path d="M0 548H600V680H0z" fill="#afc5d4"/><path d="M262 525H338L450 680H150z" fill="#dbe6ed"/>`;

  const conference = `<rect x="62" y="120" width="476" height="310" rx="12" fill="#607f96"/><rect x="85" y="145" width="430" height="250" rx="5" fill="#dbe8f1"/><path d="M120 320 210 265 285 290 360 210 480 245" stroke="#7698b1" stroke-width="12" fill="none"/>${[0,1,2].map(r=>[0,1,2,3,4].map(c=>`<circle cx="${100+c*100}" cy="${470+r*75}" r="25" fill="${r%2?'#7894a8':'#466681'}"/>`).join('')).join('')}`;
  
  const tech = `<rect x="80" y="130" width="440" height="420" rx="14" fill="#7894a8"/>${[0,1,2,3].map(i=>`<rect x="${100+i*105}" y="155" width="85" height="370" rx="5" fill="#35556e"/>${[0,1,2,3,4,5].map(j=>`<rect x="${110+i*105}" y="${172+j*55}" width="65" height="34" rx="3" fill="#a4bdcf"/><circle cx="${120+i*105}" cy="${189+j*55}" r="3" fill="#e7f4fb"/>`).join('')}`).join('')}`;
 
  return `<div class="slide-placeholder" aria-hidden="true"><svg viewBox="0 0 600 680" preserveAspectRatio="xMidYMid slice"><rect width="600" height="680" fill="${['#dce7ee','#d4e3eb','#e4e9ed','#c7d8e5','#cbdce8'][index %5]}"/><circle cx="470" cy="105" r="58" fill="#f5f8fa" opacity=".8"/>${type==='campus'?campus:type==='conference'?conference:tech}</svg><span class="placeholder-label">PHOTO PLACEHOLDER</span></div>`;
}
const slideArea = document.getElementById('slides');
const dotsArea = document.getElementById('dots');
const pauseButton = document.getElementById('pause');
let current = 0;
let timer = null;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let paused = reducedMotion.matches;
const gallery = document.querySelector('.gallery');
let hovering = false;
let focused = false;

photos.forEach((photo, index) => {
  const slide = document.createElement('div');
  slide.className = 'slide';
  slide.setAttribute('aria-hidden', 'true');
  slide.innerHTML = placeholder(photo.type, index);
  // The illustration stays visible when a photograph is missing.
  const img = new Image();
  img.alt = photo.title;
  img.onload = () => { slide.replaceChildren(img); };
  img.src = photo.file;
  slideArea.appendChild(slide);
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', `Show ${photo.title}`);
  dot.addEventListener('click', () => { showPhoto(index); restartTimer(); });
  dotsArea.appendChild(dot);
});
function showPhoto(index) {
  current = (index + photos.length) % photos.length;
  [...slideArea.children].forEach((slide, i) => {
    slide.classList.toggle('active', i === current);
    slide.setAttribute('aria-hidden', String(i !== current));
  });
  [...dotsArea.children].forEach((dot, i) => {
    dot.classList.toggle('active', i === current);
    dot.setAttribute('aria-pressed', String(i === current));
  });
  const photo = photos[current];
  document.getElementById('photo-place').textContent = photo.place;
  document.getElementById('photo-title').textContent = photo.title;
  document.getElementById('photo-detail').textContent = photo.detail;
  document.getElementById('counter').textContent = `${String(current + 1).padStart(2, '0')} / ${String(photos.length).padStart(2, '0')}`;
}
function restartTimer() {
  clearInterval(timer);
  timer = null;
  if (!paused && !hovering && !focused && !document.hidden) {
    timer = setInterval(() => showPhoto(current + 1), intervalMs);
  }
}
function updatePauseButton() {
  const label = paused ? 'Play slideshow' : 'Pause slideshow';
  pauseButton.setAttribute('aria-label', label);
  pauseButton.title = label;
  pauseButton.innerHTML = paused ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 12 7-12 7z"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5v14M15 5v14"/></svg>';
}
document.getElementById('prev').addEventListener('click', () => { showPhoto(current - 1); restartTimer(); });
document.getElementById('next').addEventListener('click', () => { showPhoto(current + 1); restartTimer(); });
pauseButton.addEventListener('click', () => { paused = !paused; updatePauseButton(); restartTimer(); });
gallery.addEventListener('mouseenter', () => { hovering = true; restartTimer(); });
gallery.addEventListener('mouseleave', () => { hovering = false; restartTimer(); });
gallery.addEventListener('focusin', () => { focused = true; restartTimer(); });
gallery.addEventListener('focusout', event => { if (!gallery.contains(event.relatedTarget)) { focused = false; restartTimer(); } });
document.addEventListener('visibilitychange', restartTimer);
reducedMotion.addEventListener('change', event => { paused = event.matches; updatePauseButton(); restartTimer(); });
showPhoto(0);
updatePauseButton();
restartTimer();

/* 3. Mobile navigation. Future pages are intentionally not built yet. */
const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('navigation');
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Open navigation');
}
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } });
let noticeTimer;
function notify(message) {
  const notice = document.getElementById('notice');
  notice.textContent = message;
  notice.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.hidden = true; }, 4500);
}
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', event => {
  closeMenu();
  if (link.hasAttribute('data-future')) {
    event.preventDefault();
    notify(`${link.textContent} will be added in the next stage.`);
  }
}));

/* 4. Connect your real CV and professional profiles. */
document.querySelectorAll('[data-profile]').forEach(link => {
  const key = link.dataset.profile;
  if (profiles[key]) {
    link.href = profiles[key];
    if (key === 'cv') link.setAttribute('download', '');
    else { link.target = '_blank'; link.rel = 'noopener noreferrer'; }
  } else {
    link.addEventListener('click', event => {
      event.preventDefault();
      notify(key === 'cv' ? 'CV not added yet. Set its file path in script.js.' : 'Profile link not added yet. Set its URL in script.js.');
    });
  }
});
document.getElementById('year').textContent = new Date().getFullYear();



/* =========================================
   EXPERIENCE - SPIRAL BINDING
========================================== */

const bookBinding = document.getElementById('bookBinding');

/* Generate 23 antique bronze spiral rings */

for (let i = 0; i < 23; i++) {

    const ring = document.createElement('span');

    ring.className = 'bronze-ring';

    bookBinding.appendChild(ring);

}

/* End of spiral binding */

/* =========================================
   EXPERIENCE - NOTEBOOK TITLE PAGE
========================================== */

const bookPage = document.getElementById('bookPage');

/* Display the title page and table of contents */

function displayContents() {

    bookPage.innerHTML = `

        <div class="book-title-page">

    <span class="book-small-label">
        PROFESSIONAL EXPERIENCE
    </span>

    <h2>Four Chapters. One Journey.</h2>

    

    <div class="book-ornament"></div>

</div>

        <div class="book-small-label">
            TABLE OF CONTENTS
        </div>

        <button class="book-index-item" data-open-chapter="0">
    <span class="book-index-number">01</span>
    <span class="book-index-title">Research &amp; Development</span>
    <span class="book-index-arrow">›</span>
</button>

<button class="book-index-item" data-open-chapter="1">
    <span class="book-index-number">02</span>
    <span class="book-index-title">Machine Learning</span>
    <span class="book-index-arrow">›</span>
</button>

<button class="book-index-item" data-open-chapter="2">
    <span class="book-index-number">03</span>
    <span class="book-index-title">Industrial Engineering</span>
    <span class="book-index-arrow">›</span>
</button>

<button class="book-index-item" data-open-chapter="3">
    <span class="book-index-number">04</span>
    <span class="book-index-title">Telecommunications</span>
    <span class="book-index-arrow">›</span>
</button>

        <div class="book-page-footer">
            PROFESSIONAL PORTFOLIO
        </div>

        `;

}

/* Display the title page when the website loads */

displayContents();

/* End of notebook title page */



/* CHAPTER 01 - RESEARCH FELLOW */
function displayResearchChapter() {

    bookPage.innerHTML = `

        <div class="book-small-label">
            CHAPTER 01 / 04
        </div>

        <h2 class="book-chapter-title">
            PhD Research Fellow
        </h2>

        <div class="book-company">
            University of Oslo
        </div>

        <p class="book-date">
            2022–2026 · 🇳🇴 Norway
        </p>

        <hr class="book-divider">

        <h3 class="book-section-title">
            Connecting research with industry.
        </h3>

        <p class="book-description">
            Conducting advanced research in next-generation
            wireless communication systems in collaboration
            with SINTEF Digital and Kongsberg Maritime.
        </p>

        <h3 class="book-section-title">
            Key Responsibilities
        </h3>

        <ul class="book-responsibilities">
            <li>Wireless communication research</li>
            <li>Algorithm design and development</li>
            <li>Mathematical modelling and simulation</li>
            <li>Network performance evaluation</li>
            <li>Academic and industrial collaboration</li>
            <li>Scientific publications and presentations</li>
        </ul>

        <h3 class="book-section-title">
            Key Achievements
        </h3>

        <ul class="book-responsibilities">
            <li>More than 10 scientific publications</li>
            <li>Best Full Paper Award, ITNAC 2024, Australia</li>
        </ul>

        <h3 class="book-section-title">
            Technical Competencies
        </h3>

        <div class="book-skills">
            <span class="book-skill">Python</span>
            <span class="book-skill">MATLAB</span>
            <span class="book-skill">Wireless Communication</span>
            <span class="book-skill">Mathematical Modelling</span>
            <span class="book-skill">Simulation</span>
            <span class="book-skill">Data Analytics</span>
            <span class="book-skill">Research & Development</span>
        </div>

        <div class="book-page-footer">
            CHAPTER 01
        </div>

    `;

}

/* CHAPTER 02 - MACHINE LEARNING ENGINEER */
function displayMLChapter() {

    bookPage.innerHTML = `

        <div class="book-small-label">
            CHAPTER 02 / 04
        </div>

        <h2 class="book-chapter-title">
            Machine Learning Engineer
        </h2>

        <div class="book-company">
            Vyobotics
        </div>

        <p class="book-date">
            2021–2022 · 🇸🇬 Singapore
        </p>

        <hr class="book-divider">

        <h3 class="book-section-title">
            Making machines intelligent.
        </h3>

        <p class="book-description">
            Applying artificial intelligence and machine learning
            to robotics, computer vision and sensor data to
            develop intelligent technological solutions.
        </p>

        <h3 class="book-section-title">
            Key Responsibilities
        </h3>

        <ul class="book-responsibilities">
            <li>Machine learning model development</li>
            <li>Image classification and object detection</li>
            <li>Robotics and sensor data processing</li>
            <li>Model training, testing and evaluation</li>
            <li>Computer vision applications</li>
        </ul>

        <h3 class="book-section-title">
            Technical Competencies
        </h3>

        <div class="book-skills">
            <span class="book-skill">Python</span>
            <span class="book-skill">Machine Learning</span>
            <span class="book-skill">Deep Learning</span>
            <span class="book-skill">CNN</span>
            <span class="book-skill">Computer Vision</span>
            <span class="book-skill">Robotics</span>
        </div>

        <div class="book-page-footer">
            CHAPTER 02
        </div>

    `;

}

/* CHAPTER 03 - INDUSTRIAL ENGINEERING */
function displayIndustryChapter() {

    bookPage.innerHTML = `

        <div class="book-small-label">
            CHAPTER 03 / 04
        </div>

        <h2 class="book-chapter-title">
            Industrial Engineer
        </h2>

        <div class="book-company">
            Maxxis
        </div>

        <p class="book-date">
            2015–2020 · 🇹🇼 Taiwan · 🇮🇳 India
        </p>

        <hr class="book-divider">

        <h3 class="book-section-title">
            Building systems from the ground up.
        </h3>

        <p class="book-description">
            Five years of industrial engineering experience,
            including large-scale greenfield project execution,
            industrial automation and engineering coordination.
        </p>

        <h3 class="book-section-title">
            Key Responsibilities
        </h3>

        <ul class="book-responsibilities">
            <li>Greenfield project execution</li>
            <li>Industrial engineering and automation</li>
            <li>Technical project coordination</li>
            <li>Engineering team coordination</li>
            <li>Technical operations and troubleshooting</li>
        </ul>

        <h3 class="book-section-title">
            Technical Competencies
        </h3>

        <div class="book-skills">
            <span class="book-skill">PLC</span>
            <span class="book-skill">Automation</span>
            <span class="book-skill">Project Management</span>
            <span class="book-skill">Industrial Systems</span>
            <span class="book-skill">Team Leadership</span>
        </div>

        <div class="book-page-footer">
            CHAPTER 03
        </div>

    `;

}

/* CHAPTER 04 - TELECOMMUNICATIONS */
function displayTelecomChapter() {

    bookPage.innerHTML = `

        <div class="book-small-label">
            CHAPTER 04 / 04
        </div>

        <h2 class="book-chapter-title">
            Telecommunications Engineer
        </h2>

        <div class="book-company">
            Shiva and Kusum Construction
        </div>

        <p class="book-date">
            2012–2013 · 🇳🇵 Nepal
        </p>

        <hr class="book-divider">

        <h3 class="book-section-title">
            Connecting people through technology.
        </h3>

        <p class="book-description">
            My professional journey began in telecommunications,
            working with network infrastructure and field engineering.
        </p>

        <h3 class="book-section-title">
            Key Responsibilities
        </h3>

        <ul class="book-responsibilities">
            <li>BTS installation and configuration</li>
            <li>Equipment testing and troubleshooting</li>
            <li>Telecommunications infrastructure deployment</li>
        </ul>

        <h3 class="book-section-title">
            Technical Competencies
        </h3>

        <div class="book-skills">

            <span class="book-skill">BTS</span>
            <span class="book-skill">Networking</span>
            <span class="book-skill">Wireless Systems</span>
            <span class="book-skill">Troubleshooting</span>

        </div>

        <div class="book-page-footer">
            CHAPTER 04
        </div>

    `;

}

/* EXPERIENCE - PAGE TURNING */
function flipBookPage() {

    bookPage.classList.remove('is-flipping');

    void bookPage.offsetWidth;

    bookPage.classList.add('is-flipping');

}

/* EXPERIENCE - UNIFIED BOOK NAVIGATION */
const bookmarkButtons = document.querySelectorAll('.book-bookmark');
const bookPrevious = document.getElementById('bookPrevious');
const bookNext = document.getElementById('bookNext');
const bookCounter = document.getElementById('bookCounter');
const bookContents = document.getElementById('bookContents');

const bookChapters = [
    displayResearchChapter,
    displayMLChapter,
    displayIndustryChapter,
    displayTelecomChapter
];

const bookChapterNames = [
    'Research & Development',
    'Machine Learning',
    'Industrial Engineering',
    'Telecommunications'
];

let currentBookChapter = 0;

function updateBookNavigation() {
    bookCounter.textContent = `0${currentBookChapter} / 04`;
    bookmarkButtons.forEach(button => {
        const index = Number(button.dataset.chapter);
        const selected = index + 1 === currentBookChapter;
        button.classList.toggle('is-selected', selected);
        button.setAttribute('aria-pressed', String(selected));
        button.title = bookChapterNames[index];
        button.setAttribute('aria-label', `Chapter ${index + 1}: ${bookChapterNames[index]}`);
    });
    bookPrevious.disabled = currentBookChapter === 0;
    bookNext.disabled = currentBookChapter === bookChapters.length;
}

function navigateBook(page) {
    if (!Number.isInteger(page) || page < 0 || page > bookChapters.length) return;
    currentBookChapter = page;
    if (page === 0) {
        displayContents();
    } else {
        bookChapters[page - 1]();
    }
    bookPage.scrollTop = 0;
    flipBookPage();
    updateBookNavigation();
}

bookPage.addEventListener('click', event => {
    const button = event.target.closest('[data-open-chapter]');
    if (button) navigateBook(Number(button.dataset.openChapter) + 1);
});

bookmarkButtons.forEach(button => {
    button.addEventListener('click', () => {
        navigateBook(Number(button.dataset.chapter) + 1);
    });
});

bookPrevious.addEventListener('click', () => navigateBook(currentBookChapter - 1));
bookNext.addEventListener('click', () => navigateBook(currentBookChapter + 1));
bookContents.addEventListener('click', () => navigateBook(0));

updateBookNavigation();



/* =========================================
   EDUCATION - ACADEMIC RAILWAY JOURNEY
========================================== */


/* =========================================
   1. ACADEMIC STATION DATA

   Contains university information, study
   periods, degree titles and photographs.
========================================== */

const educationData = [

    /* Station 01 - India */

    {
        country: '🇮🇳 INDIA',

        degree: 'Bachelor of Technology (BTech)',

        university: 'Malaviya National Institute of Technology (MNIT), Jaipur',

        period: '2008–2012',

        subject: 'Electronics and Communication Engineering',

        image: 'assets/home/MNIT-8.jpg'
    },


    /* Station 02 - Taiwan */

    {
        country: '🇹🇼 TAIWAN',

        degree: 'Master of Science (MSc)',

        university: 'Yuan Ze University',

        period: '2013–2015',

        subject: 'Electrical and Communication Engineering',

        image: 'assets/home/YZU-5.jpg'
    },


    /* Station 03 - Norway */

    {
        country: '🇳🇴 NORWAY',

        degree: 'Doctor of Philosophy (PhD)',

        university: 'University of Oslo',

        period: '2022–2026',

        subject: 'Computer Science · Wireless Communications',

        image: 'assets/home/UiO-1.jpg'
    }

];


/* =========================================
   2. CONNECT HTML ELEMENTS
========================================== */

const educationSection =
    document.getElementById('education');

const educationTrain =
    document.getElementById('educationTrain');

const educationStations =
    document.querySelectorAll('.education-station');

const educationMarkers =
    document.querySelectorAll('.railway-marker');

const educationImage =
    document.getElementById('educationImage');

const educationStationLabel =
    document.getElementById('educationStationLabel');

const educationDegree =
    document.getElementById('educationDegree');

const educationUniversity =
    document.getElementById('educationUniversity');

const educationPeriod =
    document.getElementById('educationPeriod');

const educationSubject =
    document.getElementById('educationSubject');

const educationCounter =
    document.getElementById('educationCounter');

const educationPrevious =
    document.getElementById('educationPrevious');

const educationNext =
    document.getElementById('educationNext');

const educationPause =
    document.getElementById('educationPause');


/* =========================================
   3. ANIMATION SETTINGS
========================================== */

/* Begin at Station 01 */

let currentEducationStation = 0;

/* Automatic rotation timer */

let educationTimer = null;

/* Photograph transition timer */

let educationImageTimer = null;

/* Time spent between station changes */

const educationInterval = 5000;

/* Horizontal train positions */

const educationPositions = [
    '16.6667%',
    '50%',
    '83.3333%'
];

/* Respect accessibility preferences */

const educationReducedMotion =
    window.matchMedia('(prefers-reduced-motion: reduce)');

/* Automatic movement status */

let educationPaused = educationReducedMotion.matches;

/* Mouse hover and keyboard focus status */

let educationHovering = false;

let educationFocused = false;


/* =========================================
   4. PRELOAD UNIVERSITY PHOTOGRAPHS

   Loads photographs in advance to minimise
   delays when changing academic stations.
========================================== */

educationData.forEach(station => {

    const image = new Image();

    image.src = station.image;

});


/* =========================================
   5. DISPLAY SELECTED ACADEMIC STATION
========================================== */

function showEducationStation(index) {

    /* Allow continuous circular navigation */

    currentEducationStation =
        (index + educationData.length)
        % educationData.length;


    /* Retrieve selected university information */

    const station =
        educationData[currentEducationStation];


    /* Move the train to the selected station */

    educationTrain.style.left =
        educationPositions[currentEducationStation];


    /* Highlight the selected station button */

    educationStations.forEach((button, i) => {

        const active = i === currentEducationStation;

        button.classList.toggle('is-active', active);

        button.setAttribute(
            'aria-pressed',
            String(active)
        );

    });


    /* Highlight the selected railway marker */

    educationMarkers.forEach((marker, i) => {

        marker.classList.toggle(
            'is-active',
            i === currentEducationStation
        );

    });


    /* Format station number */

    const stationNumber =
        String(currentEducationStation + 1)
        .padStart(2, '0');


    /* Update country and station number */

    educationStationLabel.textContent =
        `STATION ${stationNumber} · ${station.country}`;


    /* Update academic information */

    educationDegree.textContent =
        station.degree;

    educationUniversity.textContent =
        station.university;

    educationPeriod.textContent =
        station.period;

    educationSubject.textContent =
        station.subject;


    /* Update the station counter */

    educationCounter.textContent =
        `Station ${stationNumber} / 03`;


    /* Cancel any previous photograph transition */

    clearTimeout(educationImageTimer);


    /* Change photograph immediately if reduced
       motion is preferred */

    if (educationReducedMotion.matches) {

        educationImage.src = station.image;

        educationImage.alt = station.university;

        educationImage.classList.remove('is-changing');

    } else {

        /* Fade out the current photograph */

        educationImage.classList.add('is-changing');


        /* Replace photograph and fade it back in */

        educationImageTimer = setTimeout(() => {

            educationImage.src = station.image;

            educationImage.alt = station.university;

            educationImage.classList.remove('is-changing');

        }, 500);

    }

}


/* =========================================
   6. AUTOMATIC TRAIN MOVEMENT
========================================== */

/* Automatic train movement controlled
   by the Play/Pause button */

function restartEducationTimer() {

    /* Clear the existing timer */

    clearInterval(educationTimer);

    educationTimer = null;

    /* Continue when playback is enabled
       and the browser tab is visible */

    if (!educationPaused && !document.hidden) {

        educationTimer = setInterval(() => {

            showEducationStation(
                currentEducationStation + 1
            );

        }, educationInterval);

    }

}

/* =========================================
   7. PLAY / PAUSE BUTTON
========================================== */

function updateEducationPauseButton() {

    if (educationPaused) {

        educationPause.textContent = '▶ Play';

        educationPause.setAttribute(
            'aria-label',
            'Play automatic academic journey'
        );

    } else {

        educationPause.textContent = 'Ⅱ Pause';

        educationPause.setAttribute(
            'aria-label',
            'Pause automatic academic journey'
        );

    }

}


/* Toggle automatic playback */

educationPause.addEventListener('click', () => {

    educationPaused = !educationPaused;

    updateEducationPauseButton();

    restartEducationTimer();

});


/* =========================================
   8. MANUAL STATION SELECTION
========================================== */

educationStations.forEach(button => {

    button.addEventListener('click', () => {

        const index =
            Number(button.dataset.station);

        showEducationStation(index);

        restartEducationTimer();

    });

});


/* =========================================
   9. PREVIOUS AND NEXT BUTTONS
========================================== */

/* Previous academic station */

educationPrevious.addEventListener('click', () => {

    showEducationStation(
        currentEducationStation - 1
    );

    restartEducationTimer();

});


/* Next academic station */

educationNext.addEventListener('click', () => {

    showEducationStation(
        currentEducationStation + 1
    );

    restartEducationTimer();

});





/* =========================================
   12. BROWSER VISIBILITY

   Pause automatic movement when the
   visitor switches to another browser tab.
========================================== */

document.addEventListener(
    'visibilitychange',
    restartEducationTimer
);


/* =========================================
   13. REDUCED MOTION PREFERENCES
========================================== */

educationReducedMotion.addEventListener('change', event => {

    educationPaused = event.matches;

    updateEducationPauseButton();

    restartEducationTimer();

});


/* =========================================
   14. INITIALISE THE EDUCATION JOURNEY
========================================== */

/* The initial HTML already displays Station 01 */

updateEducationPauseButton();

/* Start automatic movement */

restartEducationTimer();


/* =========================================
   END OF EDUCATION - ACADEMIC RAILWAY JOURNEY
========================================== */





/* =========================================
   HONORS & AWARDS - HALL OF DISTINCTION
========================================== */


/* =========================================
   1. ACHIEVEMENT DATABASE
========================================== */

const honorsData = [

    /* Achievement 1: EPI Academy */

    {
        category: "PROFESSIONAL DEVELOPMENT SCHOLARSHIP",

        title: "EPI Academy Scholarship",

        meta: "2026 · EPI Academy",

        description:
            "Awarded a scholarship for the Data Centre Foundation Course (DCFC), supporting professional development in data centre infrastructure and operations.",

        link: ""
    },


    /* Achievement 2: Cisco Student Travel Grant */

    {
        category: "INTERNATIONAL TRAVEL GRANT",

        title: "Cisco Student Travel Grant",

        meta: "2025 · New Zealand 🇳🇿",

        description:
            "Awarded a Cisco Student Travel Grant to support international academic participation and research exchange.",

        link: ""
    },


    /* Achievement 3: ESoA Full Scholarship */

    {
        category: "INTERNATIONAL FULL SCHOLARSHIP",

        title: "ESoA Full Scholarship",

        meta: "2024 · TU Braunschweig, Germany 🇩🇪",

        description:
            "Awarded a full scholarship to attend the European School of Antennas (ESoA) course on Mobile Radio Propagation for 5G and Beyond.",

        link: ""
    },


    /* Achievement 4: Global Young Scientists Summit */

    {
        category: "INTERNATIONAL SCIENTIFIC RECOGNITION",

        title: "Top 200 Young Scientists",

        meta: "2022 · Global Young Scientists Summit, Singapore 🇸🇬",

        description:
            "Selected among 200 young scientists to participate in the Global Young Scientists Summit (GYSS), an international platform for scientific exchange and interdisciplinary learning.",

        link: ""
    },


    /* Achievement 5: AI-DLDA Scholarship */

    {
        category: "COMPETITIVE SCHOLARSHIP AWARD",

        title: "AI-DLDA Scholarship Award",

        meta: "2021 · University of Udine, Italy 🇮🇹",

        description:
            "Awarded a €500 scholarship for the white paper titled 'Towards a Secure and Energy Efficient Crowdsourcing Model Using Federated Learning for Manufacturing Industries'.",

        link: ""
    },


    /* Achievement 6: Taiwanese Government Scholarship */

    {
        category: "FULL ACADEMIC SCHOLARSHIP",

        title: "Taiwanese Government Scholarship",

        meta: "2013–2015 · Yuan Ze University, Taiwan 🇹🇼",

        description:
            "Awarded a full government scholarship to pursue a master's degree in Electrical Communication Engineering at Yuan Ze University.",

        link: ""
    },


    /* Achievement 7: Indian Government Scholarship */

    {
        category: "FULL ACADEMIC SCHOLARSHIP",

        title: "Indian Government Scholarship",

        meta: "2008–2012 · MNIT Jaipur, India 🇮🇳",

        description:
            "Awarded a full government scholarship to pursue a bachelor's degree in Electronics and Communication Engineering at Malaviya National Institute of Technology Jaipur.",

        link: ""
    }

];


/* =========================================
   2. CONNECT HTML ELEMENTS
========================================== */

const honorSelectors =
    document.querySelectorAll(
        "#honours .honor-selector"
    );

const honorDetails =
    document.getElementById("honorDetails");

const honorCategory =
    document.getElementById("honorCategory");

const honorTitle =
    document.getElementById("honorTitle");

const honorMeta =
    document.getElementById("honorMeta");

const honorDescription =
    document.getElementById("honorDescription");

const honorLink =
    document.getElementById("honorLink");

const honorCounter =
    document.getElementById("honorCounter");

const honorPrevious =
    document.getElementById("honorPrevious");

const honorNext =
    document.getElementById("honorNext");


/* =========================================
   3. CURRENT SELECTED ACHIEVEMENT
========================================== */

let currentHonor = 0;


/* =========================================
   4. DISPLAY SELECTED ACHIEVEMENT
========================================== */

function displayHonor(index) {

    /* Circular navigation */

    currentHonor =
        (index + honorsData.length) %
        honorsData.length;


    /* Retrieve selected achievement */

    const achievement = honorsData[currentHonor];


    /* Update achievement details */

    honorCategory.textContent = achievement.category;

    honorTitle.textContent = achievement.title;

    honorMeta.textContent = achievement.meta;

    honorDescription.textContent =
        achievement.description;


    /* Update active circular icon */

    honorSelectors.forEach((button, i) => {

        const isActive = i === currentHonor;

        button.classList.toggle("active", isActive);

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );

    });


    /* Show certificate only when available */

    if (achievement.link) {

        honorLink.href = achievement.link;

        honorLink.hidden = false;

    } else {

        honorLink.removeAttribute("href");

        honorLink.hidden = true;

    }


    /* Update achievement counter */

    honorCounter.textContent =

        String(currentHonor + 1).padStart(2, "0")

        + " / " +

        String(honorsData.length).padStart(2, "0");


    /* Restart gentle transition animation */

    honorDetails.classList.remove("is-changing");

    void honorDetails.offsetWidth;

    honorDetails.classList.add("is-changing");

}


/* =========================================
   5. CONNECT CIRCULAR ACHIEVEMENT ICONS
========================================== */

honorSelectors.forEach((button) => {

    button.addEventListener("click", () => {

        const index = Number(button.dataset.honor);

        displayHonor(index);

    });

});


/* =========================================
   6. PREVIOUS ACHIEVEMENT BUTTON
========================================== */

honorPrevious.addEventListener("click", () => {

    displayHonor(currentHonor - 1);

});


/* =========================================
   7. NEXT ACHIEVEMENT BUTTON
========================================== */

honorNext.addEventListener("click", () => {

    displayHonor(currentHonor + 1);

});


/* =========================================
   8. INITIALIZE HONORS SECTION
========================================== */

displayHonor(0);


/* =========================================
   END OF HONORS & AWARDS - HALL OF DISTINCTION
========================================== */