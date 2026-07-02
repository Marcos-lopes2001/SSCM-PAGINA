/**
 * SAÚDE MAPUTO - MAIN.JS
 */

document.addEventListener('DOMContentLoaded', function() {

    // ============================================================
    // 1. CARROSSEL (Swiper)
    // ============================================================
    if (document.querySelector('.mySwiper')) {
        const swiper = new Swiper('.mySwiper', {
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            effect: 'slide',
            speed: 700,
        });
    }

    // ============================================================
    // 2. MURAL DE ATIVIDADES
    // ============================================================
    const muralContainer = document.getElementById('muralContainer');
    const btnCarregar = document.getElementById('btnCarregarMais');

    if (muralContainer) {
        const atividades = [
            {
                data: '18 Abril 2026',
                titulo: 'Entrega de Furo de Abastecimento de Água ',
                descricao: 'CENTRO DE SAÚDE 1 DE JUNHO PASSA A CONTAR COM FURO DE ÁGUA PARA REFORÇAR A PRESTAÇÃO DE CUIDADOS DE SAÚDE',
                img: 'assets/images/entrega.jpg',
                tipo: 'Visita Oficial'
            },
            {
                data: '10 Abril 2026',
                titulo: 'Controlo da TB na Cidade de Maputo',
                descricao: 'SSCM PROMOVE ENCONTRO PARA O FORTALECIMENTO DA QUALIDADE DOS SERVIÇOS DE CONTROLO DA TUBERCULOSE.',
                img: 'assets/images/tuber.jpg',
                tipo: 'Campanha'
            },
            {
                data: '2 Abril 2026',
                titulo: 'Reunião de Planificação Conjunta',
                descricao: 'SECTOR DA SAÚDE NA CIDADE DE MAPUTO REFORÇA ARTICULAÇÃO PARA INTERVENÇÕES COORDENADAS, EFICIENTES E SUSTENTÁVEIS.',
                img: 'assets/images/reu.jpg',
                tipo: 'Formação'
            },
            {
                data: '25 Março 2026',
                titulo: 'CIDADE DE MAPUTO REFORÇA COMPROMISSO COM A REDUÇÃO DA MORTALIDADE MATERNA, PERINATAL E NEONATA',
                descricao: 'O Serviço de Saúde da Cidade de Maputo realizou, no dia 26 de Junho, a Reunião Trimestral do Comité de Auditoria de Mortes Maternas, Perinatais e Neonatais (CAMMPN).',
                img: 'assets/images/sal.jpg',
                tipo: 'Investimento'
            },
            {
                data: '15 Março 2026',
                titulo: 'Dia Internacional da Função Pública',
                descricao: 'CIDADE DE MAPUTO DISTINGUE FUNCIONÁRIOS PÚBLICOS COM CERTIFICADOS DE MÉRITO.',
                img: 'assets/images/aca.jpg',
                tipo: 'Ação Social'
            },
            {
                data: '5 Março 2026',
                titulo: 'DIA MENSAL DE SAÚDE',
                descricao: 'Ussene Isse realiza Dia Mensal de Saúde na Inhaca e reforça a resposta aos principais problemas de saúde que afectam a população daquele distrito insular.',
                img: 'assets/images/real.jpg',
                tipo: 'Visita Técnica'
            }
        ];

        let exibidas = 3;
        const total = atividades.length;

        function renderMural(quantidade) {
            const items = atividades.slice(0, quantidade);
            muralContainer.innerHTML = '';
            items.forEach(item => {
                const card = document.createElement('div');
                card.className = 'mural-card';
                card.innerHTML = `
                    <img class="mural-img" src="${item.img}" alt="${item.titulo}" loading="lazy" 
                         onerror="this.src='https://placehold.co/700x450/bbdef5/118ab2?text=Saúde+Maputo'">
                    <div class="mural-content">
                        <div class="mural-meta">
                            <i class="far fa-calendar-alt"></i> ${item.data}
                            <span class="badge">${item.tipo}</span>
                        </div>
                        <h3>${item.titulo}</h3>
                        <p>${item.descricao}</p>
                    </div>
                `;
                muralContainer.appendChild(card);
            });
        }

        renderMural(exibidas);

        if (btnCarregar) {
            btnCarregar.addEventListener('click', function() {
                if (exibidas >= total) {
                    this.disabled = true;
                    this.textContent = '✓ Todas as atividades carregadas';
                    this.style.opacity = '0.6';
                    return;
                }
                exibidas = Math.min(exibidas + 3, total);
                renderMural(exibidas);
                if (exibidas === total) {
                    this.textContent = '✓ Todas as atividades carregadas';
                    this.disabled = true;
                }
            });
        }
    }

    // ============================================================
    // 3. FORMULÁRIO DE AGENDAMENTO
    // ============================================================
    const form = document.getElementById('agendamentoForm');
    const feedback = document.getElementById('formFeedback');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const nome = document.getElementById('nome').value.trim();
            const telefone = document.getElementById('telefone').value.trim();

            if (!nome || !telefone) {
                feedback.className = 'feedback error';
                feedback.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Por favor, preencha nome e telefone.';
                return;
            }

            feedback.className = 'feedback success';
            feedback.innerHTML = '<i class="fas fa-check-circle"></i> Pedido enviado com sucesso! Entraremos em contacto em até 24h úteis.';

            form.reset();

            setTimeout(() => {
                feedback.className = 'feedback';
                feedback.innerHTML = '';
            }, 6000);
        });
    }

    // ============================================================
    // 4. MENU MOBILE - com suporte para dropdown
    // ============================================================
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('show');
            // Fechar dropdowns mobile ao fechar menu
            if (!navLinks.classList.contains('show')) {
                document.querySelectorAll('.dropdown-menu.show-mobile').forEach(el => {
                    el.classList.remove('show-mobile');
                });
                document.querySelectorAll('.has-dropdown.open').forEach(el => {
                    el.classList.remove('open');
                });
            }
        });
    }

    // Dropdown mobile: clique para abrir/fechar
    document.querySelectorAll('.has-dropdown > a').forEach(link => {
        link.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const parent = this.parentElement;
                const dropdown = parent.querySelector('.dropdown-menu');
                const isOpen = parent.classList.contains('open');

                // Fecha todos os outros dropdowns
                document.querySelectorAll('.has-dropdown.open').forEach(el => {
                    if (el !== parent) {
                        el.classList.remove('open');
                        el.querySelector('.dropdown-menu')?.classList.remove('show-mobile');
                    }
                });

                if (isOpen) {
                    parent.classList.remove('open');
                    dropdown.classList.remove('show-mobile');
                } else {
                    parent.classList.add('open');
                    dropdown.classList.add('show-mobile');
                }
            }
        });
    });

    // Fechar menu mobile ao clicar em um link (exceto dropdown)
    document.querySelectorAll('.nav-links > li:not(.has-dropdown) a').forEach(link => {
        link.addEventListener('click', function() {
            if (navLinks.classList.contains('show')) {
                navLinks.classList.remove('show');
            }
        });
    });

    // ============================================================
    // 5. DESTAQUE DO LINK ATIVO
    // ============================================================
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links a:not(.dropdown-menu a)');

    if (sections.length > 0) {
        window.addEventListener('scroll', function() {
            let current = '';
            const scrollPos = window.scrollY + 180;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navItems.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                if (href && href.includes(current)) {
                    link.classList.add('active');
                }
            });
        });

        window.dispatchEvent(new Event('scroll'));
    }

    // ============================================================
    // 6. ANIMAÇÃO DE ENTRADA
    // ============================================================
    const observerCards = document.querySelectorAll('.service-card, .district-card, .mural-card, .contact-card');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        observerCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(card);
        });
    }

    console.log(' Saúde Maputo - Site Institucional carregado com sucesso!');
});