// Casa53 Vestidos Infantis - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todas as funcionalidades
    initPortfolioFilters();
    initSmoothScrolling();
    initFormHandling();
    initMobileMenu();
    initScrollAnimations();
    initActiveNavigation();
});

// Filtros do Portfólio
function initPortfolioFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Remover classe active de todos os botões
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Adicionar classe active ao botão clicado
            this.classList.add('active');
            
            // Filtrar itens do portfólio
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'todos' || category === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.6s ease-out';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Navegação suave
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav a, .footer-section a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Verificar se é um link interno (começa com #)
            if (href && href.startsWith('#')) {
                e.preventDefault();
                
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// Manipulação do formulário (agora usado apenas para outros formulários, não o de contato)
function initFormHandling() {
    const forms = document.querySelectorAll('form:not(#form-whats)');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Coletar dados do formulário
            const formData = new FormData(this);
            const data = {};
            
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }
            
            // Validar campos obrigatórios
            if (validateForm(data)) {
                // Simular envio do formulário
                handleFormSubmission(data);
            }
        });
    });
}

// Validação do formulário
function validateForm(data) {
    const requiredFields = ['nome', 'email', 'telefone', 'tipo'];
    let isValid = true;
    
    // Remover mensagens de erro anteriores
    document.querySelectorAll('.error-message').forEach(msg => msg.remove());
    
    requiredFields.forEach(field => {
        const input = document.querySelector(`[name="${field}"]`);
        
        if (!data[field] || data[field].trim() === '') {
            showFieldError(input, 'Este campo é obrigatório');
            isValid = false;
        }
    });
    
    // Validar email
    if (data.email && !isValidEmail(data.email)) {
        const emailInput = document.querySelector('[name="email"]');
        showFieldError(emailInput, 'Por favor, insira um email válido');
        isValid = false;
    }
    
    return isValid;
}

// Mostrar erro no campo
function showFieldError(input, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#dc2626';
    errorDiv.style.fontSize = '0.875rem';
    errorDiv.style.marginTop = '0.25rem';
    errorDiv.textContent = message;
    
    input.parentNode.appendChild(errorDiv);
    input.style.borderColor = '#dc2626';
}

// Validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Simular envio do formulário
function handleFormSubmission(data) {
    const submitButton = document.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    // Mostrar estado de carregamento
    submitButton.textContent = 'Enviando...';
    submitButton.disabled = true;
    
    // Simular delay de envio
    setTimeout(() => {
        // Mostrar mensagem de sucesso
        showSuccessMessage();
        
        // Resetar formulário
        document.querySelector('form').reset();
        
        // Restaurar botão
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Remover bordas de erro
        document.querySelectorAll('input, select, textarea').forEach(field => {
            field.style.borderColor = '#e5e7eb';
        });
        
    }, 2000);
}

// Mostrar mensagem de sucesso
function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.style.cssText = `
        background: #10b981;
        color: white;
        padding: 1rem;
        border-radius: 0.5rem;
        margin-bottom: 1rem;
        text-align: center;
        animation: fadeInUp 0.6s ease-out;
    `;
    successDiv.textContent = 'Mensagem enviada com sucesso! Entraremos em contato em breve.';
    
    const form = document.querySelector('form');
    form.parentNode.insertBefore(successDiv, form);
    
    // Remover mensagem após 5 segundos
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Menu mobile hambúrguer
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const header = document.querySelector('.header');
    const nav = document.querySelector('.nav');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            header.classList.toggle('menu-open');
            
            // Alterar ícone do menu
            const icon = menuToggle.querySelector('i');
            if (header.classList.contains('menu-open')) {
                icon.className = 'fas fa-times';
                menuToggle.setAttribute('aria-label', 'Fechar menu');
            } else {
                icon.className = 'fas fa-bars';
                menuToggle.setAttribute('aria-label', 'Abrir menu');
            }
        });
        
        // Fechar menu ao clicar em um link
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                header.classList.remove('menu-open');
                const icon = menuToggle.querySelector('i');
                icon.className = 'fas fa-bars';
                menuToggle.setAttribute('aria-label', 'Abrir menu');
            });
        });
        
        // Fechar menu ao redimensionar para desktop
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                header.classList.remove('menu-open');
                const icon = menuToggle.querySelector('i');
                icon.className = 'fas fa-bars';
                menuToggle.setAttribute('aria-label', 'Abrir menu');
            }
        });
    }
}

