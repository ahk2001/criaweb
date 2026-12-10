document.addEventListener('DOMContentLoaded', () => {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }

    // === GSAP Text Reveal & Parallax (Section: Sobre Nós / Services) ===
    const animatedText = document.getElementById('animated-text');
    let quoteTimeline = null;

    const renderQuoteAnimation = (normalText, highlightText, shouldRefresh = false) => {
        if (!animatedText) return;

        // Limpa timeline e ScrollTrigger anteriores antes de reconstruir o texto
        if (quoteTimeline) {
            if (quoteTimeline.scrollTrigger) {
                quoteTimeline.scrollTrigger.kill(true);
            }
            quoteTimeline.kill();
            quoteTimeline = null;
        }

        const authorInfo = document.querySelector('.author-info');

        if (typeof gsap === 'undefined') {
            animatedText.innerHTML = '';
            animatedText.appendChild(document.createTextNode(`${normalText} `));
            const fallbackSerif = document.createElement('span');
            fallbackSerif.className = 'serif-italic';
            fallbackSerif.textContent = highlightText;
            animatedText.appendChild(fallbackSerif);
            if (authorInfo) {
                authorInfo.style.opacity = '1';
                authorInfo.style.transform = 'translateY(0)';
            }
            return;
        }

        if (authorInfo) {
            gsap.set(authorInfo, { clearProps: 'opacity,transform' });
        }

        animatedText.innerHTML = '';

        const normalWords = normalText.trim().split(/\s+/);
        const highlightWords = highlightText.trim().split(/\s+/);

        normalWords.forEach(word => {
            if (!word) return;
            const span = document.createElement('span');
            span.className = 'word word-normal';
            span.textContent = word;
            animatedText.appendChild(span);
            animatedText.appendChild(document.createTextNode(' '));
        });

        const serifWrapper = document.createElement('span');
        serifWrapper.className = 'serif-italic';
        highlightWords.forEach((word, idx) => {
            if (!word) return;
            const span = document.createElement('span');
            span.className = 'word word-highlight';
            span.textContent = word;
            serifWrapper.appendChild(span);
            if (idx < highlightWords.length - 1) {
                serifWrapper.appendChild(document.createTextNode(' '));
            }
        });
        animatedText.appendChild(serifWrapper);

        // Fixando (Pin) a secção no meio da tela enquanto o texto revela
        quoteTimeline = gsap.timeline({
            scrollTrigger: {
                trigger: '.quote-section',
                start: 'center center',
                end: '+=200%',
                pin: true,
                scrub: 1
            }
        });

        // Revela as palavras na ordem natural do DOM (stagger)
        quoteTimeline
            .to('#animated-text .word', {
                color: (index, target) => target.classList.contains('word-highlight') ? '#7c300c' : '#ffffff',
                stagger: 0.1,
                ease: 'none'
            })
            .to('.author-info', {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: 'power2.out'
            }, '+=0.1')
            .to({}, { duration: 1 });

        if (shouldRefresh && typeof ScrollTrigger !== 'undefined') {
            ScrollTrigger.refresh();
        }
    };

    // === Sistema de Idiomas (PT / EN / ES) ===
    const i18n = window.CriaWebI18n;
    const langSwitcher = document.getElementById('lang-switcher');
    const langTrigger = document.getElementById('lang-trigger');
    const langCurrent = document.getElementById('lang-current');
    const langOptions = document.querySelectorAll('.lang-option');

    const closeLangDropdown = () => {
        if (!langSwitcher || !langTrigger) return;
        langSwitcher.classList.remove('open');
        langTrigger.setAttribute('aria-expanded', 'false');
    };

    const openLangDropdown = () => {
        if (!langSwitcher || !langTrigger) return;
        langSwitcher.classList.add('open');
        langTrigger.setAttribute('aria-expanded', 'true');
    };

    const defaultLang = (i18n && i18n.defaultLang) || 'es';
    let currentLang = defaultLang;
    let onLanguageChangeCallbacks = [];

    const applyLanguage = (lang, { persist = false, isInitial = false } = {}) => {
        if (!i18n) return;
        const targetLang = i18n.supportedLangs.includes(lang) ? lang : defaultLang;
        const dict = i18n.translations[targetLang];
        if (!dict) return;

        currentLang = targetLang;
        document.documentElement.lang = dict.htmlLang;
        document.title = dict.title;

        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription && dict.description) {
            metaDescription.setAttribute('content', dict.description);
        }

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const value = i18n.resolvePath(dict, el.dataset.i18n);
            if (typeof value === 'string') {
                el.textContent = value;
            }
        });

        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const value = i18n.resolvePath(dict, el.dataset.i18nHtml);
            if (typeof value === 'string') {
                el.innerHTML = value;
            }
        });

        document.querySelectorAll('[data-i18n-alt]').forEach(el => {
            const value = i18n.resolvePath(dict, el.dataset.i18nAlt);
            if (typeof value === 'string') {
                el.setAttribute('alt', value);
            }
        });

        document.querySelectorAll('[data-i18n-aria]').forEach(el => {
            const value = i18n.resolvePath(dict, el.dataset.i18nAria);
            if (typeof value === 'string') {
                el.setAttribute('aria-label', value);
            }
        });

        const whatsappUrl = i18n.getWhatsAppUrl(targetLang);
        document.querySelectorAll('[data-i18n-whatsapp]').forEach(link => {
            link.setAttribute('href', whatsappUrl);
        });

        if (dict.quote) {
            renderQuoteAnimation(dict.quote.normal, dict.quote.highlight, !isInitial);
        }

        if (langCurrent) {
            langCurrent.textContent = dict.code;
        }

        langOptions.forEach(option => {
            const isSelected = option.dataset.lang === targetLang;
            option.classList.toggle('active', isSelected);
            option.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        });

        if (persist) {
            i18n.saveLanguage(targetLang);
        }

        onLanguageChangeCallbacks.forEach(cb => cb(targetLang));
    };

    if (langSwitcher && langTrigger) {
        langTrigger.addEventListener('click', (e) => {
            e.stopPropagation();
            if (langSwitcher.classList.contains('open')) {
                closeLangDropdown();
            } else {
                openLangDropdown();
            }
        });

        langOptions.forEach((option, index) => {
            option.addEventListener('click', () => {
                const chosenLang = option.dataset.lang;
                if (chosenLang && chosenLang !== currentLang) {
                    applyLanguage(chosenLang, { persist: true });
                }
                closeLangDropdown();
                langTrigger.focus();
            });

            option.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    const next = langOptions[(index + 1) % langOptions.length];
                    if (next) next.focus();
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    const prev = langOptions[(index - 1 + langOptions.length) % langOptions.length];
                    if (prev) prev.focus();
                }
            });
        });

        langTrigger.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                openLangDropdown();
                const activeOpt = langSwitcher.querySelector('.lang-option.active') || langOptions[0];
                if (activeOpt) activeOpt.focus();
            }
        });

        document.addEventListener('click', (e) => {
            if (!langSwitcher.contains(e.target)) {
                closeLangDropdown();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && langSwitcher.classList.contains('open')) {
                closeLangDropdown();
                langTrigger.focus();
            }
        });
    }

    if (i18n) {
        applyLanguage(i18n.detectInitialLanguage(), { persist: false, isInitial: true });
    } else if (animatedText) {
        const textStr = animatedText.innerText.trim();
        const textParts = textStr.split('soluciones reales."');
        renderQuoteAnimation(textParts[0] || textStr, 'soluciones reales."', false);
    }

    // Scroll Suave para Links Internos (Navbar)
    // Substitui o scroll-behavior: smooth do CSS que conflita com o GSAP
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const val = this.getAttribute('href');
            if(val !== '#' && val !== '') {
                e.preventDefault();
                const target = document.querySelector(val);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Reveal animations para itens gerais (Timeline, Títulos, etc)
    const revealElements = document.querySelectorAll('.reveal-item');
    
    const observerOptions = {
        threshold: 0.05, // Dispara rápido (5%) para containers gigantes não travarem a página
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Quote text specific highlight effect
                if(entry.target.classList.contains('text-reveal')) {
                    entry.target.classList.add('active');
                }
            } else {
                if(entry.target.classList.contains('reveal-repeat')) {
                    entry.target.classList.remove('visible');
                }
            }
        });
    }, observerOptions);

    revealElements.forEach(el => observer.observe(el));

    // Animações de revelação dos cards removidas a pedido; aparecem imediatamente na carga.
    
    // PRELOADER LOGIC & Hero Reveal
    const preloader = document.getElementById('preloader');
    const glitchWrapper = document.querySelector('.glitch-wrapper');

    if (preloader && glitchWrapper) {
        document.body.classList.add('no-scroll');

        // Para o glitch aos 2s
        setTimeout(() => {
            glitchWrapper.classList.add('glitch-fixed');
        }, 2000);

        // Fade-out do preloader aos 3s (2s glitch + 1s limpo)
        setTimeout(() => {
            preloader.classList.add('fade-out');

            preloader.addEventListener('transitionend', () => {
                preloader.remove();
                document.body.classList.remove('no-scroll');

                // Inicia animações hero APÓS remover preloader
                const heroElements = document.querySelectorAll('.hero .reveal-item');
                heroElements.forEach(el => {
                    el.classList.add('visible');
                });
            }, { once: true });
        }, 3000);
    } else {
        setTimeout(() => {
            const heroElements = document.querySelectorAll('.hero .reveal-item');
            heroElements.forEach(el => {
                el.classList.add('visible');
            });
        }, 100);
    }

    // --- Pausa vídeo do Hero e animações infinitas fora da tela ---
    const heroSection = document.getElementById('home');
    const heroVideo = document.querySelector('.hero-bg-video');
    if (heroSection && heroVideo) {
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const playPromise = heroVideo.play();
                    if (playPromise && typeof playPromise.catch === 'function') {
                        playPromise.catch(() => {});
                    }
                } else {
                    heroVideo.pause();
                }
            });
        }, { rootMargin: '100px 0px' });
        videoObserver.observe(heroSection);
    }

    const animatedSections = document.querySelectorAll('.quote-section, .projects-section, .feedbacks-section, .main-footer');
    if (animatedSections.length > 0) {
        const animObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                entry.target.classList.toggle('anim-paused', !entry.isIntersecting);
            });
        }, { rootMargin: '250px 0px' });

        animatedSections.forEach(sec => {
            sec.classList.add('anim-paused');
            animObserver.observe(sec);
        });
    }

    // --- Vertical Timeline Progress Line (GPU scaleY, zero layout thrashing) ---
    const progressLine = document.getElementById('timeline-progress-v');
    const timelineBody = document.querySelector('.timeline-body');
    const timelineItems = Array.from(document.querySelectorAll('.timeline-item-wrapper')).map(item => ({
        dot: item.querySelector('.timeline-v-dot'),
        year: item.querySelector('.timeline-v-year'),
        active: false
    })).filter(item => item.dot && item.year);

    let lastTimelineProgress = -1;

    const updateTimelineProgress = () => {
        if (!progressLine || !timelineBody) return;

        // Fase 1: todas as leituras de layout juntas (evita forced reflow)
        const rect = timelineBody.getBoundingClientRect();
        const viewHeight = window.innerHeight;
        const triggerPoint = viewHeight * 0.5;
        const dotTops = timelineItems.map(item => item.dot.getBoundingClientRect().top);

        // Fase 2: cálculos + escritas apenas quando há alteração
        const startScroll = rect.top - triggerPoint;
        const totalHeight = rect.height || 1;

        let progress = 0;
        if (startScroll < 0) {
            progress = Math.min(Math.max(Math.abs(startScroll) / totalHeight, 0), 1);
        }

        const roundedProgress = Math.round(progress * 1000) / 1000;
        if (roundedProgress !== lastTimelineProgress) {
            lastTimelineProgress = roundedProgress;
            progressLine.style.transform = `translate3d(-50%, 0, 0) scaleY(${roundedProgress})`;
        }

        for (let i = 0; i < timelineItems.length; i++) {
            const item = timelineItems[i];
            const shouldBeActive = dotTops[i] <= triggerPoint;
            if (shouldBeActive !== item.active) {
                item.active = shouldBeActive;
                item.dot.classList.toggle('active', shouldBeActive);
                item.year.classList.toggle('active', shouldBeActive);
            }
        }
    };

    // --- Project Card 3D Tilt & Mouse Interaction (rAF throttled) ---
    const cardTiltEffect = () => {
        const cards = document.querySelectorAll('.project-card');

        cards.forEach(card => {
            const visual = card.querySelector('.project-card-visual');
            if (!visual) return;

            let rect = null;
            let rafId = null;
            let lastEvent = null;

            const applyTilt = () => {
                rafId = null;
                if (!lastEvent || !rect) return;

                const x = lastEvent.clientX - rect.left;
                const y = lastEvent.clientY - rect.top;

                visual.style.setProperty('--mouse-x', `${x}px`);
                visual.style.setProperty('--mouse-y', `${y}px`);

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -7;
                const rotateY = ((x - centerX) / centerX) * 7;

                visual.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            };

            card.addEventListener('mouseenter', () => {
                rect = card.getBoundingClientRect();
            });

            card.addEventListener('mousemove', (e) => {
                if (!rect) rect = card.getBoundingClientRect();
                lastEvent = e;
                if (!rafId) {
                    rafId = requestAnimationFrame(applyTilt);
                }
            }, { passive: true });

            card.addEventListener('mouseleave', () => {
                rect = null;
                lastEvent = null;
                if (rafId) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
                visual.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            });
        });
    };

    cardTiltEffect();

    // --- Stacking Cards Effect (batched reads/writes + GPU dim overlay) ---
    const projectsSection = document.querySelector('.projects-section');
    let updateStack = () => {};

    const initStackingCards = () => {
        const parent = document.querySelector('.projects-grid');
        const cardNodes = Array.from(document.querySelectorAll('.project-card'));
        if (!parent || cardNodes.length === 0) return;

        // Envolve as classes visuais num wrapper limpo + overlay leve de escurecimento na GPU
        const stackItems = cardNodes.map((card) => {
            const visual = card.querySelector('.project-card-visual');
            if (!visual) return null;

            const stackWrapper = document.createElement('div');
            stackWrapper.className = 'project-stack-wrapper';
            card.appendChild(stackWrapper);
            stackWrapper.appendChild(visual);

            const dimOverlay = document.createElement('div');
            dimOverlay.className = 'project-dim-overlay';
            visual.appendChild(dimOverlay);

            return {
                card,
                stackWrapper,
                dimOverlay,
                lastTransform: '',
                lastDim: '',
                lastHidden: false
            };
        }).filter(Boolean);

        let wasOutsideViewport = false;

        updateStack = () => {
            const viewHeight = window.innerHeight;

            if (projectsSection) {
                const sectionRect = projectsSection.getBoundingClientRect();
                const isFarOutside = sectionRect.bottom < -viewHeight * 0.5 || sectionRect.top > viewHeight * 1.5;
                if (isFarOutside) {
                    if (wasOutsideViewport) return;
                    wasOutsideViewport = true;
                } else {
                    wasOutsideViewport = false;
                }
            }

            const stickyTop = viewHeight * 0.20;
            const gap = viewHeight * 0.30;

            // Fase 1: todas as leituras de layout juntas
            const rects = stackItems.map(item => item.card.getBoundingClientRect());

            // Calcula todos os níveis de empilhamento primeiro para permitir culling de cards 100% cobertos
            const levelsArr = new Array(stackItems.length).fill(0);
            for (let index = 0; index < stackItems.length - 1; index++) {
                const distanceToNext = rects[index].height + gap;
                const distanceToStick = rects[index + 1].top - stickyTop;
                let levels = 1 - (distanceToStick / (distanceToNext || 1));
                levelsArr[index] = Math.max(0, Math.min(1, levels));
            }

            // Fase 2: escritas apenas quando o valor mudou + ocultação de cards totalmente cobertos
            for (let index = 0; index < stackItems.length; index++) {
                const item = stackItems[index];
                const isFullyCovered =
                    index < stackItems.length - 2 &&
                    levelsArr[index + 1] >= 0.995 &&
                    rects[index + 1].height >= rects[index].height - 2;

                if (isFullyCovered !== item.lastHidden) {
                    item.lastHidden = isFullyCovered;
                    item.stackWrapper.style.visibility = isFullyCovered ? 'hidden' : 'visible';
                }

                if (isFullyCovered) continue;

                const levels = levelsArr[index];
                let scale = 1;
                let dimOpacity = 0;
                let yOffset = 0;

                if (levels > 0) {
                    scale = 1 - (levels * 0.15);
                    yOffset = -(levels * 40);
                    dimOpacity = Math.min(0.7, levels * 0.5);
                }

                const nextTransform = `translate3d(0, ${yOffset.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
                const nextDim = dimOpacity.toFixed(3);

                if (nextTransform !== item.lastTransform) {
                    item.lastTransform = nextTransform;
                    item.stackWrapper.style.transform = nextTransform;
                }
                if (nextDim !== item.lastDim) {
                    item.lastDim = nextDim;
                    item.dimOverlay.style.opacity = nextDim;
                }
            }
        };
    };

    initStackingCards();

    // --- Scheduler único de scroll/resize com deduplicação de rAF ---
    let scrollTicking = false;
    const runScrollUpdates = () => {
        scrollTicking = false;
        updateTimelineProgress();
        updateStack();
    };

    const scheduleScrollUpdates = () => {
        if (!scrollTicking) {
            scrollTicking = true;
            requestAnimationFrame(runScrollUpdates);
        }
    };

    window.addEventListener('scroll', scheduleScrollUpdates, { passive: true });
    window.addEventListener('resize', scheduleScrollUpdates, { passive: true });
    onLanguageChangeCallbacks.push(scheduleScrollUpdates);
    runScrollUpdates();
});

