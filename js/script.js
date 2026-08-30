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
    brideName: "Ayushi",
    groomFullName: "Ashish Vijay Mishra",
    brideFullName: "Aayushi Rajesh Tiwari",

    // Couple Bios
    groomBio: "A passionate software engineer who believes in love at first sight.",
    brideBio: "A creative designer with a heart full of dreams and kindness.",

    // Couple Photos (replace with actual photo URLs or local paths)
    groomPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    bridePhoto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face",

    // Parents
    groomParents: "Son of Mr. Vijay Mishra & Mrs. Radha Mishra",
    brideParents: "Daughter of Mr. Rajesh Tiwari & Mrs. Savitri Tiwari",

    // Wedding Date & Time (ISO format: YYYY-MM-DDTHH:MM:SS)
    weddingDate: "2026-12-09T20:00:00",
    weddingDateDisplay: "09th December 2026",

    // Venue
    venue: "Kalasam Lawns",
    venueAddress: "Ghodbunder Rd, near Jagnath Mahadev Temple, Gaimukh Gaon, Thane West, Thane, Maharashtra 400615, India",
    mapLink: "https://www.google.co.in/maps/place/Kalasam+Lawns+%7C+Best+Wedding+Venue+in+Thane/@19.2848855,72.9388065,17z/data=!3m1!4b1!4m6!3m5!1s0x3be7bb0260464ca1:0x5417370f1ead72fb!8m2!3d19.2848855!4d72.9413814!16s%2Fg%2F11stqryc87?entry=ttu&g_ep=EgoyMDI2MDgxMC4wIKXMDSoASAFQAw%3D%3D",

    // Contact - Groom
    groomPhone: "+919011316002",
    groomWhatsApp: "919011316002",

    // Contact - Bride
    bridePhone: "+919820308866",
    brideWhatsApp: "919820308866",

    // Music (path to audio file in assets/music/)
    musicFile: "assets/music/wedding-music.mp3",

    // RSVP Google Form URL
    rsvpFormUrl: "https://forms.google.com/your-form-id",

    // Gallery Images (replace with actual image URLs or local paths)
    galleryImages: [
        "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=600&h=600&fit=crop",
        "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&h=600&fit=crop"
    ],

    // Love Story Timeline
    loveStory: [
        {
            date: "January 2020",
            title: "First Meeting",
            description: "We met at a friend's birthday party. It was a magical evening that changed our lives forever."
        },
        {
            date: "March 2020",
            title: "First Date",
            description: "Our first official date was at a cozy café. Hours felt like minutes as we lost ourselves in conversation."
        },
        {
            date: "December 2021",
            title: "The Trip That Changed Everything",
            description: "A spontaneous trip to the mountains where we realized we couldn't imagine life without each other."
        },
        {
            date: "June 2023",
            title: "The Proposal",
            description: "Under a canopy of stars, he got down on one knee and asked the question that started this beautiful journey."
        },
        {
            date: "February 2025",
            title: "Our Forever Begins",
            description: "The day we become one — surrounded by family, friends, and endless love."
        }
    ],

    // Wedding Events
    events: [
        {
            name: "Engagement",
            icon: "💍",
            date: "07th February 2025",
            time: "7:00 PM onwards",
            venue: "Murlidhar Banquet, Thane"
        },
        {
            name: "Mehendi",
            icon: "🌿",
            date: "11th February 2025",
            time: "4:00 PM onwards",
            venue: "Singh Villa, Jaipur"
        },
        {
            name: "Haldi",
            icon: "🌼",
            date: "12th February 2025",
            time: "10:00 AM onwards",
            venue: "Sharma Residence, Jaipur"
        },
        {
            name: "Sangeet",
            icon: "🎶",
            date: "13th February 2025",
            time: "7:00 PM onwards",
            venue: "The Grand Palace Banquet Hall"
        },
        {
            name: "Wedding",
            icon: "💒",
            date: "14th February 2025",
            time: "10:00 AM onwards",
            venue: "The Grand Palace Banquet Hall"
        },
        {
            name: "Reception",
            icon: "🥂",
            date: "14th February 2025",
            time: "7:00 PM onwards",
            venue: "The Grand Palace Banquet Hall"
        }
    ],

    // Family Members
    family: [
        { name: "Mr. Vijay Mishra", relation: "Father of Groom", side: "Groom's Family" },
        { name: "Mrs. Sunita Sharma", relation: "Mother of Groom", side: "Groom's Family" },
        { name: "Mr. Vikram Singh", relation: "Father of Bride", side: "Bride's Family" },
        { name: "Mrs. Meera Singh", relation: "Mother of Bride", side: "Bride's Family" }
    ],

    // Wedding Quotes (one will be randomly displayed)
    quotes: [
        "Two souls with but a single thought, two hearts that beat as one.",
        "In all the world, there is no heart for me like yours.",
        "Whatever our souls are made of, his and mine are the same.",
        "I have found the one whom my soul loves.",
        "Love is composed of a single soul inhabiting two bodies.",
        "Grow old along with me, the best is yet to be."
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
        lightbox: document.getElementById('lightbox'),
        lightboxImg: document.getElementById('lightboxImg'),
        lightboxClose: document.getElementById('lightboxClose'),
        lightboxPrev: document.getElementById('lightboxPrev'),
        lightboxNext: document.getElementById('lightboxNext'),
        lightboxCounter: document.getElementById('lightboxCounter'),
        galleryGrid: document.getElementById('galleryGrid'),
        eventsGrid: document.getElementById('eventsGrid'),
        timeline: document.getElementById('timeline'),
        familyGrid: document.getElementById('familyGrid')
    };

    let currentLightboxIndex = 0;
    let isMusicPlaying = false;

    // ====== INITIALIZATION ======
    function init() {
        populateContent();
        setupOpeningScreen();
        setupNavigation();
        setupCountdown();
        setupGallery();
        setupLightbox();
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

        // Quote
        const randomQuote = cfg.quotes[Math.floor(Math.random() * cfg.quotes.length)];
        setText('heroQuote', `"${randomQuote}"`);

        // Couple
        setImage('bridePhoto', cfg.bridePhoto, `Photo of ${cfg.brideFullName}`);
        setImage('groomPhoto', cfg.groomPhoto, `Photo of ${cfg.groomFullName}`);
        setText('brideFullName', cfg.brideFullName);
        setText('groomFullName', cfg.groomFullName);
        setText('brideBio', cfg.brideBio);
        setText('groomBio', cfg.groomBio);
        setText('brideParents', cfg.brideParents);
        setText('groomParents', cfg.groomParents);

        // Venue
        setText('venueName', cfg.venue);
        setText('venueAddress', cfg.venueAddress);
        setAttr('venueMapBtn', 'href', cfg.mapLink);

        // RSVP
        setAttr('rsvpBtn', 'href', cfg.rsvpFormUrl);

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
        buildTimeline(cfg.loveStory);
        buildEvents(cfg.events);
        buildFamily(cfg.family);
        buildGallery(cfg.galleryImages);
    }

    function setText(id, text) {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    }

    function setAttr(id, attr, value) {
        const el = document.getElementById(id);
        if (el) el.setAttribute(attr, value);
    }

    function setImage(id, src, alt) {
        const el = document.getElementById(id);
        if (el) {
            el.src = src;
            el.alt = alt;
        }
    }

    // ====== BUILD TIMELINE ======
    function buildTimeline(stories) {
        if (!DOM.timeline || !stories.length) return;
        DOM.timeline.innerHTML = stories.map(story => `
            <div class="timeline-item reveal">
                <p class="timeline-date">${escapeHtml(story.date)}</p>
                <h3 class="timeline-title">${escapeHtml(story.title)}</h3>
                <p class="timeline-text">${escapeHtml(story.description)}</p>
            </div>
        `).join('');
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

    // ====== BUILD GALLERY ======
    function buildGallery(images) {
        if (!DOM.galleryGrid || !images.length) return;
        DOM.galleryGrid.innerHTML = images.map((src, index) => `
            <div class="gallery-item reveal" data-index="${index}" role="button" tabindex="0" aria-label="View photo ${index + 1}">
                <img src="${escapeHtml(src)}" alt="Wedding photo ${index + 1}" loading="lazy">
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

    // ====== GALLERY & LIGHTBOX ======
    function setupGallery() {
        DOM.galleryGrid.addEventListener('click', function (e) {
            const item = e.target.closest('.gallery-item');
            if (item) openLightbox(parseInt(item.dataset.index, 10));
        });

        DOM.galleryGrid.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                const item = e.target.closest('.gallery-item');
                if (item) {
                    e.preventDefault();
                    openLightbox(parseInt(item.dataset.index, 10));
                }
            }
        });
    }

    function setupLightbox() {
        DOM.lightboxClose.addEventListener('click', closeLightbox);
        DOM.lightboxPrev.addEventListener('click', function () { navigateLightbox(-1); });
        DOM.lightboxNext.addEventListener('click', function () { navigateLightbox(1); });

        DOM.lightbox.addEventListener('click', function (e) {
            if (e.target === DOM.lightbox) closeLightbox();
        });

        document.addEventListener('keydown', function (e) {
            if (!DOM.lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
            if (e.key === 'ArrowRight') navigateLightbox(1);
        });

        // Touch swipe support
        let touchStartX = 0;
        DOM.lightbox.addEventListener('touchstart', function (e) {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        DOM.lightbox.addEventListener('touchend', function (e) {
            const touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                navigateLightbox(diff > 0 ? 1 : -1);
            }
        }, { passive: true });
    }

    function openLightbox(index) {
        currentLightboxIndex = index;
        updateLightboxImage();
        DOM.lightbox.classList.add('active');
        DOM.lightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('no-scroll');
    }

    function closeLightbox() {
        DOM.lightbox.classList.remove('active');
        DOM.lightbox.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('no-scroll');
    }

    function navigateLightbox(direction) {
        const images = WEDDING_CONFIG.galleryImages;
        currentLightboxIndex = (currentLightboxIndex + direction + images.length) % images.length;
        updateLightboxImage();
    }

    function updateLightboxImage() {
        const images = WEDDING_CONFIG.galleryImages;
        DOM.lightboxImg.src = images[currentLightboxIndex];
        DOM.lightboxImg.alt = `Wedding photo ${currentLightboxIndex + 1} of ${images.length}`;
        DOM.lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${images.length}`;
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
