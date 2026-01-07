/* ═══════════════════════════════════════════════════
   DR. ADAM PORTFOLIO - INTERACTIVE SCRIPTS
   ═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ─────────────────────────────────────────────────
    // CURSOR GLOW EFFECT
    // ─────────────────────────────────────────────────
    const cursorGlow = document.querySelector('.cursor-glow');
    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Smooth cursor follow with lerp
    function animateCursor() {
        glowX += (mouseX - glowX) * 0.1;
        glowY += (mouseY - glowY) * 0.1;

        cursorGlow.style.left = glowX + 'px';
        cursorGlow.style.top = glowY + 'px';

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // ─────────────────────────────────────────────────
    // TYPEWRITER EFFECT
    // ─────────────────────────────────────────────────
    const typingElement = document.getElementById('typing-text');
    const phrases = [
        "Writer. Satirist. Reluctant optimist.",
        "Builder of mazes. Finder of exits.",
        "Professional observer of absurdity.",
        "Author of uncomfortable truths.",
        "Puzzle maker. Chaos documentarian.",
        "Born 1969. Still asking questions."
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isPaused = false;

    function typeWriter() {
        const currentPhrase = phrases[phraseIndex];

        if (isPaused) {
            setTimeout(typeWriter, 100);
            return;
        }

        if (!isDeleting) {
            // Typing
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentPhrase.length) {
                isPaused = true;
                setTimeout(() => {
                    isPaused = false;
                    isDeleting = true;
                }, 3000); // Pause at end
            }
        } else {
            // Deleting
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
            }
        }

        const speed = isDeleting ? 30 : 60;
        setTimeout(typeWriter, speed + Math.random() * 40); // Slight randomness for human feel
    }

    // Start typing after initial delay
    setTimeout(typeWriter, 1500);

    // ─────────────────────────────────────────────────
    // SCROLL REVEAL ANIMATIONS
    // ─────────────────────────────────────────────────
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger the reveal for multiple elements
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ─────────────────────────────────────────────────
    // MOBILE NAVIGATION
    // ─────────────────────────────────────────────────
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });
    }

    // ─────────────────────────────────────────────────
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ─────────────────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = document.querySelector('nav').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ─────────────────────────────────────────────────
    // PARALLAX SUBTLE EFFECT ON HERO
    // ─────────────────────────────────────────────────
    const hero = document.querySelector('#hero');
    const heroContent = document.querySelector('.hero-content');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        const heroHeight = hero.offsetHeight;

        if (scrollY < heroHeight) {
            const opacity = 1 - (scrollY / heroHeight) * 0.7;
            const translateY = scrollY * 0.3;

            heroContent.style.opacity = opacity;
            heroContent.style.transform = `translateY(${translateY}px)`;
        }
    });

    // ─────────────────────────────────────────────────
    // SARCASTIC NAV HOVER (Random Chance)
    // ─────────────────────────────────────────────────
    const navAnchors = document.querySelectorAll('.nav-links a');
    const sarcasticReplies = [
        "Why?",
        "Really?",
        "Are you sure?",
        "If you insist...",
        "Bold choice.",
        "Interesting.",
        "Proceed."
    ];

    navAnchors.forEach(anchor => {
        let originalText = anchor.textContent;
        let isAnimating = false;

        anchor.addEventListener('mouseenter', () => {
            // 20% chance of sarcastic response
            if (Math.random() > 0.8 && !isAnimating) {
                isAnimating = true;
                const sarcasm = sarcasticReplies[Math.floor(Math.random() * sarcasticReplies.length)];
                anchor.textContent = sarcasm;
                anchor.style.color = '#8b0000';

                setTimeout(() => {
                    anchor.textContent = originalText;
                    anchor.style.color = '';
                    isAnimating = false;
                }, 600);
            }
        });
    });

    // ─────────────────────────────────────────────────
    // FRAGMENT HOVER EFFECT
    // ─────────────────────────────────────────────────
    const fragments = document.querySelectorAll('.fragment');

    fragments.forEach(fragment => {
        fragment.addEventListener('mouseenter', () => {
            fragment.style.borderLeft = '3px solid #8b0000';
            fragment.style.transition = 'border-left 0.3s ease';
        });

        fragment.addEventListener('mouseleave', () => {
            fragment.style.borderLeft = '3px solid transparent';
        });
    });

    // ─────────────────────────────────────────────────
    // EASTER EGG: Console Message
    // ─────────────────────────────────────────────────
    console.log('%c⌘ Dr. Adam', 'font-size: 24px; font-weight: bold; color: #8b0000;');
    console.log('%cYou found the console. Congratulations.', 'color: #666; font-style: italic;');
    console.log('%cNow stop snooping and go read something.', 'color: #999;');

    // ─────────────────────────────────────────────────
    // PAGE VISIBILITY - Reset animations when tab becomes visible
    // ─────────────────────────────────────────────────
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
            // Page became visible again
            charIndex = 0;
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
        }
    });

    // ─────────────────────────────────────────────────
    // PREVENT SCROLL HINT AFTER SCROLLING
    // ─────────────────────────────────────────────────
    const scrollHint = document.querySelector('.scroll-hint');
    let hasScrolled = false;

    window.addEventListener('scroll', () => {
        if (!hasScrolled && window.pageYOffset > 100) {
            hasScrolled = true;
            if (scrollHint) {
                scrollHint.style.opacity = '0';
                scrollHint.style.pointerEvents = 'none';
            }
        }
    });

});
