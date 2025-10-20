// Menu Mobile
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const navMenu = document.querySelector('nav ul');
    
    // Abrir/fechar menu mobile
    mobileMenu.addEventListener('click', function() {
        navMenu.classList.toggle('show');
    });
    
    // Fechar menu ao clicar em um link
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('show');
        });
    });
    
    // Animação de scroll para elementos fade-in
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const fadeInOnScroll = function() {
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('visible');
            }
        });
    };
    
    // Verificar elementos visíveis no carregamento
    fadeInOnScroll();
    
    // Verificar elementos visíveis no scroll
    window.addEventListener('scroll', fadeInOnScroll);
    
    // Smooth scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Fechar menu mobile após clique
                navMenu.classList.remove('show');
            }
        });
    });
    
    // Adicionar classe ativa ao link de navegação atual
    function setActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('nav ul li a');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const headerHeight = document.querySelector('header').offsetHeight;
            
            if (window.scrollY >= (sectionTop - headerHeight - 50)) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Ativar navegação no scroll
    window.addEventListener('scroll', setActiveNavLink);
    
    // DARK MODE FUNCTIONALITY
    const themeToggle = document.getElementById('themeToggle');
    
    // Verificar tema salvo ou preferência do sistema
    function getPreferredTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            return savedTheme;
        }
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    // Aplicar tema
    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        // Atualizar ícones do botão
        const moonIcon = themeToggle.querySelector('.fa-moon');
        const sunIcon = themeToggle.querySelector('.fa-sun');
        
        if (theme === 'dark') {
            moonIcon.style.opacity = '0';
            sunIcon.style.opacity = '1';
        } else {
            moonIcon.style.opacity = '1';
            sunIcon.style.opacity = '0';
        }
    }

    // Inicializar tema
    const currentTheme = getPreferredTheme();
    applyTheme(currentTheme);

    // Alternar tema
    themeToggle.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    });

    // Efeito de digitação no hero
    const heroTitle = document.querySelector('.hero h1');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typeWriter = function() {
            if (i < originalText.length) {
                heroTitle.textContent += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };
        
        // Iniciar efeito de digitação após 1 segundo
        setTimeout(typeWriter, 1000);
    }

    // Adicionar hover effects para cards de serviço
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Animar números de experiência (opcional - pode ser adicionado depois)
    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value + '+';
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    // Observador de interseção para animações
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observar elementos para animação
    const animateElements = document.querySelectorAll('.service-card, .about-img, .therapist-img');
    animateElements.forEach(el => {
        observer.observe(el);
    });
});

// Fechar menu ao clicar fora (para mobile)
document.addEventListener('click', function(e) {
    const navMenu = document.querySelector('nav ul');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (navMenu.classList.contains('show') && 
        !e.target.closest('nav') && 
        !e.target.closest('.mobile-menu')) {
        navMenu.classList.remove('show');
    }
});

// Adicionar loading state para botões (opcional)
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        // Adicionar efeito de loading se necessário
        if (this.classList.contains('btn-loading')) {
            e.preventDefault();
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Carregando...';
            this.disabled = true;
            
            // Restaurar após 2 segundos (simulação)
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
            }, 2000);
        }
    });
});

// Melhorar acessibilidade do menu mobile
document.querySelector('.mobile-menu').addEventListener('keypress', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
    }
});

// Adicionar feedback tátil para botões
document.querySelectorAll('.btn, .theme-btn, .mobile-menu').forEach(button => {
    button.addEventListener('touchstart', function() {
        this.style.transform = 'scale(0.95)';
    });
    
    button.addEventListener('touchend', function() {
        this.style.transform = 'scale(1)';
    });
});

// Prevenir zoom em inputs no iOS
document.addEventListener('touchstart', function(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
        document.body.style.zoom = "0.99";
        setTimeout(function() {
            document.body.style.zoom = "";
        }, 100);
    }
});

// Detectar preferência do sistema para dark mode
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem('theme')) {
        const newTheme = e.matches ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
    }
});

