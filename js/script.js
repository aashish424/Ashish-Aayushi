/**
 * ====================================================================
 * WEDDING INVITATION - CONFIGURATION
 * ====================================================================
 * Edit this single object to customize the entire wedding website.
 * All content, dates, contacts, and links are configured here.
 * ====================================================================
 */
const WEDDING_CONFIG = {
    // Couple Names
    groomName: "Ashish",
    brideName: "Aayushi",
    groomFullName: "Chi. Ashish Mishra",
    brideFullName: "Aayu. Aayushi Tiwari",

    // Hero message (from the invitation card)
    heroMessage: "Your presence and blessings are the greatest gift for us.",

    // Wedding Date & Time (ISO format: YYYY-MM-DDTHH:MM:SS) - Dwarpooja, Wednesday 09 Dec 2026
    weddingDate: "2026-12-09T18:30:00",
    weddingDateDisplay: "Wednesday, 09th December 2026",

    // Venue
    venue: "Kalasam Lawns",
    venueAddress: "Ghodbunder Road, near Jagannath Mahadev Mandir, Gaimukh Gaon, Thane (W), Maharashtra - 400 615",
    mapLink: "https://www.google.co.in/maps/place/Kalasam+Lawns+%7C+Best+Wedding+Venue+in+Thane/@19.2848855,72.9388065,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7bb0260464ca1:0x5417370f1ead72fb!8m2!3d19.2848855!4d72.9413814!16s%2Fg%2F11stqryc87?entry=ttu&g_ep=EgoyMDI2MDgxMC4wIKXMDSoASAFQAw%3D%3D",

    // Contact - Groom
    groomPhone: "+919011316002",
    groomWhatsApp: "919011316002",

    // Contact - Bride
    bridePhone: "+919820308866",
    brideWhatsApp: "919820308866",

    // Music (path to audio file in assets/music/)
    musicFile: "assets/music/wedding-music.mp3",

    // Wedding Events
    events: [
        {
            name: "Engagement",
            icon: "\u{1F48D}",
            date: "Monday, 07th December 2026",
            time: "7:00 PM onwards",
            venue: "Murlidhar Banquets, Owala, Thane"
        },
        {
            name: "Jaimala & Reception",
            icon: "\u{1F490}",
            date: "Wednesday, 09th December 2026",
            time: "7:30 PM onwards",
            venue: "Kalasam Lawns, Ghodbunder Road, Thane (W)"
        },
        {
            name: "Wedding (Overnight)",
            icon: "\u{1F525}",
            date: "Wednesday, 09th December 2026 \u00B7 Margashirsha Shukla Pratipada",
            time: "Dwarpooja from 6:30 PM \u00B7 Vidai on Thursday, 10th December",
            venue: "Kalasam Lawns, Ghodbunder Road, Thane (W)"
        }
    ],

    // Family Members
    family: [
        { name: "Param Pujya Dandi Swami Shri Ramnarayan (Ramlakhan Mishra) Ji Maharaj", relation: "Divine Blessings", side: "Paavan Aashirwad" },
        { name: "Shri Kripashankar Mishra, Shri Prabhashankar Mishra, Shri Bhupendra Mishra, Shri Ranjan Mishra, Shri Pradip Mishra & the entire Mishra family", relation: "Awaiting your warm presence", side: "Swagatakankshi" },
        { name: "Rahul, Manendra, Rohit, Shivam, Siddharth, Satyam, Ved, Ansh", relation: "Eager to see you", side: "Darshanabhilashi" },
        { name: "Shubhi, Yashi, Prithu, Atharv, Rivansh", relation: "\"Haldi hai, chandan hai, rishton ka bandhan hai, mere chacha ki shaadi mein aapka abhinandan hai...\"", side: "With Love" },
        { name: "Shri Ravishankar Mishra", relation: "With humble regards", side: "Vineet" },
        { name: "Shri Vijayshankar Mishra", relation: "Mob. 9321739465 / 9867752487", side: "Invitation From" }
    ]
};

/**
 * ====================================================================
 * APPLICATION CODE - Do not modify below unless customizing behavior
 * ====================================================================
 */

