(function () {
    'use strict';

    // Mobile navigation drawer
    var menuToggle = document.getElementById('menuToggle');
    var mobileDrawer = document.getElementById('mobileDrawer');
    document.getElementById('copyright-year').innerText = (new Date().getFullYear());

    if (menuToggle && mobileDrawer) {
        menuToggle.addEventListener('click', function (event) {
            event.preventDefault(); // если toggle — ссылка

            var isOpen = !mobileDrawer.hasAttribute('hidden');
            if (isOpen) {
                mobileDrawer.setAttribute('hidden', '');
                mobileDrawer.classList.remove('is-open');
                menuToggle.setAttribute('aria-expanded', 'false');
            } else {
                mobileDrawer.removeAttribute('hidden');
                mobileDrawer.classList.add('is-open');
                menuToggle.setAttribute('aria-expanded', 'true');
            }
        });

        var mobileLinks = mobileDrawer.querySelectorAll('a.mobile-nav-link');
        mobileLinks.forEach(function (link) {
            link.addEventListener('click', function (event) {
                event.preventDefault();

                mobileDrawer.setAttribute('hidden', '');
                mobileDrawer.classList.remove('is-open');
                menuToggle.setAttribute('aria-expanded', 'false');

                var href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    var target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            });
        });
    }

    // Desktop navigation links
    var desktopNavLinks = document.querySelectorAll('.nav-links .nav-link');
    desktopNavLinks.forEach(function (link) {
        link.addEventListener('click', function (event) {
            var href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                event.preventDefault();
                var target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Portfolio screenshot lightbox
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightboxImage');
    var lightboxTitle = document.getElementById('lightboxTitle');
    var lightboxClose = document.getElementById('lightboxClose');
    var triggers = document.querySelectorAll('[data-lightbox-src]');

    function openLightbox(src, title) {
        if (!lightbox || !lightboxImg || !lightboxTitle) return;
        lightboxImg.src = src;
        lightboxImg.alt = title || 'Layihə skrinşotu';
        lightboxTitle.textContent = title || 'Layihə skrinşotu';
        lightbox.removeAttribute('hidden');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.setAttribute('hidden', '');
        if (lightboxImg) lightboxImg.src = '';
        document.body.style.overflow = '';
    }

    triggers.forEach(function (trigger) {
        trigger.addEventListener('click', function (event) {
            event.preventDefault();
            var src = trigger.getAttribute('data-lightbox-src');
            var title = trigger.getAttribute('data-lightbox-title');
            openLightbox(src, title);
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', function (event) {
            event.preventDefault();
            closeLightbox();
        });
    }

    if (lightbox) {
        lightbox.addEventListener('click', function (event) {
            if (event.target === lightbox) {
                closeLightbox();
            }
        });
    }

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            if (lightbox && !lightbox.hasAttribute('hidden')) {
                closeLightbox();
            }
            if (mobileDrawer && !mobileDrawer.hasAttribute('hidden')) {
                mobileDrawer.setAttribute('hidden', '');
                mobileDrawer.classList.remove('is-open');
                if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
            }
        }
    });

    // Active navigation state on scroll
    var navLinks = document.querySelectorAll('.nav-links .nav-link');
    var sections = Array.prototype.slice.call(navLinks).map(function (link) {
        var id = link.getAttribute('href');
        return id ? document.querySelector(id) : null;
    });

    function updateActiveNav() {
        var scrollPos = window.scrollY + 140;
        var currentIndex = -1;

        sections.forEach(function (section, index) {
            if (section && section.offsetTop <= scrollPos) {
                currentIndex = index;
            }
        });

        navLinks.forEach(function (link, index) {
            if (index === currentIndex) {
                link.classList.add('is-active');
            } else {
                link.classList.remove('is-active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();
})();