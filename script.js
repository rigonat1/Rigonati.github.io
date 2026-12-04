const typingTexts = [
    'Ciência da Computação',
    'Data Science & Analytics',
    'Python • SQL • Power BI',
    'Tecnologia e automação'
];

const typingElement = document.getElementById('typingText');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (typingElement) {
    if (reduceMotion) {
        typingElement.textContent = typingTexts[0];
    } else {
        let wordIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeLoop() {
            const current = typingTexts[wordIndex];

            if (!deleting) {
                charIndex++;
                typingElement.textContent = current.slice(0, charIndex);

                if (charIndex === current.length) {
                    deleting = true;
                    window.setTimeout(typeLoop, 1750);
                    return;
                }
            } else {
                charIndex--;
                typingElement.textContent = current.slice(0, charIndex);

                if (charIndex === 0) {
                    deleting = false;
                    wordIndex = (wordIndex + 1) % typingTexts.length;
                }
            }

            window.setTimeout(typeLoop, deleting ? 35 : 72);
        }

        typeLoop();
    }
}

// Mobile navigation
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

function closeMenu() {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
    menuToggle.querySelectorAll('span').forEach(function (bar) {
        bar.style.transform = '';
        bar.style.opacity = '1';
    });
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
        const opened = navLinks.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', String(opened));
        menuToggle.setAttribute('aria-label', opened ? 'Fechar menu' : 'Abrir menu');

        const bars = menuToggle.querySelectorAll('span');
        bars[0].style.transform = opened ? 'translateY(7px) rotate(45deg)' : '';
        bars[1].style.opacity = opened ? '0' : '1';
        bars[2].style.transform = opened ? 'translateY(-7px) rotate(-45deg)' : '';
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') closeMenu();
    });
}

// Header state and active section
const navbar = document.getElementById('navbar');
const sections = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

function updateScrollState() {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 24);

    let current = 'home';
    sections.forEach(function (section) {
        if (window.scrollY >= section.offsetTop - 180) current = section.id;
    });

    navAnchors.forEach(function (anchor) {
        const active = anchor.getAttribute('href') === '#' + current;
        anchor.classList.toggle('active', active);
    });
}

window.addEventListener('scroll', updateScrollState, { passive: true });
updateScrollState();

// Prepare a real email draft instead of showing a fake sent confirmation.
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();
        if (!contactForm.reportValidity()) return;

        const data = new FormData(contactForm);
        const name = String(data.get('name') || '').trim();
        const email = String(data.get('email') || '').trim();
        const subject = String(data.get('subject') || '').trim();
        const message = String(data.get('message') || '').trim();

        const body = [
            'Olá, Victor!',
            '',
            message,
            '',
            '---',
            'Nome: ' + name,
            'E-mail para resposta: ' + email
        ].join('\n');

        const gmailCompose = 'https://mail.google.com/mail/?view=cm&fs=1'
            + '&to=' + encodeURIComponent('victorrbarbarescoctt@gmail.com')
            + '&su=' + encodeURIComponent(subject || 'Contato pelo portfólio')
            + '&body=' + encodeURIComponent(body);

        // Opens Gmail directly in a new tab from the user's submit action.
        const gmailWindow = window.open(gmailCompose, '_blank');
        if (gmailWindow) {
            gmailWindow.opener = null;
        } else {
            window.location.href = gmailCompose;
        }
    });
}

// Dynamic footer year
const currentYear = document.getElementById('currentYear');
if (currentYear) currentYear.textContent = String(new Date().getFullYear());