// Animações no scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observar elementos que devem animar
    const animatedElements = document.querySelectorAll(
        '.diferencial, .portfolio-item, .processo-item, .depoimento, .sobre-text, .contato-info'
    );
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Navegação ativa
function initActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav a');
    
    function updateActiveNav() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Executar uma vez no carregamento
}

// Funcionalidades adicionais

// Configurar href do botão WhatsApp para permitir reutilização
document.addEventListener('DOMContentLoaded', function() {
    const whatsappBtns = document.querySelectorAll('.btn-whatsapp');
    const phoneNumber = '5551998921878'; // +55 (Brasil) 51 99892-1878
    const message = 'Olá! Gostaria de saber mais sobre os vestidos infantis da Casa53.';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Define o href para permitir reutilização pelo formulário
    whatsappBtns.forEach(btn => {
        btn.setAttribute('href', whatsappUrl);
        btn.setAttribute('target', '_blank');
        btn.setAttribute('rel', 'noopener');
    });
});

// Botão WhatsApp (fallback para cliques diretos)
document.addEventListener('click', function(e) {
    if (e.target.closest('.btn-whatsapp')) {
        const btn = e.target.closest('.btn-whatsapp');
        const href = btn.getAttribute('href');
        if (href) {
            window.open(href, '_blank', 'noopener');
        }
    }
});

// Lazy loading para imagens
function initLazyLoading() {
    const images = document.querySelectorAll('img');
    
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// Inicializar lazy loading
initLazyLoading();

// Efeitos de hover para cards
document.addEventListener('mouseover', function(e) {
    const card = e.target.closest('.portfolio-item, .depoimento, .diferencial');
    if (card) {
        card.style.transform = 'translateY(-5px)';
    }
});

document.addEventListener('mouseout', function(e) {
    const card = e.target.closest('.portfolio-item, .depoimento, .diferencial');
    if (card) {
        card.style.transform = 'translateY(0)';
    }
});

// Scroll to top (se necessário)
function addScrollToTop() {
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollButton.className = 'scroll-to-top';
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: #ec4899;
        color: white;
        border: none;
        width: 3rem;
        height: 3rem;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        z-index: 1000;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(scrollButton);
    
    scrollButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollButton.style.display = 'block';
        } else {
            scrollButton.style.display = 'none';
        }
    });
}

// Adicionar botão de scroll to top
addScrollToTop();

// Prevenção de spam no formulário
let formSubmissionCount = 0;
const maxSubmissions = 3;
const submissionWindow = 60000; // 1 minuto

function checkSubmissionLimit() {
    const now = Date.now();
    const submissions = JSON.parse(localStorage.getItem('formSubmissions') || '[]');
    
    // Filtrar submissões da última hora
    const recentSubmissions = submissions.filter(time => now - time < submissionWindow);
    
    if (recentSubmissions.length >= maxSubmissions) {
        return false;
    }
    
    // Adicionar nova submissão
    recentSubmissions.push(now);
    localStorage.setItem('formSubmissions', JSON.stringify(recentSubmissions));
    
    return true;
}

// Adicionar verificação ao envio do formulário
const originalHandleFormSubmission = handleFormSubmission;
handleFormSubmission = function(data) {
    if (!checkSubmissionLimit()) {
        alert('Muitas tentativas de envio. Tente novamente em alguns minutos.');
        return;
    }
    
    originalHandleFormSubmission(data);
};