(function () {
    'use strict';

    // ====== DOM REFERENCES ======
    const DOM = {
        openingScreen: document.getElementById('openingScreen'),
        btnOpenInvitation: document.getElementById('btnOpenInvitation'),
        invitationMain: document.getElementById('invitationMain'),
        mainNav: document.getElementById('mainNav'),
        navToggle: document.getElementById('navToggle'),
        navLinks: document.getElementById('navLinks'),
        scrollProgress: document.getElementById('scrollProgress'),
        backToTop: document.getElementById('backToTop'),
        musicPlayer: document.getElementById('musicPlayer'),
        musicIcon: document.getElementById('musicIcon'),
        bgMusic: document.getElementById('bgMusic'),
        petalsContainer: document.getElementById('petalsContainer'),
        eventsGrid: document.getElementById('eventsGrid'),
        familyGrid: document.getElementById('familyGrid')
    };

    let isMusicPlaying = false;

    // ====== INITIALIZATION ======
    function init() {
        populateContent();
        setupOpeningScreen();
        setupNavigation();
        setupCountdown();
        setupMusic();
        setupScrollEffects();
        setupBackToTop();
        setupCalendarDownload();
        setupCopyAddress();
        startPetals();
    }

    // ====== POPULATE CONTENT FROM CONFIG ======
    function populateContent() {
        const cfg = WEDDING_CONFIG;

        // Opening Screen
        setText('openingBride', cfg.brideName);
        setText('openingGroom', cfg.groomName);
        setText('openingDate', cfg.weddingDateDisplay);
        setText('openingVenue', cfg.venue);

        // Hero
        setText('heroBride', cfg.brideName);
        setText('heroGroom', cfg.groomName);
        setText('heroDate', cfg.weddingDateDisplay);

        setText('heroQuote', cfg.heroMessage);

        // Venue
        setText('venueName', cfg.venue);
        setText('venueAddress', cfg.venueAddress);
        setAttr('venueMapBtn', 'href', cfg.mapLink);

        // Contact
        setText('contactBrideName', cfg.brideFullName);
        setText('contactGroomName', cfg.groomFullName);
        setAttr('callBride', 'href', `tel:${cfg.bridePhone}`);
        setAttr('callGroom', 'href', `tel:${cfg.groomPhone}`);
        setAttr('whatsappBride', 'href', `https://wa.me/${cfg.brideWhatsApp}`);
        setAttr('whatsappGroom', 'href', `https://wa.me/${cfg.groomWhatsApp}`);

        // Footer
        setText('footerNames', `${cfg.brideName} & ${cfg.groomName}`);
        setText('footerDate', cfg.weddingDateDisplay);

        // Music
        const musicSource = DOM.bgMusic.querySelector('source');
        if (musicSource) musicSource.src = cfg.musicFile;
        DOM.bgMusic.load();

        // Build dynamic sections
        buildEvents(cfg.events);
        buildFamily(cfg.family);
    }

    function setText(id, text) {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    }

    function setAttr(id, attr, value) {
        const el = document.getElementById(id);
        if (el) el.setAttribute(attr, value);
    }

    // ====== BUILD EVENTS ======
    function buildEvents(events) {
        if (!DOM.eventsGrid || !events.length) return;
        DOM.eventsGrid.innerHTML = events.map(event => `
            <article class="event-card reveal" aria-label="${escapeHtml(event.name)} ceremony">
                <div class="event-icon" aria-hidden="true">${event.icon}</div>
                <h3 class="event-name">${escapeHtml(event.name)}</h3>
                <p class="event-date">${escapeHtml(event.date)}</p>
                <p class="event-time">${escapeHtml(event.time)}</p>
                <p class="event-venue">${escapeHtml(event.venue)}</p>
            </article>
        `).join('');
    }

    // ====== BUILD FAMILY ======
    function buildFamily(members) {
        if (!DOM.familyGrid || !members.length) return;
        DOM.familyGrid.innerHTML = members.map(member => `
            <div class="family-card reveal">
                <p class="family-side">${escapeHtml(member.side)}</p>
                <h3 class="family-name">${escapeHtml(member.name)}</h3>
                <p class="family-relation">${escapeHtml(member.relation)}</p>
            </div>
        `).join('');
    }

    // ====== OPENING SCREEN ======
    function setupOpeningScreen() {
        document.body.classList.add('no-scroll');

        DOM.btnOpenInvitation.addEventListener('click', function () {
            DOM.openingScreen.classList.add('hidden');
            DOM.invitationMain.removeAttribute('aria-hidden');
            document.body.classList.remove('no-scroll');

            setTimeout(function () {
                DOM.mainNav.classList.add('visible');
                triggerRevealAnimations();
            }, 400);
        });
    }

    // ====== NAVIGATION ======
    function setupNavigation() {
        DOM.navToggle.addEventListener('click', function () {
            const isOpen = DOM.navLinks.classList.toggle('open');
            DOM.navToggle.setAttribute('aria-expanded', isOpen);
        });

        DOM.navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                DOM.navLinks.classList.remove('open');
                DOM.navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // ====== COUNTDOWN ======
    function setupCountdown() {
        const targetDate = new Date(WEDDING_CONFIG.weddingDate).getTime();

        function updateCountdown() {
            const now = Date.now();
            const diff = targetDate - now;

            if (diff <= 0) {
                setText('countDays', '00');
                setText('countHours', '00');
                setText('countMinutes', '00');
                setText('countSeconds', '00');
                return;
            }

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            setText('countDays', String(days).padStart(2, '0'));
            setText('countHours', String(hours).padStart(2, '0'));
            setText('countMinutes', String(minutes).padStart(2, '0'));
            setText('countSeconds', String(seconds).padStart(2, '0'));
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    // ====== MUSIC ======
    function setupMusic() {
        DOM.musicPlayer.addEventListener('click', function () {
            if (isMusicPlaying) {
                DOM.bgMusic.pause();
                DOM.musicPlayer.classList.remove('playing');
                DOM.musicIcon.textContent = '♪';
            } else {
                DOM.bgMusic.play().catch(function () {
                    // Autoplay blocked by browser — silently ignore
                });
                DOM.musicPlayer.classList.add('playing');
                DOM.musicIcon.textContent = '♫';
            }
            isMusicPlaying = !isMusicPlaying;
        });
    }

    // ====== SCROLL EFFECTS ======
    function setupScrollEffects() {
        let ticking = false;

        window.addEventListener('scroll', function () {
            if (!ticking) {
                window.requestAnimationFrame(function () {
                    updateScrollProgress();
                    triggerRevealAnimations();
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }

    function updateScrollProgress() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        DOM.scrollProgress.style.width = progress + '%';
    }

    function triggerRevealAnimations() {
        const reveals = document.querySelectorAll('.reveal:not(.active)');
        const windowHeight = window.innerHeight;

        reveals.forEach(function (el) {
            const top = el.getBoundingClientRect().top;
            if (top < windowHeight - 80) {
                el.classList.add('active');
            }
        });
    }

    // ====== BACK TO TOP ======
    function setupBackToTop() {
        window.addEventListener('scroll', function () {
            if (window.pageYOffset > 600) {
                DOM.backToTop.classList.add('visible');
            } else {
                DOM.backToTop.classList.remove('visible');
            }
        }, { passive: true });

        DOM.backToTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ====== CALENDAR DOWNLOAD (.ics) ======
    function setupCalendarDownload() {
        const btn = document.getElementById('downloadCalendar');
        if (!btn) return;

        btn.addEventListener('click', function () {
            const cfg = WEDDING_CONFIG;
            const startDate = new Date(cfg.weddingDate);
            const endDate = new Date(startDate.getTime() + 4 * 60 * 60 * 1000); // 4 hours

            const formatDate = function (d) {
                return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
            };

            const icsContent = [
                'BEGIN:VCALENDAR',
                'VERSION:2.0',
                'PRODID:-//Wedding//Invitation//EN',
                'BEGIN:VEVENT',
                'DTSTART:' + formatDate(startDate),
                'DTEND:' + formatDate(endDate),
                'SUMMARY:Wedding of ' + cfg.brideName + ' & ' + cfg.groomName,
                'LOCATION:' + cfg.venue + ', ' + cfg.venueAddress,
                'DESCRIPTION:You are invited to the wedding celebration of ' + cfg.brideFullName + ' and ' + cfg.groomFullName,
                'END:VEVENT',
                'END:VCALENDAR'
            ].join('\r\n');

            const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'wedding-invitation.ics';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        });
    }

    // ====== COPY ADDRESS ======
    function setupCopyAddress() {
        const btn = document.getElementById('copyAddressBtn');
        if (!btn) return;

        btn.addEventListener('click', function () {
            const address = WEDDING_CONFIG.venue + ', ' + WEDDING_CONFIG.venueAddress;

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(address).then(function () {
                    showCopyFeedback(btn);
                });
            } else {
                // Fallback for older browsers
                const textarea = document.createElement('textarea');
                textarea.value = address;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                showCopyFeedback(btn);
            }
        });
    }

    function showCopyFeedback(btn) {
        const original = btn.textContent;
        btn.textContent = '✓ Copied!';
        btn.disabled = true;
        setTimeout(function () {
            btn.textContent = original;
            btn.disabled = false;
        }, 2000);
    }

    // ====== FLOATING PETALS ======
    function startPetals() {
        const petals = ['🌸', '🌺', '✿', '❀', '🪷'];
        const maxPetals = 15;

        function createPetal() {
            if (DOM.petalsContainer.children.length >= maxPetals) return;

            const petal = document.createElement('span');
            petal.classList.add('petal');
            petal.textContent = petals[Math.floor(Math.random() * petals.length)];
            petal.style.left = Math.random() * 100 + '%';
            petal.style.animationDuration = (8 + Math.random() * 8) + 's';
            petal.style.fontSize = (0.8 + Math.random() * 0.8) + 'rem';
            petal.style.opacity = (0.4 + Math.random() * 0.4).toString();

            DOM.petalsContainer.appendChild(petal);

            petal.addEventListener('animationend', function () {
                petal.remove();
            });
        }

        // Create petals at intervals
        setInterval(createPetal, 1500);
    }

    // ====== UTILITY ======
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // ====== START ======
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
