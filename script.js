const typingTexts = [
    'Estudante de Ciência da Computação',
    'Explorando Data Science',
    'Python • SQL • Power BI',
    'Construindo soluções orientadas por dados'
];

const typingElement = document.getElementById('typingText');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (typingElement) {
    if (prefersReducedMotion) {
        typingElement.textContent = typingTexts[0];
    } else {
        let textIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeText() {
            const currentText = typingTexts[textIndex];

            if (!deleting) {
                charIndex += 1;
                typingElement.textContent = currentText.substring(0, charIndex);

                if (charIndex >= currentText.length) {
                    deleting = true;
                    window.setTimeout(typeText, 1900);
                    return;
                }
            } else {
                charIndex -= 1;
                typingElement.textContent = currentText.substring(0, charIndex);

                if (charIndex <= 0) {
                    deleting = false;
                    textIndex = (textIndex + 1) % typingTexts.length;
                }
            }

            window.setTimeout(typeText, deleting ? 38 : 75);
        }

        typeText();
    }
}

// Menu responsivo
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
        const isOpen = navLinks.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');

        const bars = menuToggle.querySelectorAll('span');
        bars[0].style.transform = isOpen ? 'translateY(7px) rotate(45deg)' : '';
        bars[1].style.opacity = isOpen ? '0' : '1';
        bars[2].style.transform = isOpen ? 'translateY(-7px) rotate(-45deg)' : '';
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            navLinks.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Abrir menu');
            menuToggle.querySelectorAll('span').forEach(function (bar) {
                bar.style.transform = '';
                bar.style.opacity = '1';
            });
        });
    });
}

// Efeito da navegação ao rolar
const navbar = document.getElementById('navbar');

function updateNavbar() {
    if (navbar) {
        navbar.classList.toggle('scrolled', window.scrollY > 35);
    }
}

window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

// Revelar elementos conforme entram na tela
const revealElements = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(function (element) {
        element.classList.add('visible');
    });
}

// Animar indicadores de familiaridade das tecnologias
const skillsSection = document.querySelector('.skills');

if (skillsSection && 'IntersectionObserver' in window) {
    const skillsObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.skill-progress').forEach(function (bar) {
                    const progress = Number(bar.getAttribute('data-progress')) || 0;
                    bar.style.width = Math.max(0, Math.min(progress, 100)) + '%';
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    skillsObserver.observe(skillsSection);
} else {
    document.querySelectorAll('.skill-progress').forEach(function (bar) {
        bar.style.width = (bar.getAttribute('data-progress') || '0') + '%';
    });
}

// Rolagem suave para âncoras internas
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (event) {
        const selector = anchor.getAttribute('href');
        const target = selector ? document.querySelector(selector) : null;

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                block: 'start'
            });
        }
    });
});

// Formulário estático: prepara um e-mail no aplicativo padrão do visitante.
// Não exibe uma confirmação falsa de envio pelo site.
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        const formData = new FormData(contactForm);
        const name = String(formData.get('name') || '').trim();
        const email = String(formData.get('email') || '').trim();
        const subject = String(formData.get('subject') || '').trim();
        const message = String(formData.get('message') || '').trim();

        const body = [
            'Olá, Victor!',
            '',
            message,
            '',
            '---',
            'Nome: ' + name,
            'E-mail para resposta: ' + email
        ].join('\n');

        const mailto = 'mailto:victorrbarbarescoctt@gmail.com'
            + '?subject=' + encodeURIComponent(subject || 'Contato pelo portfólio')
            + '&body=' + encodeURIComponent(body);

        window.location.href = mailto;
    });
}

// Atualizar automaticamente o ano do rodapé
const currentYear = document.getElementById('currentYear');

if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
}

// Easter egg: sequência Konami para ativar o modo operador
const konamiPattern = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a'
];

let konamiInput = [];
let toastTimeout;

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && navLinks && menuToggle) {
        navLinks.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menu');
    }

    konamiInput.push(event.key);
    konamiInput = konamiInput.slice(-konamiPattern.length);

    if (konamiInput.join('|').toLowerCase() === konamiPattern.join('|').toLowerCase()) {
        document.body.classList.remove('glitch-mode');
        void document.body.offsetWidth;
        document.body.classList.add('glitch-mode');

        const toast = document.getElementById('accessToast');
        if (toast) {
            toast.classList.add('show');
            window.clearTimeout(toastTimeout);
            toastTimeout = window.setTimeout(function () {
                toast.classList.remove('show');
            }, 3200);
        }

        window.setTimeout(function () {
            document.body.classList.remove('glitch-mode');
        }, 1300);

        konamiInput = [];
    }
});

console.log('%cACCESS GRANTED // VICTOR_RIGONATI', 'color: #00ff9d; font-family: monospace; font-size: 16px; font-weight: bold;');
console.log('%cSYSTEM ONLINE // DIGITAL PORTFOLIO', 'color: #8cffc7; font-family: monospace;');