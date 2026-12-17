/*
 * Photo albums for the Media page, newest first.
 *
 * To add an event:
 *   1. Make a folder for it in images/events/, e.g. images/events/2027-lab-retreat/
 *   2. Put its photos in that folder (web-sized: about 1600 pixels on the long side)
 *   3. Add an entry at the top of the list below
 *
 * Each entry has:
 *   id:     the album's folder name, e.g. "2027-lab-retreat" (lets news items link straight to it)
 *   title:  the event, e.g. "Lab retreat"
 *   date:   shown on the card, e.g. "June 2027" (optional)
 *   photos: the photo files, in the order they should be shown; the first one is the cover
 *   captions: one line per photo, in the same order (optional)
 */
const ALBUMS = [
    { id: "2026-zhijian-defense", title: "Zhijian's thesis defense", date: "September 22, 2026",
      photos: ["images/events/2026-zhijian-defense/1.jpg"] },
    { id: "2026-stephen-defense", title: "Stephen's thesis defense", date: "September 15, 2026",
      photos: ["images/events/2026-stephen-defense/1.jpg"] },
    { id: "2026-acs", title: "ACS Colloids", date: "June 2026",
      photos: ["images/events/2026-acs/1.jpg"] },
    { id: "2026-graduation", title: "Graduation Ceremony", date: "May 2026",
      photos: ["images/events/2026-graduation/1.jpg",
               "images/events/2026-graduation/2.jpg"] },
    { id: "2025-jacky-defense", title: "Jacky's thesis defense", date: "November 24, 2025",
      photos: ["images/events/2025-jacky-defense/1.jpg"] },
    { id: "2025-oluwafemi-defense", title: "Oluwafemi's thesis defense", date: "September 23, 2025",
      photos: ["images/events/2025-oluwafemi-defense/1.jpg"] },
    { id: "2025-ivy-defense", title: "Ivy's thesis defense", date: "August 29, 2025",
      photos: ["images/events/2025-ivy-defense/1.jpg"] },
    { id: "2025-graduation", title: "Graduation Ceremony", date: "May 2025",
      photos: ["images/events/2025-graduation/1.jpg"] },
    { id: "2024-summer-party", title: "Summer Group Party", date: "July 2024",
      photos: ["images/events/2024-summer-party/1.jpg"] },
    { id: "2023-winter-party", title: "Winter Group Party", date: "December 2023",
      photos: ["images/events/2023-winter-party/1.jpg"] },
    { id: "2023-aiche", title: "AIChE Annual Meeting", date: "November 2023",
      photos: ["images/events/2023-aiche/1.jpg"] },
    { id: "2023-arthur-defense", title: "Arthur's thesis defense", date: "July 14, 2023",
      photos: ["images/events/2023-arthur-defense/1.jpg"] },
    { title: "Summer Group Party", date: "Summer 2023",
      photos: ["images/lab_summer2023.jpg"] },
    { title: "Winter Group Party", date: "December 2022",
      photos: ["images/lab_december2022.jpg"] },
    { title: "Lab Group Photo", date: "Winter 2021",
      photos: ["images/lab_nodate3.jpg"] },
    { title: "Lab Group Photo", date: "Fall 2021",
      photos: ["images/lab_nodate1.jpg", "images/lab_nodate2.jpg"] },
    { title: "Winter Group Party", date: "December 2018",
      photos: ["images/lab_december2018.jpg"] },
    { title: "Winter Group Party", date: "December 2016",
      photos: ["images/lab_december2016.jpg"] },
];

/* Album cards */
function renderAlbums(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = ALBUMS.map((a, i) => {
        const n = a.photos.length;
        const label = a.title + (a.date ? ', ' + a.date : '');
        return '<button type="button" class="album-card" data-album="' + i + '"' + (a.id ? ' id="' + a.id + '"' : '') + ' aria-label="Open photos: ' + label + '">' +
            '<span class="album-cover"><img src="' + a.photos[0] + '" alt="" loading="lazy">' +
            (n > 1 ? '<span class="album-count">' + n + ' photos</span>' : '') + '</span>' +
            '<span class="album-body">' +
            (a.date ? '<span class="news-date">' + a.date + '</span>' : '') +
            '<span class="album-title">' + a.title + '</span></span></button>';
    }).join('');
}

/* Full-screen viewer: steps through one album's photos */
function setupAlbumViewer(gridId) {
    const box = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImage');
    const title = document.getElementById('lightboxTitle');
    const caption = document.getElementById('lightboxCaption');
    const count = document.getElementById('lightboxCount');
    const prev = document.getElementById('lightboxPrev');
    const next = document.getElementById('lightboxNext');
    const close = document.getElementById('lightboxClose');
    let album = null, index = 0, opener = null;

    function show(i) {
        const n = album.photos.length;
        index = (i + n) % n;
        img.src = album.photos[index];
        img.alt = album.title + (album.date ? ', ' + album.date : '') + ', photo ' + (index + 1) + ' of ' + n;
        caption.textContent = (album.captions && album.captions[index]) || '';
        count.textContent = n > 1 ? (index + 1) + ' / ' + n : '';
        // Load the next photo early so stepping through feels instant
        if (n > 1) new Image().src = album.photos[(index + 1) % n];
    }
    function open(a, from) {
        album = ALBUMS[a];
        opener = from;
        title.textContent = album.title + (album.date ? ' · ' + album.date : '');
        box.classList.toggle('single', album.photos.length === 1);
        show(0);
        box.classList.add('active');
        document.body.style.overflow = 'hidden';
        close.focus();
    }
    function shut() {
        box.classList.remove('active');
        document.body.style.overflow = '';
        img.src = '';
        if (opener) opener.focus();
    }

    document.getElementById(gridId).addEventListener('click', e => {
        const card = e.target.closest('.album-card');
        if (card) open(+card.dataset.album, card);
    });
    // A link like media.html#2026-zhijian-defense opens that album straight away
    function openFromLink() {
        const id = decodeURIComponent(location.hash.slice(1));
        const i = ALBUMS.findIndex(a => a.id === id);
        if (i < 0) return;
        const card = document.getElementById(id);
        card.scrollIntoView({ block: 'center' });
        open(i, card);
    }
    window.addEventListener('hashchange', openFromLink);
    openFromLink();

    prev.addEventListener('click', () => show(index - 1));
    next.addEventListener('click', () => show(index + 1));
    close.addEventListener('click', shut);
    box.addEventListener('click', e => { if (e.target === box) shut(); });
    document.addEventListener('keydown', e => {
        if (!box.classList.contains('active')) return;
        if (e.key === 'Escape') shut();
        if (album.photos.length > 1 && e.key === 'ArrowRight') show(index + 1);
        if (album.photos.length > 1 && e.key === 'ArrowLeft') show(index - 1);
    });
    // Swipe left/right on phones
    let startX = null;
    box.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', e => {
        if (startX === null || album.photos.length < 2) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
        startX = null;
    });
}
