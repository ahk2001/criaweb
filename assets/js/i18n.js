(function () {
    const WHATSAPP_NUMBER = '5547991959708';

    const TRANSLATIONS = {
        pt: {
            htmlLang: 'pt-BR',
            code: 'PT',
            label: 'Português',
            title: 'CriaWeb - Agência de Web Design e Desenvolvimento',
            description: 'Sites modernos, rápidos e focados em resultados para o seu negócio. Design que converte e presença que marca com a CriaWeb.',
            whatsappText: 'Olá, gostaria de fazer um site profissional!',
            langSelectorAria: 'Selecionar idioma',
            preloaderAlt: 'Carregando',
            instagramAria: 'Instagram da CriaWeb',
            whatsappAria: 'WhatsApp da CriaWeb',
            nav: {
                home: 'Início',
                about: 'Sobre',
                timeline: 'Timeline',
                portfolio: 'Portfólio',
                feedbacks: 'Feedbacks',
                cta: 'Iniciar Projeto'
            },
            hero: {
                badge: 'AGÊNCIA DE WEB DESIGN E DESENVOLVIMENTO',
                titleHtml: 'Design que converte. Presença que <br> marca. <span class="serif-italic">Com a CRIAWEB.</span>',
                subtitle: 'Sites modernos, rápidos e focados em resultados para o seu negócio.',
                cta: 'Solicitar Orçamento ↗'
            },
            quote: {
                badge: 'NOSSA ABORDAGEM',
                normal: '"Nós descobrimos a essência da sua marca, quem são seus usuários e como o design pode impulsionar suas vendas. A melhor parte é que nós construímos e lançamos',
                highlight: 'soluções reais."',
                authorRole: 'Fundador & Web Designer',
                authorAlt: 'Autor'
            },
            timeline: {
                badge: 'NOSSA TRAJETÓRIA',
                titleHtml: 'A evolução contínua do <br> <span class="serif-italic">nosso design.</span>',
                item2021Title: 'A Centelha Criativa',
                item2021Desc: 'Onde a paixão virou profissão. Mergulho profundo no autodidatismo, transformando a curiosidade em domínio dos fundamentos de UI/UX e desenvolvimento. Os primeiros códigos são escritos e os primeiros pixels ganham vida na tela.',
                item2023Title: 'Fundação da Cria Web',
                item2023Desc: 'De projetos isolados para a criação de uma marca. A agência nasce com a missão de ir além de templates prontos, unindo estética de alto nível a uma performance impecável. O foco passa a ser construir presença digital com propósito e identidade.',
                item2025Title: 'Design Orientado a Resultados',
                item2025Desc: 'A evolução do nosso processo de entrega. Cada interface, tipografia e respiro passa a ser projetado de forma estratégica. O design deixa de ser apenas sobre "ficar bonito" e passa a ser uma ferramenta de usabilidade focada em conversão e retenção.',
                item2026Title: 'A Revolução do Workflow',
                item2026Desc: 'Integração massiva de ferramentas de Inteligência Artificial em nossos processos diários. Desde a arquitetura da informação até a otimização de performance, a IA nos permite automatizar tarefas repetitivas e focar no que realmente importa: criar experiências digitais extraordinárias.'
            },
            projects: {
                badge: 'NOSSO PORTFÓLIO',
                titleHtml: 'Projetos que <br> <span class="serif-italic">já criamos.</span>',
                p1Category: 'Institucional',
                p1Desc: 'Destaque para a presença corporativa premium e o portfólio de obras com navegação imersiva.',
                p2Category: 'Institucional & Agendamento',
                p2Desc: 'Focado na experiência híbrida de barbearia e cervejas artesanais, com um sistema de agendamento integrado.',
                p3Category: 'E-commerce',
                p3Desc: 'Uma plataforma de e-commerce centrada na beleza e particularidades de uma mesa que eleva o padrão de qualquer ambiente.',
                p4Category: 'Portal Corporativo',
                p4Desc: 'Um portal corporativo robusto com sistema de entrega integrada.',
                p5Category: 'Portfólio Dinâmico',
                p5Desc: 'Um site de portfólio dinâmico para uma agência criativa, focado na narrativa visual forte de jogadores.',
                p6Category: 'Studio de Lash Design',
                p6Desc: 'Um site elegante e minimalista para um studio de lash design de alto padrão, transmitindo sofisticação e cuidado em cada detalhe.',
                p7Category: 'Estética Automotiva Ultra-Premium',
                p7Desc: 'Uma plataforma imersiva e de altíssimo nível para um estúdio de estética automotiva de luxo, unindo sofisticação e interações dinâmicas.'
            },
            feedbacks: {
                badge: 'FEEDBACKS',
                titleHtml: 'O que dizem sobre o <br> <span class="serif-italic">nosso trabalho.</span>',
                f1Text: '"Entregaram nossa landing page antes do prazo e com foco total em conversão. O site carrega super rápido e os resultados das nossas campanhas melhoraram muito."',
                f1Role: 'Diretor de Marketing',
                f2Text: '"O novo e-commerce resolveu nosso problema com vendas pelo celular. A navegação mobile ficou perfeita, o checkout intuitivo e as reclamações de erro no carrinho zeraram."',
                f2Role: 'Proprietária de Marca de Roupas',
                f3Text: '"O redesign modernizou nossa marca e deixou o site com um visual premium. O melhor foi que cuidaram de tudo sem perdermos nosso rankeamento no Google."',
                f3Role: 'Sócio-Gerente de Consultoria',
                f4Text: '"Não entendo de programação, mas a equipe teve paciência para explicar cada etapa. O site ficou limpo e super fácil de eu mesma atualizar meus projetos."',
                f4Role: 'Arquiteta',
                f5Text: '"Refizeram uma landing page que não convertia. Melhoraram a disposição e as chamadas de ação. Foram rápidos nos ajustes e a campanha já deu outro resultado."',
                f5Role: 'Gestor de Tráfego',
                f6Text: '"A criação do e-commerce fluiu muito bem e a comunicação foi super transparente. A loja está no ar, rápida e integrada perfeitamente com nosso sistema de envios."',
                f6Role: 'CEO de Cosméticos Naturais',
                f7Text: '"Precisávamos de alguém para programar nosso layout. O redesign ficou exatamente igual ao que desenhamos no Figma, pixel por pixel. Código limpo e entrega pontual."',
                f7Role: 'Tech Lead',
                f8Text: '"O site novo ficou excelente, mas o destaque foi o cumprimento rigoroso do cronograma. A gestão do projeto e os reportes semanais me deram muita segurança."',
                f8Role: 'Consultora de RH',
                f9Name: 'Dra. Beatriz Gusmão',
                f9Text: '"O site da minha clínica ficou direto ao ponto, sem poluição visual e super funcional. É a vitrine perfeita para receber os pacientes que vêm do Instagram."',
                f9Role: 'Odontologista',
                f10Text: '"A CriaWeb recriou nossa loja do zero com uma estrutura muito estável. Tivemos um pico de acessos na Black Friday e o site não caiu em nenhum momento. Trabalho de profissionais."',
                f10Role: 'Empreendedor'
            },
            footer: {
                portfolio: 'Portfólio',
                menu: 'Menu',
                socials: 'Redes Sociais',
                copyright: '© 2026 CriaWeb. Todos os direitos reservados.'
            }
        },

        en: {
            htmlLang: 'en',
            code: 'EN',
            label: 'English',
            title: 'CriaWeb - Web Design & Development Agency',
            description: 'Modern, fast, results-driven websites for your business. Design that converts and presence that lasts with CriaWeb.',
            whatsappText: 'Hello, I would like to create a professional website!',
            langSelectorAria: 'Select language',
            preloaderAlt: 'Loading',
            instagramAria: 'CriaWeb on Instagram',
            whatsappAria: 'CriaWeb on WhatsApp',
            nav: {
                home: 'Home',
                about: 'About',
                timeline: 'Timeline',
                portfolio: 'Portfolio',
                feedbacks: 'Reviews',
                cta: 'Start Project'
            },
            hero: {
                badge: 'WEB DESIGN & DEVELOPMENT AGENCY',
                titleHtml: 'Design that converts. Presence that <br> lasts. <span class="serif-italic">With CRIAWEB.</span>',
                subtitle: 'Modern, fast, results-driven websites built for your business.',
                cta: 'Request a Quote ↗'
            },
            quote: {
                badge: 'OUR APPROACH',
                normal: '"We uncover the essence of your brand, who your users are, and how design can boost your sales. The best part is that we build and launch',
                highlight: 'real solutions."',
                authorRole: 'Founder & Web Designer',
                authorAlt: 'Author'
            },
            timeline: {
                badge: 'OUR JOURNEY',
                titleHtml: 'The continuous evolution of <br> <span class="serif-italic">our design.</span>',
                item2021Title: 'The Creative Spark',
                item2021Desc: 'Where passion became a profession. A deep dive into self-taught mastery, turning curiosity into command of UI/UX and development fundamentals. The first lines of code are written and the first pixels come to life on screen.',
                item2023Title: 'Founding of Cria Web',
                item2023Desc: 'From standalone projects to building a brand. The agency is born with a mission to go beyond ready-made templates, combining high-end aesthetics with flawless performance. The focus shifts to building digital presence with purpose and identity.',
                item2025Title: 'Results-Driven Design',
                item2025Desc: 'The evolution of our delivery process. Every interface, typography choice, and whitespace is strategically crafted. Design stops being just about "looking good" and becomes a usability tool focused on conversion and retention.',
                item2026Title: 'The Workflow Revolution',
                item2026Desc: 'Massive integration of Artificial Intelligence tools into our daily processes. From information architecture to performance optimization, AI allows us to automate repetitive tasks and focus on what truly matters: creating extraordinary digital experiences.'
            },
            projects: {
                badge: 'OUR PORTFOLIO',
                titleHtml: 'Projects we <br> <span class="serif-italic">have crafted.</span>',
                p1Category: 'Corporate Website',
                p1Desc: 'Highlighting a premium corporate presence and construction portfolio with immersive navigation.',
                p2Category: 'Website & Booking',
                p2Desc: 'Focused on the hybrid barbershop and craft beer experience, featuring an integrated booking system.',
                p3Category: 'E-commerce',
                p3Desc: 'An e-commerce platform centered on the beauty and craftsmanship of a table that elevates any space.',
                p4Category: 'Corporate Portal',
                p4Desc: 'A robust corporate portal with an integrated delivery system.',
                p5Category: 'Dynamic Portfolio',
                p5Desc: 'A dynamic portfolio website for a creative agency, focused on bold visual storytelling for athletes.',
                p6Category: 'Lash Design Studio',
                p6Desc: 'An elegant, minimalist website for a high-end lash design studio, conveying sophistication and care in every detail.',
                p7Category: 'Ultra-Premium Auto Detailing',
                p7Desc: 'An immersive, high-end platform for a luxury auto detailing studio, blending sophistication with dynamic interactions.'
            },
            feedbacks: {
                badge: 'TESTIMONIALS',
                titleHtml: 'What clients say about <br> <span class="serif-italic">our work.</span>',
                f1Text: '"They delivered our landing page ahead of schedule with a total focus on conversion. The site loads super fast and our campaign results improved dramatically."',
                f1Role: 'Marketing Director',
                f2Text: '"The new e-commerce solved our mobile sales issue. Mobile navigation is seamless, checkout is intuitive, and cart error complaints dropped to zero."',
                f2Role: 'Clothing Brand Owner',
                f3Text: '"The redesign modernized our brand and gave our website a premium look. Best of all, they handled everything without us losing our Google rankings."',
                f3Role: 'Managing Partner, Consulting',
                f4Text: '"I don\'t know anything about coding, but the team patiently walked me through every step. The site is clean and super easy for me to update with my own projects."',
                f4Role: 'Architect',
                f5Text: '"They rebuilt a landing page that wasn\'t converting. They improved the layout and calls to action. Adjustments were fast and the campaign immediately took off."',
                f5Role: 'Paid Media Manager',
                f6Text: '"Building the e-commerce went smoothly and communication was super transparent. The store is live, fast, and seamlessly integrated with our shipping system."',
                f6Role: 'CEO, Natural Cosmetics',
                f7Text: '"We needed someone to code our layout. The build matched our Figma design pixel for pixel. Clean code and on-time delivery."',
                f7Role: 'Tech Lead',
                f8Text: '"The new website looks fantastic, but the real highlight was strictly meeting the timeline. The project management and weekly updates gave me complete peace of mind."',
                f8Role: 'HR Consultant',
                f9Name: 'Dr. Beatriz Gusmão',
                f9Text: '"My clinic\'s website is straight to the point, clutter-free, and super functional. It\'s the perfect showcase to welcome patients coming from Instagram."',
                f9Role: 'Dentist',
                f10Text: '"CriaWeb rebuilt our store from scratch with a rock-solid architecture. We had a huge traffic spike on Black Friday and the site never went down for a second. True professionals."',
                f10Role: 'Entrepreneur'
            },
            footer: {
                portfolio: 'Portfolio',
                menu: 'Menu',
                socials: 'Social Media',
                copyright: '© 2026 CriaWeb. All rights reserved.'
            }
        },

        es: {
            htmlLang: 'es',
            code: 'ES',
            label: 'Español',
            title: 'CriaWeb - Agencia de Diseño Web y Desarrollo',
            description: 'Sitios web modernos, rápidos y enfocados en resultados para tu negocio. Diseño que convierte y presencia que marca con CriaWeb.',
            whatsappText: '¡Hola, me gustaría crear un sitio web profesional!',
            langSelectorAria: 'Seleccionar idioma',
            preloaderAlt: 'Cargando',
            instagramAria: 'Instagram de CriaWeb',
            whatsappAria: 'WhatsApp de CriaWeb',
            nav: {
                home: 'Inicio',
                about: 'Nosotros',
                timeline: 'Trayectoria',
                portfolio: 'Portafolio',
                feedbacks: 'Testimonios',
                cta: 'Iniciar Proyecto'
            },
            hero: {
                badge: 'AGENCIA DE DISEÑO WEB Y DESARROLLO',
                titleHtml: 'Diseño que convierte. Presencia que <br> marca. <span class="serif-italic">Con CRIAWEB.</span>',
                subtitle: 'Sitios web modernos, rápidos y enfocados en resultados para tu negocio.',
                cta: 'Solicitar Presupuesto ↗'
            },
            quote: {
                badge: 'NUESTRO ENFOQUE',
                normal: '"Descubrimos la esencia de tu marca, quiénes son tus usuarios y cómo el diseño puede impulsar tus ventas. Lo mejor es que construimos y lanzamos',
                highlight: 'soluciones reales."',
                authorRole: 'Fundador & Diseñador Web',
                authorAlt: 'Autor'
            },
            timeline: {
                badge: 'NUESTRA TRAYECTORIA',
                titleHtml: 'La evolución continua de <br> <span class="serif-italic">nuestro diseño.</span>',
                item2021Title: 'La Chispa Creativa',
                item2021Desc: 'Donde la pasión se convirtió en profesión. Una inmersión profunda en el aprendizaje autodidacta, transformando la curiosidad en dominio de los fundamentos de UI/UX y desarrollo. Se escriben las primeras líneas de código y los primeros píxeles cobran vida en pantalla.',
                item2023Title: 'Fundación de Cria Web',
                item2023Desc: 'De proyectos aislados a la creación de una marca. La agencia nace con la misión de ir más allá de las plantillas prediseñadas, uniendo estética de alto nivel con un rendimiento impecable. El enfoque pasa a ser construir presencia digital con propósito e identidad.',
                item2025Title: 'Diseño Orientado a Resultados',
                item2025Desc: 'La evolución de nuestro proceso de entrega. Cada interfaz, tipografía y espacio se diseña de forma estratégica. El diseño deja de ser solo cuestión de "verse bien" y se convierte en una herramienta de usabilidad enfocada en conversión y retención.',
                item2026Title: 'La Revolución del Flujo de Trabajo',
                item2026Desc: 'Integración masiva de herramientas de Inteligencia Artificial en nuestros procesos diarios. Desde la arquitectura de la información hasta la optimización del rendimiento, la IA nos permite automatizar tareas repetitivas y enfocarnos en lo que realmente importa: crear experiencias digitales extraordinarias.'
            },
            projects: {
                badge: 'NUESTRO PORTAFOLIO',
                titleHtml: 'Proyectos que <br> <span class="serif-italic">hemos creado.</span>',
                p1Category: 'Sitio Institucional',
                p1Desc: 'Destaque para una presencia corporativa premium y un portafolio de obras con navegación inmersiva.',
                p2Category: 'Institucional y Reservas',
                p2Desc: 'Enfocado en la experiencia híbrida de barbería y cervezas artesanales, con un sistema de reservas integrado.',
                p3Category: 'E-commerce',
                p3Desc: 'Una plataforma de e-commerce centrada en la belleza y los detalles de una mesa que eleva el nivel de cualquier ambiente.',
                p4Category: 'Portal Corporativo',
                p4Desc: 'Un portal corporativo robusto con sistema de entregas integrado.',
                p5Category: 'Portafolio Dinámico',
                p5Desc: 'Un sitio de portafolio dinámico para una agencia creativa, enfocado en una narrativa visual potente para deportistas.',
                p6Category: 'Estudio de Lash Design',
                p6Desc: 'Un sitio elegante y minimalista para un estudio de lash design de alto nivel, transmitiendo sofisticación y cuidado en cada detalle.',
                p7Category: 'Estética Automotriz Ultra-Premium',
                p7Desc: 'Una plataforma inmersiva y de altísimo nivel para un estudio de estética automotriz de lujo, uniendo sofisticación e interacciones dinámicas.'
            },
            feedbacks: {
                badge: 'TESTIMONIOS',
                titleHtml: 'Lo que dicen sobre <br> <span class="serif-italic">nuestro trabajo.</span>',
                f1Text: '"Entregaron nuestra landing page antes del plazo y con enfoque total en conversión. El sitio carga rapidísimo y los resultados de nuestras campañas mejoraron muchísimo."',
                f1Role: 'Director de Marketing',
                f2Text: '"El nuevo e-commerce resolvió nuestro problema con las ventas desde el celular. La navegación móvil quedó perfecta, el checkout es intuitivo y las quejas por errores en el carrito desaparecieron."',
                f2Role: 'Propietaria de Marca de Ropa',
                f3Text: '"El rediseño modernizó nuestra marca y le dio al sitio un aspecto premium. Lo mejor fue que se encargaron de todo sin que perdiéramos nuestro posicionamiento en Google."',
                f3Role: 'Socio Gerente de Consultoría',
                f4Text: '"No entiendo de programación, pero el equipo tuvo paciencia para explicar cada etapa. El sitio quedó limpio y súper fácil para que yo misma actualice mis proyectos."',
                f4Role: 'Arquitecta',
                f5Text: '"Rehicieron una landing page que no convertía. Mejoraron la estructura y los llamados a la acción. Fueron rápidos con los ajustes y la campaña enseguida dio otros resultados."',
                f5Role: 'Gestor de Tráfico',
                f6Text: '"La creación del e-commerce fluyó muy bien y la comunicación fue súper transparente. La tienda ya está online, rápida e integrada perfectamente con nuestro sistema de envíos."',
                f6Role: 'CEO de Cosméticos Naturales',
                f7Text: '"Necesitábamos a alguien para programar nuestro diseño. El resultado quedó exactamente igual a lo que diseñamos en Figma, píxel por píxel. Código limpio y entrega puntual."',
                f7Role: 'Tech Lead',
                f8Text: '"El nuevo sitio quedó excelente, pero lo más destacable fue el cumplimiento riguroso del cronograma. La gestión del proyecto y los reportes semanales me dieron mucha tranquilidad."',
                f8Role: 'Consultora de RR. HH.',
                f9Name: 'Dra. Beatriz Gusmão',
                f9Text: '"El sitio de mi clínica quedó directo al grano, sin ruido visual y súper funcional. Es la vidriera perfecta para recibir a los pacientes que llegan desde Instagram."',
                f9Role: 'Odontóloga',
                f10Text: '"CriaWeb recreó nuestra tienda desde cero con una estructura muy estable. Tuvimos un pico de visitas en el Black Friday y el sitio no se cayó en ningún momento. Trabajo de verdaderos profesionales."',
                f10Role: 'Emprendedor'
            },
            footer: {
                portfolio: 'Portafolio',
                menu: 'Menú',
                socials: 'Redes Sociales',
                copyright: '© 2026 CriaWeb. Todos los derechos reservados.'
            }
        }
    };

    const SUPPORTED_LANGS = ['es', 'pt', 'en'];
    const DEFAULT_LANG = 'es';
    const STORAGE_KEY = 'criaweb-lang';

    function resolvePath(obj, path) {
        return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
    }

    function detectInitialLanguage() {
        try {
            const urlLang = new URLSearchParams(window.location.search).get('lang');
            if (urlLang && SUPPORTED_LANGS.includes(urlLang.toLowerCase())) {
                return urlLang.toLowerCase();
            }
        } catch (_) {
            // Ignore URL parsing issues
        }

        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved && SUPPORTED_LANGS.includes(saved)) {
                return saved;
            }
        } catch (_) {
            // Ignore storage access issues
        }

        return DEFAULT_LANG;
    }

    function saveLanguage(lang) {
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (_) {
            // Ignore storage access issues
        }
    }

    function getWhatsAppUrl(lang) {
        const dict = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];
        return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(dict.whatsappText)}`;
    }

    window.CriaWebI18n = {
        translations: TRANSLATIONS,
        supportedLangs: SUPPORTED_LANGS,
        defaultLang: DEFAULT_LANG,
        detectInitialLanguage,
        saveLanguage,
        resolvePath,
        getWhatsAppUrl
    };
})();