// Melhorias de acessibilidade
document.addEventListener('keydown', function(e) {
    // Navegação por teclado
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

// Adicionar estilos para navegação por teclado
const keyboardStyles = document.createElement('style');
keyboardStyles.textContent = `
    .keyboard-navigation *:focus {
        outline: 2px solid #ec4899 !important;
        outline-offset: 2px !important;
    }
`;
document.head.appendChild(keyboardStyles);

// Performance: Debounce para eventos de scroll e resize
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Aplicar debounce aos eventos de scroll
const debouncedScrollHandler = debounce(updateActiveNav, 10);
window.removeEventListener('scroll', updateActiveNav);
window.addEventListener('scroll', debouncedScrollHandler);

// Formulário WhatsApp - Solução Simples e Direta
(function () {
    console.log('Inicializando formulário WhatsApp...');
    
    const btn = document.getElementById('btn-enviar');
    if (!btn) {
        console.error('Botão btn-enviar não encontrado!');
        return;
    }
    
    console.log('Botão encontrado:', btn);

    function enviarWhatsApp() {
        console.log('Função enviarWhatsApp executada!');
        
        const nome = document.getElementById('nome')?.value?.trim() || '';
        const mensagem = document.getElementById('mensagem')?.value?.trim() || '';
        
        console.log('Dados coletados:', { nome, mensagem });
        
        if (!nome && !mensagem) {
            alert('Por favor, preencha pelo menos o nome ou a mensagem.');
            return;
        }

        const numero = '5551998921878';
        let texto = '';
        
        if (nome && mensagem) {
            texto = `Olá! Meu nome é ${nome}.\n\nMensagem:\n${mensagem}`;
        } else if (nome) {
            texto = `Olá! Meu nome é ${nome}. Gostaria de saber mais sobre os vestidos da Casa53.`;
        } else {
            texto = mensagem;
        }

        const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
        
        console.log('Abrindo WhatsApp:', url);
        
        // Tenta abrir de várias formas para garantir compatibilidade
        try {
            window.open(url, '_blank', 'noopener,noreferrer');
        } catch (error) {
            console.error('Erro ao abrir WhatsApp:', error);
            // Fallback: tenta redirecionar diretamente
            window.location.href = url;
        }
    }

    // Remove qualquer event listener anterior
    btn.removeEventListener('click', enviarWhatsApp);
    
    // Adiciona o event listener
    btn.addEventListener('click', enviarWhatsApp);
    
    // Também adiciona onclick como fallback
    btn.onclick = enviarWhatsApp;
    
    console.log('Event listeners adicionados com sucesso!');
})();

// Garantir que o formulário funcione mesmo se carregar antes do DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM carregado, verificando formulário...');
    
    const btn = document.getElementById('btn-enviar');
    if (btn && !btn._whatsappConfigured) {
        console.log('Configurando formulário via DOMContentLoaded...');
        
        function enviarWhatsAppDOMReady() {
            const nome = document.getElementById('nome')?.value?.trim() || '';
            const mensagem = document.getElementById('mensagem')?.value?.trim() || '';
            
            if (!nome && !mensagem) {
                alert('Por favor, preencha pelo menos o nome ou a mensagem.');
                return;
            }

            const numero = '5551998921878';
            let texto = '';
            
            if (nome && mensagem) {
                texto = `Olá! Meu nome é ${nome}.\n\nMensagem:\n${mensagem}`;
            } else if (nome) {
                texto = `Olá! Meu nome é ${nome}. Gostaria de saber mais sobre os vestidos da Casa53.`;
            } else {
                texto = mensagem;
            }

            const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
            
            console.log('Abrindo WhatsApp (DOMReady):', url);
            window.open(url, '_blank', 'noopener,noreferrer');
        }
        
        btn.onclick = enviarWhatsAppDOMReady;
        btn._whatsappConfigured = true;
        console.log('Formulário configurado com sucesso via DOMContentLoaded!');
    }
});

// Console log para debug (remover em produção)
console.log('Casa53 Vestidos Infantis - Site carregado com sucesso!');

// Verificar se todas as imagens carregaram
window.addEventListener('load', function() {
    console.log('Todas as imagens foram carregadas!');
    
    // Adicionar classe para indicar que o site está totalmente carregado
    document.body.classList.add('loaded');
});

// Tratamento de erros globais
window.addEventListener('error', function(e) {
    console.error('Erro no site:', e.error);
    // Em produção, você poderia enviar este erro para um serviço de monitoramento
});

// Adicionar meta informações para SEO (se necessário)
function addMetaTags() {
    const metaTags = [
        { name: 'description', content: 'Casa53 Vestidos Infantis - Criamos vestidos únicos e sob medida para tornar cada momento especial inesquecível.' },
        { name: 'keywords', content: 'vestidos infantis, vestidos sob medida, vestidos de festa, vestidos de batizado, ateliê infantil' },
        { name: 'author', content: 'Casa53 Vestidos Infantis' },
        { property: 'og:title', content: 'Casa53 Vestidos Infantis - Sonhos costurados com carinho' },
        { property: 'og:description', content: 'Criamos vestidos infantis únicos e sob medida para tornar cada momento especial inesquecível.' },
        { property: 'og:type', content: 'website' }
    ];
    
    metaTags.forEach(tag => {
        const meta = document.createElement('meta');
        if (tag.name) meta.name = tag.name;
        if (tag.property) meta.property = tag.property;
        meta.content = tag.content;
        document.head.appendChild(meta);
    });
}

// Adicionar meta tags
addMetaTags();

