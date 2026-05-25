/* ============================================
   SMASH FURY BURGERS - SCRIPT.JS
   Interatividade Premium | Fast Food Moderno
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {

    // ========== LOADING SCREEN ==========
    const loadingScreen = document.getElementById('loading-screen');

    window.addEventListener('load', function() {
        setTimeout(function() {
            loadingScreen.classList.add('hidden');
        }, 1500);
    });

    // ========== HEADER SCROLL EFFECT ==========
    const header = document.getElementById('header');

    function updateHeader() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', updateHeader);
    updateHeader();

    // ========== MENU HAMBURGUER MOBILE ==========
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Fechar menu ao clicar em um link
    mobileNavLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // ========== BOTÃO VOLTAR AO TOPO ==========
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ========== NAVEGAÇÃO ATIVA ==========
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        let current = '';

        sections.forEach(function(section) {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.offsetHeight;

            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);

    // ========== CONTADOR REGRESSIVO FAKE ==========
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    let hours = 4;
    let minutes = 32;
    let seconds = 15;

    function updateCounter() {
        seconds--;

        if (seconds < 0) {
            seconds = 59;
            minutes--;
        }

        if (minutes < 0) {
            minutes = 59;
            hours--;
        }

        if (hours < 0) {
            hours = 4;
            minutes = 32;
            seconds = 15;
        }

        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    setInterval(updateCounter, 1000);

    // ========== ANIMAÇÃO DE SCROLL (REVEAL) ==========
    const revealElements = document.querySelectorAll(
        '.section-header, .produto-card, .depoimento-card, .feature-item, ' +
        '.delivery-app, .info-item, .contato-item, .sobre-image-wrapper, .sobre-content'
    );

    revealElements.forEach(function(el) {
        el.classList.add('reveal');
    });

    function revealOnScroll() {
        revealElements.forEach(function(el) {
            const elementTop = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            const revealPoint = 100;

            if (elementTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // ========== EFEITO PARALLAX NO HERO ==========
    const heroBg = document.querySelector('.hero-bg');
    const heroImg = document.querySelector('.hero-img');

    window.addEventListener('scroll', function() {
        const scrolled = window.scrollY;

        if (heroBg && scrolled < window.innerHeight) {
            heroBg.style.transform = 'translateY(' + (scrolled * 0.3) + 'px)';
        }

        if (heroImg && scrolled < window.innerHeight) {
            heroImg.style.transform = 'translateY(' + (scrolled * 0.1) + 'px) rotate(' + (scrolled * 0.02) + 'deg)';
        }
    });

    // ========== FORMULÁRIO DE CONTATO ==========
    const contactForm = document.getElementById('contato-form');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const mensagem = document.getElementById('mensagem').value;

        // Simulação de envio
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;

        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
        btn.disabled = true;

        setTimeout(function() {
            btn.innerHTML = '<i class="fas fa-check"></i> Enviado!';
            btn.style.background = '#06C167';

            setTimeout(function() {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.disabled = false;
                contactForm.reset();

                // Alerta estilizado
                showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            }, 2000);
        }, 1500);
    });

    // ========== NOTIFICAÇÃO CUSTOMIZADA ==========
    function showNotification(message) {
        // Remove notificação anterior se existir
        const existingNotification = document.querySelector('.custom-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = 'custom-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-check-circle"></i>
                <span>${message}</span>
            </div>
        `;

        // Estilos inline para a notificação
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: #06C167;
            color: white;
            padding: 16px 24px;
            border-radius: 16px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
            z-index: 10000;
            font-family: 'Poppins', sans-serif;
            font-weight: 500;
            animation: slideInRight 0.4s ease;
            max-width: 350px;
        `;

        document.body.appendChild(notification);

        setTimeout(function() {
            notification.style.animation = 'slideOutRight 0.4s ease forwards';
            setTimeout(function() {
                notification.remove();
            }, 400);
        }, 4000);
    }

    // Adicionar keyframes para notificação
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(styleSheet);

    // ========== BOTÕES "ADICIONAR" DO CARDÁPIO ==========
    const addButtons = document.querySelectorAll('.btn-card');

    addButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const card = btn.closest('.produto-card');
            const productName = card.querySelector('.produto-nome').textContent;

            // Animação do botão
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i> Adicionado';
            btn.style.background = '#06C167';

            // Animação do card
            card.style.transform = 'scale(1.05)';
            card.style.boxShadow = '0 20px 60px rgba(6, 193, 103, 0.3)';

            setTimeout(function() {
                btn.innerHTML = originalText;
                btn.style.background = '';
                card.style.transform = '';
                card.style.boxShadow = '';
            }, 1500);

            showNotification(productName + ' adicionado ao carrinho!');
        });
    });

    // ========== SMOOTH SCROLL PARA LINKS INTERNOS ==========
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== EFEITO DE DIGITAÇÃO NO HERO (opcional) ==========
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        // Efeito de brilho sutil no título
        setInterval(function() {
            heroTitle.style.textShadow = '0 0 30px rgba(193, 18, 31, 0.2)';
            setTimeout(function() {
                heroTitle.style.textShadow = 'none';
            }, 500);
        }, 5000);
    }

    // ========== CONTADOR DE ESTATÍSTICAS ANIMADO ==========
    function animateCounter(element, target, suffix) {
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(function() {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current) + suffix;
        }, 30);
    }

    // Animar estatísticas quando visíveis
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    function checkStatsVisibility() {
        if (statsAnimated) return;

        const heroSection = document.querySelector('.hero');
        if (heroSection.getBoundingClientRect().top < window.innerHeight) {
            statsAnimated = true;

            statNumbers.forEach(function(stat) {
                const text = stat.textContent;
                if (text.includes('K')) {
                    animateCounter(stat, 15, 'K+');
                } else if (text.includes('.')) {
                    animateCounter(stat, 4.9, '');
                } else if (text.includes('min')) {
                    stat.textContent = '25min';
                }
            });
        }
    }

    window.addEventListener('scroll', checkStatsVisibility);
    checkStatsVisibility();

    // ========== PREVENIR COMPORTAMENTO PADRÃO DE LINKS VAZIOS ==========
    document.querySelectorAll('a[href="#"]').forEach(function(link) {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
            }
        });
    });

    // ========== FECHAR MENU MOBILE AO CLICAR FORA ==========
    document.addEventListener('click', function(e) {
        if (mobileMenu.classList.contains('active')) {
            if (!mobileMenu.contains(e.target) && !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });

    console.log('🍔 Smash Fury Burgers - Site carregado com sucesso!');
    console.log('💻 Desenvolvido com HTML5, CSS3 e JavaScript puro');
});