// Adicionar smooth scrolling para todos os links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const targetElement = document.querySelector(href);
            if (targetElement) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Adicionar classe para quando a página está carregada
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Preloader simples (opcional)
window.addEventListener('DOMContentLoaded', function() {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        setTimeout(function() {
            preloader.style.opacity = '0';
            setTimeout(function() {
                preloader.style.display = 'none';
            }, 500);
        }, 1000);
    }
});

// Função para verificar se elemento está na viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Adicionar animação de contador para estatísticas (se houver)
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 2000; // 2 segundos
        animateValue(counter, 0, target, duration);
    });
}

// Iniciar contadores quando entrarem na viewport
const counterObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            initCounters();
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Observar seção de estatísticas se existir
const statsSection = document.querySelector('.stats');
if (statsSection) {
    counterObserver.observe(statsSection);
}

// Adicionar tratamento de erro para imagens
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5OTkiIGR5PSIuM2VtIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5JbWFnZSBub3QgZm91bmQ8L3RleHQ+PC9zdmc+';
        this.alt = 'Imagem não disponível';
    });
});

// Adicionar feedback visual para links sociais
document.querySelectorAll('.social-links a').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Função para animar valores numéricos
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}
// Otimizações específicas para mobile
function optimizeForMobile() {
    // Reduzir animações em dispositivos com pouca energia
    if (navigator.connection && navigator.connection.saveData) {
        document.body.classList.add('save-data');
    }
    
    // Detectar touch screen
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    } else {
        document.body.classList.add('no-touch-device');
    }
}

// Inicializar otimizações mobile
optimizeForMobile();

// Prevenir comportamento padrão de zoom duplo
let lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Melhorar performance do scroll no mobile
let ticking = false;
function updateOnScroll() {
    // Código que precisa rodar no scroll
    ticking = false;
}

function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateOnScroll);
        ticking = true;
    }
}

window.addEventListener('scroll', requestTick, { passive: true });
// ===== MELHORIAS PARA O BOTÃO DARK/LIGHT MODE =====

// Adicionar efeito de clique
function enhanceThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    
    if (themeToggle) {
        // Efeito de clique
        themeToggle.addEventListener('click', function() {
            // Adicionar classe de animação
            this.classList.add('clicked');
            
            // Remover classe após animação
            setTimeout(() => {
                this.classList.remove('clicked');
            }, 400);
        });
        
        // Adicionar tooltip dinâmico
        themeToggle.setAttribute('aria-label', 'Alternar tema');
        
        // Feedback tátil melhorado
        themeToggle.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        themeToggle.addEventListener('touchend', function() {
            this.style.transform = '';
        });
        
        // Animações de entrada
        setTimeout(() => {
            themeToggle.style.opacity = '1';
            themeToggle.style.transform = 'translateY(0)';
        }, 500);
    }
}

// Inicializar melhorias do theme toggle
enhanceThemeToggle();

// Adicionar loading state durante a transição
function addThemeTransitionEffects() {
    const themeToggle = document.getElementById('themeToggle');
    const root = document.documentElement;
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            // Adicionar loading state
            this.classList.add('loading');
            
            // Remover loading state após transição
            setTimeout(() => {
                this.classList.remove('loading');
            }, 600);
        });
    }
    
    // Adicionar transição suave para todo o documento
    root.style.transition = 'background-color 0.4s ease, color 0.4s ease';
}

// Inicializar efeitos de transição
addThemeTransitionEffects();

// Detectar preferência do sistema com mais precisão
function detectSystemPreference() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    const themeToggle = document.getElementById('themeToggle');
    
    // Atualizar tooltip baseado na preferência
    if (prefersDark.matches) {
        themeToggle?.setAttribute('aria-label', 'Mudar para modo claro');
    } else {
        themeToggle?.setAttribute('aria-label', 'Mudar para modo escuro');
    }
    
    // Ouvir mudanças na preferência do sistema
    prefersDark.addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) {
            const newTheme = e.matches ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
            
            // Atualizar tooltip
            if (themeToggle) {
                themeToggle.setAttribute('aria-label', 
                    e.matches ? 'Mudar para modo claro' : 'Mudar para modo escuro');
            }
        }
    });
}

// Inicializar detecção de preferência
detectSystemPreference();