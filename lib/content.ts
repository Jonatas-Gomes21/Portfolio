export type Lang = "pt" | "en";

export const links = {
  email: "jonatasgomeslima21@gmail.com",
  whatsappLabel: "(71) 98314-4578",
  whatsapp: "https://wa.me/5571983144578",
  linkedin: "https://www.linkedin.com/in/jonatasgomes-dev/",
  github: "https://github.com/Jonatas-Gomes21",
  resume:
    "https://drive.google.com/file/d/1yvfdZQaKuVmY0cxs0Jac9dvO7TRaJjUm/view?usp=sharing",
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export type Slide = { file: string; alt: string; label: string };

export type Project = {
  id: string;
  name: string;
  meta: string;
  status?: string;
  problemLabel: string;
  problem: string;
  builtLabel: string;
  built: string[];
  chips: string[];
  demo: { href: string; label: string };
  code?: { href: string; label: string };
  slides: Slide[];
  missingLabel: string;
};

type Dict = {
  meta: { title: string; description: string; ogAlt: string };
  skip: string;
  nav: {
    label: string;
    home: string;
    projects: string;
    path: string;
    contact: string;
    langLabel: string;
    themeLabel: string;
    menuOpen: string;
    menuClose: string;
    homeAria: string;
  };
  cta: string;
  hero: {
    typed: string;
    title: string;
    sub: string;
    status: string[];
    secondary: string;
    photoAlt: string;
    roles: string[];
    bookLabel: string;
    bookOpen: string;
    bookClose: string;
    click: string;
    letter: { eyebrow: string; greeting: string; stamp: string; postmark: string; sealing: string; counter: string };
  };
  tech: { label: string };
  projects: {
    eyebrow: string;
    title: string;
    items: Project[];
    demo: string;
    zoom: { open: string; prev: string; next: string; close: string };
  };
  stack: {
    eyebrow: string;
    title: string;
    note: string;
    frontend: string;
    backend: string;
    center: string;
    /* camadas do projeto no centro do diagrama: interface, API, banco */
    layers: [string, string, string];
    /* o que é cada camada, em linguagem leiga (mesma ordem de layers) */
    layerDescs: [string, string, string];
    seoNote: string;
    /* dica do diagrama e rótulo da camada no popover e nos cartões */
    hint: string;
    layerLabel: string;
    /* uma linha sobre o que cada tecnologia faz, pelo nome em lib/tech-logos */
    techs: Record<string, string>;
  };
  services: {
    eyebrow: string;
    title: string;
    exampleLabel: string;
    items: { title: string; text: string; list: string[]; example?: string }[];
  };
  process: {
    eyebrow: string;
    title: string;
    steps: { verb: string; text: string }[];
  };
  clients: {
    eyebrow: string;
    title: string;
    visit: string;
    items: { name: string; logo: string; darkLogo?: boolean; color: string; ink: string; kind?: string; about?: string; href?: string }[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    resume: string;
    whatsapp: string;
    photoAlt: string;
    photoMissing: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    text: string;
    email: string;
    whatsapp: string;
    linkedin: string;
    github: string;
    resume: string;
    newTab: string;
  };
  footer: {
    tagline: string;
    navTitle: string;
    contactTitle: string;
    rights: string;
  };
};

export const dict: Record<Lang, Dict> = {
  pt: {
    meta: {
      title: "Jonatas Gomes | Desenvolvedor full stack",
      description:
        "Portfólio de Jonatas Gomes, desenvolvedor full stack de Lauro de Freitas, Bahia. Sites, sistemas web e APIs com TypeScript, React, Node.js e PostgreSQL.",
      ogAlt: "Jonatas Gomes, desenvolvedor full stack",
    },
    skip: "Pular para o conteúdo",
    nav: {
      label: "Navegação principal",
      home: "Início",
      projects: "Projetos",
      path: "Clientes",
      contact: "Contato",
      langLabel: "Idioma",
      themeLabel: "Alternar tema claro e escuro",
      menuOpen: "Abrir menu",
      menuClose: "Fechar menu",
      homeAria: "Jonatas Gomes, ir para o início",
    },
    cta: "Falar comigo",
    hero: {
      roles: ["Desenvolvedor", "Full stack"],
      bookLabel: "Projeto",
      bookOpen: "Abrir",
      bookClose: "Fechar e ver o próximo projeto:",
      click: "Abrir",
      letter: {
        eyebrow: "Como eu trabalho",
        greeting: "No seu projeto,",
        stamp: "Enviar",
        postmark: "Entrega",
        sealing: "Pronto para entrega",
        counter: "Etapa",
      },
      typed: "Jonatas Gomes, desenvolvedor full stack",
      title: "Sites e sistemas web para negócios e times.",
      sub: "Um site que apresenta bem o seu negócio ou um sistema que tira o trabalho manual da sua equipe. Feito com React, Node.js e PostgreSQL.",
      status: ["Lauro de Freitas / Remoto", "Sites e sistemas", "Aberto a projetos"],
      secondary: "Ver projetos",
      photoAlt:
        "Jonatas Gomes sorrindo, de camiseta bege, com as mãos unidas à frente",
    },
    tech: { label: "Tecnologias que uso" },
    projects: {
      eyebrow: "Projetos em destaque",
      zoom: { open: "Ampliar", prev: "Tela anterior", next: "Próxima tela", close: "Fechar" },
      title: "Dois projetos com demonstração online.",
      demo: "Ver demonstração",
      items: [
        {
          id: "amigo-pet",
          name: "Amigo Pet",
          meta: "Landing page para o nicho pet",
          status: "Em desenvolvimento",
          problemLabel: "O problema",
          problem:
            "Transmitir uma experiência premium de cuidado animal, combinando amor e natureza na identidade visual.",
          builtLabel: "O que eu construí",
          built: [
            "Landing page 100% responsiva, mobile first",
            "Animações de transição e de scroll",
            "SEO e semântica web",
            "Apresentação dos serviços e da marca",
          ],
          chips: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
          demo: {
            href: "https://amigo-petshop.vercel.app",
            label: "Demonstração",
          },
          code: {
            href: "https://github.com/Jonatas-Gomes21/Amigo-Pet",
            label: "Código",
          },
          slides: [
            {
              file: "amigo-pet-home.png",
              alt: "Página inicial do Amigo Pet: título sobre cuidado orgânico, botões de agendar e foto de um cão e um gato em uma loja com plantas",
              label: "Início",
            },
            {
              file: "amigo-pet-servicos.png",
              alt: "Seção de serviços do site Amigo Pet",
              label: "Serviços",
            },
            {
              file: "amigo-pet-diferencial.png",
              alt: "Seção de diferenciais da marca no site Amigo Pet",
              label: "Diferencial",
            },
          ],
          missingLabel: "Imagem pendente",
        },
        {
          id: "fl23",
          name: "FL23 Barbearia",
          meta: "Barbearia na Estrada do Coco, Lauro de Freitas",
          problemLabel: "O problema",
          problem:
            "Dar transparência ao cliente: ver o preço de cada serviço antes de sair de casa e agendar direto pelo WhatsApp.",
          builtLabel: "O que eu construí",
          built: [
            "Serviços e preços por categoria: cabelo, barba e detalhes, estilo e química, combos",
            "Botão de agendar em cada serviço e página de agendamento",
            "Planos mensais (Clube FL23), galeria e perguntas frequentes",
            "Mapa de localização e WhatsApp com mensagem pré-preenchida",
            "Metadados de SEO local",
          ],
          chips: [
            "Next.js 16",
            "React 19",
            "TypeScript 5",
            "Tailwind CSS 4",
            "shadcn/ui",
          ],
          demo: { href: "https://www.fl23.studio", label: "Demonstração" },
          slides: [
            {
              file: "fl23-home.png",
              alt: "Página inicial do site da FL23 Barbearia",
              label: "Início",
            },
            {
              file: "fl23-servicos.png",
              alt: "Lista de serviços e preços da FL23 Barbearia, organizada por categoria",
              label: "Serviços",
            },
            {
              file: "fl23-planos.png",
              alt: "Página de planos mensais do Clube FL23",
              label: "Planos",
            },
          ],
          missingLabel: "Imagem pendente",
        },
      ],
    },
    stack: {
      eyebrow: "Stack",
      title: "Cuido do projeto inteiro: tela, API e banco de dados.",
      note: "TypeScript na tela e no servidor, para o projeto ser mais fácil de manter.",
      frontend: "Frontend",
      backend: "Backend",
      center: "Seu projeto",
      layers: ["Interface", "API", "Banco de dados"],
      layerDescs: [
        "A parte que você vê e usa: telas, botões, textos e formulários.",
        "O intermediário que recebe os pedidos da tela, aplica as regras do sistema e busca ou guarda as informações.",
        "O lugar onde os dados ficam guardados com segurança: cadastros, pedidos, agendamentos.",
      ],
      seoNote: "Next.js para projetos com foco em SEO",
      hint: "Passe o mouse numa tecnologia para ver onde ela entra.",
      layerLabel: "Camada",
      techs: {
        TypeScript: "JavaScript com tipos: menos bugs e código mais fácil de manter.",
        React: "Interfaces montadas com componentes reutilizáveis.",
        Vite: "Servidor de desenvolvimento e build muito rápidos.",
        "Tailwind CSS": "Estilos por classes utilitárias, direto no markup.",
        "shadcn/ui": "Componentes acessíveis que ficam no código do projeto.",
        "Next.js": "Rotas, renderização no servidor e SEO em um só framework.",
        "Node.js": "JavaScript também no servidor, na mesma linguagem do front.",
        Fastify: "Framework web rápido e enxuto para construir APIs.",
        Express: "Servidor HTTP minimalista para APIs e serviços.",
        Prisma: "ORM com tipos para ler e gravar no banco com segurança.",
        PostgreSQL: "Banco de dados relacional para os dados do sistema.",
      },
    },
    services: {
      eyebrow: "O que eu faço",
      title: "O que posso construir para você.",
      exampleLabel: "Exemplo",
      items: [
        {
          title: "Sites",
          text: "Para o seu negócio ser encontrado no Google e receber contatos pelo celular.",
          list: ["Funciona no celular", "Aparece no Google", "Animações com propósito"],
          example: "fl23",
        },
        {
          title: "Sistemas web",
          text: "Para trocar planilhas e tarefas manuais por um painel onde sua equipe cadastra e acompanha tudo.",
          list: ["Painel de administração", "Login de usuários", "Banco de dados"],
        },
        {
          title: "Integrações",
          text: "Para ligar seu site ou sistema a outros serviços, como o WhatsApp.",
          list: ["Agendamento por WhatsApp", "Conexão com outros sistemas"],
        },
      ],
    },
    process: {
      eyebrow: "Como eu trabalho",
      title: "Do briefing à entrega.",
      steps: [
        {
          verb: "Ouvir",
          text: "Começo pelo briefing: o que você vende, para quem e o que precisa funcionar.",
        },
        {
          verb: "Planejar",
          text: "Defino páginas, dados e stack antes de abrir o editor e combino o que entra em cada entrega.",
        },
        {
          verb: "Construir",
          text: "TypeScript, mobile first e IA no fluxo para ganhar tempo, sempre revisando o que entra no código.",
        },
        {
          verb: "Revisar",
          text: "Testo no celular e no desktop, confiro acessibilidade e SEO e ajusto com você.",
        },
        {
          verb: "Entregar",
          text: "Publico o site ou sistema e entrego o código em um repositório no GitHub.",
        },
      ],
    },
    clients: {
      eyebrow: "Clientes",
      title: "Marcas que confiaram no meu trabalho.",
      visit: "Visitar site",
      items: [
        { name: "FL23 Barbearia", color: "#d18f2e", ink: "#17130c", logo: "fl23.avif", darkLogo: true, kind: "Site", about: "Preço na tela e horário marcado pelo WhatsApp.", href: "https://www.fl23.studio" },
        { name: "Amigo Pet", color: "#3d5016", ink: "#ffffff", logo: "amigo-pet.webp", kind: "Landing page", about: "Cuidado e natureza para um negócio pet.", href: "https://amigo-petshop.vercel.app" },
        { name: "Bahia Agrotec", color: "#0b4a86", ink: "#ffffff", logo: "bahia-agrotec.avif", kind: "Landing page", about: "Presença online para uma consultoria agronômica." },
      ],
    },
    about: {
      eyebrow: "Sobre mim",
      title: "Um pouco sobre mim.",
      paragraphs: [
        "Sou o Jonatas, mas pode me chamar de Jhon. Moro em Lauro de Freitas, na Bahia, e atuo no desenvolvimento de sites e sistemas para negócios. Acredito que um bom projeto começa pela compreensão das necessidades e dos desafios de cada cliente, antes mesmo de escrever a primeira linha de código.",
        "Estou sempre buscando aprender, evoluir e transformar ideias em soluções digitais funcionais e eficientes. Atualmente, estou aberto a oportunidades de estágio e projetos freelance, incluindo parcerias e trabalhos internacionais.",
      ],
      resume: "Baixar currículo",
      whatsapp: "Falar no WhatsApp",
      photoAlt: "Jonatas Gomes, desenvolvedor full stack",
      photoMissing: "Foto pendente",
    },
    contact: {
      eyebrow: "Contato",
      title: "Vamos construir o seu projeto?",
      text: "Estágio, freelance ou um site que precisa sair do papel. Escolha o canal que for melhor para você.",
      email: "E-mail",
      whatsapp: "WhatsApp",
      linkedin: "LinkedIn",
      github: "GitHub",
      resume: "Baixar currículo",
      newTab: "abre em uma nova aba",
    },
    footer: {
      tagline: "Desenvolvedor full stack em Lauro de Freitas, Bahia.",
      navTitle: "Navegação",
      contactTitle: "Contato",
      rights: "© 2026 Jonatas Gomes. Todos os direitos reservados.",
    },
  },
  en: {
    meta: {
      title: "Jonatas Gomes | Full stack developer",
      description:
        "Portfolio of Jonatas Gomes, a full stack developer from Lauro de Freitas, Bahia, Brazil. Websites, web systems and APIs built with TypeScript, React, Node.js and PostgreSQL.",
      ogAlt: "Jonatas Gomes, full stack developer",
    },
    skip: "Skip to content",
    nav: {
      label: "Main navigation",
      home: "Home",
      projects: "Projects",
      path: "Clients",
      contact: "Contact",
      langLabel: "Language",
      themeLabel: "Toggle light and dark theme",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      homeAria: "Jonatas Gomes, back to top",
    },
    cta: "Talk to me",
    hero: {
      roles: ["Developer", "Full stack"],
      bookLabel: "Project",
      bookOpen: "Open",
      bookClose: "Close and show the next project:",
      click: "Open",
      letter: {
        eyebrow: "How I work",
        greeting: "On your project,",
        stamp: "Send",
        postmark: "Delivery",
        sealing: "Ready for delivery",
        counter: "Step",
      },
      typed: "Jonatas Gomes, full stack developer",
      title: "Websites and web apps for businesses and teams.",
      sub: "A website that presents your business well, or a system that takes manual work off your team. Built with React, Node.js and PostgreSQL.",
      status: ["Lauro de Freitas, Brazil / Remote", "Websites and systems", "Open to projects"],
      secondary: "See projects",
      photoAlt:
        "Jonatas Gomes smiling, in a beige t-shirt, with his hands clasped in front of him",
    },
    tech: { label: "Technologies I use" },
    projects: {
      eyebrow: "Featured projects",
      zoom: { open: "Enlarge", prev: "Previous screen", next: "Next screen", close: "Close" },
      title: "Two projects with live demos.",
      demo: "View demo",
      items: [
        {
          id: "amigo-pet",
          name: "Amigo Pet",
          meta: "Landing page for the pet niche",
          status: "In development",
          problemLabel: "The problem",
          problem:
            "Conveying a premium pet care experience, blending love and nature into the visual identity.",
          builtLabel: "What I built",
          built: [
            "A fully responsive, mobile first landing page",
            "Transition and scroll animations",
            "SEO and web semantics",
            "A showcase of the services and the brand",
          ],
          chips: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
          demo: {
            href: "https://amigo-petshop.vercel.app",
            label: "Demo",
          },
          code: {
            href: "https://github.com/Jonatas-Gomes21/Amigo-Pet",
            label: "Code",
          },
          slides: [
            {
              file: "amigo-pet-home.png",
              alt: "Amigo Pet home page: headline about organic care, booking buttons and a photo of a dog and a cat in a store full of plants",
              label: "Home",
            },
            {
              file: "amigo-pet-servicos.png",
              alt: "Services section of the Amigo Pet website",
              label: "Services",
            },
            {
              file: "amigo-pet-diferencial.png",
              alt: "Brand differentiators section of the Amigo Pet website",
              label: "Difference",
            },
          ],
          missingLabel: "Image pending",
        },
        {
          id: "fl23",
          name: "FL23 Barbearia",
          meta: "Barbershop on Estrada do Coco, Lauro de Freitas",
          problemLabel: "The problem",
          problem:
            "Transparency for customers: they see the price of every service before leaving home and book straight through WhatsApp.",
          builtLabel: "What I built",
          built: [
            "Services and prices by category: hair, beard and details, style and chemical, combos",
            "A book button on every service, plus a booking page",
            "Monthly plans (Clube FL23), a gallery and an FAQ",
            "A location map and WhatsApp with a pre-filled message",
            "Local SEO metadata",
          ],
          chips: [
            "Next.js 16",
            "React 19",
            "TypeScript 5",
            "Tailwind CSS 4",
            "shadcn/ui",
          ],
          demo: { href: "https://www.fl23.studio", label: "Demo" },
          slides: [
            {
              file: "fl23-home.png",
              alt: "Home page of the FL23 Barbearia website",
              label: "Home",
            },
            {
              file: "fl23-servicos.png",
              alt: "FL23 Barbearia list of services and prices, grouped by category",
              label: "Services",
            },
            {
              file: "fl23-planos.png",
              alt: "Clube FL23 monthly plans page",
              label: "Plans",
            },
          ],
          missingLabel: "Image pending",
        },
      ],
    },
    stack: {
      eyebrow: "Stack",
      title: "I handle the whole project: screen, API and database.",
      note: "TypeScript on the screen and on the server, so the project is easier to maintain.",
      frontend: "Frontend",
      backend: "Backend",
      center: "Your project",
      layers: ["Interface", "API", "Database"],
      layerDescs: [
        "The part you see and use: screens, buttons, text and forms.",
        "The go-between that receives requests from the screen, applies the system's rules and fetches or saves information.",
        "Where the data is kept safe: customers, orders, bookings.",
      ],
      seoNote: "Next.js for SEO-driven projects",
      hint: "Hover over a technology to see where it fits.",
      layerLabel: "Layer",
      techs: {
        TypeScript: "JavaScript with types: fewer bugs and code that is easier to maintain.",
        React: "Interfaces built from reusable components.",
        Vite: "A very fast development server and build.",
        "Tailwind CSS": "Styling with utility classes, right in the markup.",
        "shadcn/ui": "Accessible components that live in the project's own code.",
        "Next.js": "Routing, server rendering and SEO in a single framework.",
        "Node.js": "JavaScript on the server too, the same language as the front end.",
        Fastify: "A fast, lean web framework for building APIs.",
        Express: "A minimal HTTP server for APIs and services.",
        Prisma: "A typed ORM to read and write the database safely.",
        PostgreSQL: "A relational database for the system's data.",
      },
    },
    services: {
      eyebrow: "What I do",
      title: "What I can build for you.",
      exampleLabel: "Example",
      items: [
        {
          title: "Websites",
          text: "So your business gets found on Google and receives enquiries from phones.",
          list: ["Works on phones", "Shows up on Google", "Purposeful animation"],
          example: "fl23",
        },
        {
          title: "Web systems",
          text: "To replace spreadsheets and manual chores with a dashboard where your team records and tracks everything.",
          list: ["Admin dashboard", "User login", "Database"],
        },
        {
          title: "Integrations",
          text: "To connect your website or system to other services, such as WhatsApp.",
          list: ["WhatsApp booking", "Links to other systems"],
        },
      ],
    },
    process: {
      eyebrow: "How I work",
      title: "From brief to delivery.",
      steps: [
        {
          verb: "Listen",
          text: "I start with the brief: what you sell, who to, and what has to work.",
        },
        {
          verb: "Plan",
          text: "I define pages, data and stack before opening the editor, and agree on what goes into each delivery.",
        },
        {
          verb: "Build",
          text: "TypeScript, mobile first, and AI in the workflow to save time, always reviewing what lands in the code.",
        },
        {
          verb: "Review",
          text: "I test on phone and desktop, check accessibility and SEO, and adjust with you.",
        },
        {
          verb: "Ship",
          text: "I publish the site or system and hand over the code in a GitHub repository.",
        },
      ],
    },
    clients: {
      eyebrow: "Clients",
      title: "Brands that trusted my work.",
      visit: "Visit website",
      items: [
        { name: "FL23 Barbearia", color: "#d18f2e", ink: "#17130c", logo: "fl23.avif", darkLogo: true, kind: "Website", about: "Prices up front and booking through WhatsApp.", href: "https://www.fl23.studio" },
        { name: "Amigo Pet", color: "#3d5016", ink: "#ffffff", logo: "amigo-pet.webp", kind: "Landing page", about: "Care and nature for a pet business.", href: "https://amigo-petshop.vercel.app" },
        { name: "Bahia Agrotec", color: "#0b4a86", ink: "#ffffff", logo: "bahia-agrotec.avif", kind: "Landing page", about: "An online presence for an agronomy consultancy." },
      ],
    },
    about: {
      eyebrow: "About me",
      title: "A little about me.",
      paragraphs: [
        "I'm Jonatas, but you can call me Jhon. I live in Lauro de Freitas, Bahia, Brazil, and I develop websites and systems for businesses. I believe a good project starts with understanding each client's needs and challenges, even before writing the first line of code.",
        "I'm always looking to learn, grow and turn ideas into digital solutions that work well and efficiently. I'm currently open to internship opportunities and freelance projects, including international partnerships and work.",
      ],
      resume: "Download résumé",
      whatsapp: "Message on WhatsApp",
      photoAlt: "Jonatas Gomes, full stack developer",
      photoMissing: "Photo pending",
    },
    contact: {
      eyebrow: "Contact",
      title: "Shall we build your project?",
      text: "An internship, freelance work, or a site that needs to get off the ground. Pick whichever channel suits you.",
      email: "Email",
      whatsapp: "WhatsApp",
      linkedin: "LinkedIn",
      github: "GitHub",
      resume: "Download résumé",
      newTab: "opens in a new tab",
    },
    footer: {
      tagline: "Full stack developer in Lauro de Freitas, Bahia, Brazil.",
      navTitle: "Navigation",
      contactTitle: "Contact",
      rights: "© 2026 Jonatas Gomes. All rights reserved.",
    },
  },
};
