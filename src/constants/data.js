// ─────────────────────────────────────────────
//  LINKS & CONFIG  — edit these freely
// ─────────────────────────────────────────────
export const GITHUB_URL = 'https://github.com/lv563'
export const LINKEDIN_URL = '#'           // add your LinkedIn URL here
export const WHATSAPP_URL = 'https://wa.me/18299036540'
export const EMAIL = 'luismicrosoft563@gmail.com'
export const PHONE = '+1 (829) 903-6540'
export const CV_PATH = '/cv.pdf'
export const AVATAR_PATH = '/avatar.jpeg'

// ─────────────────────────────────────────────
//  SKILLS
// ─────────────────────────────────────────────
export const skills = {
  frontend: [
    { name: 'React',         iconKey: 'SiReact',        color: '#61dafb' },
    { name: 'Vue.js',        iconKey: 'SiVuedotjs',     color: '#42b883' },
    { name: 'Angular',       iconKey: 'SiAngular',      color: '#dd0031' },
    { name: 'JavaScript',    iconKey: 'SiJavascript',   color: '#f7df1e' },
    { name: 'HTML5',         iconKey: 'SiHtml5',        color: '#e34f26' },
    { name: 'CSS3',          iconKey: 'SiCss3',         color: '#1572b6' },
    { name: 'Ionic',         iconKey: 'SiIonic',        color: '#3880ff' },
    { name: 'Tailwind CSS',  iconKey: 'SiTailwindcss',  color: '#06b6d4' },
  ],
  backend: [
    { name: '.NET',          iconKey: 'SiDotnet',       color: '#512bd4' },
    { name: 'PostgreSQL',    iconKey: 'SiPostgresql',   color: '#336791' },
    { name: 'Node.js',       iconKey: 'SiNodedotjs',    color: '#339933' },
    { name: 'REST APIs',     iconKey: 'SiPostman',      color: '#ff6c37' },
  ],
  tools: [
    { name: 'n8n',           iconKey: 'n8n',            color: '#ea4b71' },
    { name: 'Git',           iconKey: 'SiGit',          color: '#f05032' },
    { name: 'GitHub',        iconKey: 'SiGithub',       color: '#ffffff' },
    { name: 'Vite',          iconKey: 'SiVite',         color: '#646cff' },
  ],
}

// ─────────────────────────────────────────────
//  BILINGUAL CONTENT
// ─────────────────────────────────────────────
export const content = {
  en: {
    nav: {
      about:      'About',
      skills:     'Skills',
      experience: 'Experience',
      projects:   'Projects',
      services:   'Services',
      contact:    'Contact',
      downloadCV: 'Download CV',
    },
    hero: {
      greeting:    "Hi, I'm",
      name:        'Luis Vargas',
      roles:       [
        'Full Stack Developer',
        'Frontend Specialist',
        'React & .NET Developer',
        'Web Automation Expert',
      ],
      description: 'Building modern, scalable web applications for international clients. Based in Dominican Republic, working remotely worldwide.',
      cta: {
        projects: 'View Projects',
        cv:       'Download CV',
        contact:  "Let's Talk",
      },
      badge: 'Available for remote work',
    },
    about: {
      title:    'About Me',
      subtitle: 'Passionate about building digital experiences',
      bio: [
        "I'm a Full Stack Developer from the Dominican Republic with over 1 year of professional experience building modern web applications at DevArts. I completed an intensive 1-year Full Stack bootcamp at Alterna Academy and have been applying those skills in real client projects ever since.",
        'I combine solid technical expertise with strong communication skills in English (B2), having worked in international client-facing environments in call centers and sales. This gives me a unique edge collaborating with remote teams across borders.',
        'My approach: clean code, modern design, and delivering real business value — on time.',
      ],
      highlights: [
        { label: '1+',  description: 'Years of Experience' },
        { label: '3+',  description: 'Projects Completed' },
        { label: 'B2',  description: 'English Level' },
        { label: '8+',  description: 'Technologies' },
      ],
    },
    skills: {
      title:    'Tech Stack',
      subtitle: 'Technologies I build with',
      categories: {
        frontend: 'Frontend',
        backend:  'Backend & Database',
        tools:    'Tools & Automation',
      },
    },
    experience: {
      title:    'Experience',
      subtitle: 'My professional journey',
      items: [
        {
          company:      'DevArts',
          role:         'Full Stack Developer',
          period:       '2023 – Present',
          description:  'Building full-stack web applications for clients across multiple industries. Collaborated on SimplyFund, Gae, and Toma using React, Angular, Vue, .NET and PostgreSQL.',
          technologies: ['React', 'Angular', 'Vue', '.NET', 'PostgreSQL'],
        },
        {
          company:      'Freelance',
          role:         'Independent Developer',
          period:       '2023 – Present',
          description:  'Developing custom websites, landing pages, and automations for small businesses and entrepreneurs. Full client management, end-to-end delivery.',
          technologies: ['React', 'Vue', 'Ionic', 'n8n', 'APIs'],
        },
        {
          company:      'Alterna Academy',
          role:         'Full Stack Bootcamp Graduate',
          period:       '2022 – 2023',
          description:  'Completed an intensive 1-year Full Stack bootcamp covering React, Node.js, databases, REST APIs, and professional development practices.',
          technologies: ['JavaScript', 'React', 'Node.js', 'HTML/CSS', 'SQL'],
        },
        {
          company:      'Call Center & Sales',
          role:         'Customer Service Representative',
          period:       '2020 – 2022',
          description:  'Handled international client communications in English, technical troubleshooting, and sales. Built strong communication and problem-solving skills in high-pressure environments.',
          technologies: ['English B2', 'Technical Support', 'Sales', 'CRM'],
        },
      ],
    },
    projects: {
      title:    'Projects',
      subtitle: 'Some of my recent work',
      items: [
        {
          name:         'SimplyFund',
          tagline:      'Motor Credit Management System',
          description:  'Web platform built with Angular 15 + AdminLTE to manage motor credit requests end-to-end: vehicle inspection, document checklist, approval flow, disbursement, and automatic contract generation.',
          technologies: ['Angular 15', 'AdminLTE', 'REST API', 'PostgreSQL'],
          category:     'Fintech · Web App',
          demoUrl:      null,
          githubUrl:    null,
        },
        {
          name:         'Gae',
          tagline:      'Electronic Invoicing System',
          description:  'Electronic invoicing platform built with Angular that handles the full billing cycle — invoice creation, tax compliance, client management, and reporting — for businesses in the Dominican Republic.',
          technologies: ['Angular', 'REST API', 'PostgreSQL'],
          category:     'SaaS · Web App',
          demoUrl:      null,
          githubUrl:    null,
        },
        {
          name:         'Toma',
          tagline:      'Mobile Loan & Credit App',
          description:  'Cross-platform mobile app (Angular 17 + Ionic 8 + Capacitor 7) for the Dominican Republic. Users register, apply for a loan, and go through a pre-approval flow that includes a vehicle photo-inspection as collateral. Covers the full loan lifecycle: application → disbursement, payment history, and client profile.',
          technologies: ['Angular 17', 'Ionic 8', 'Capacitor 7', 'REST API'],
          category:     'Fintech · Mobile',
          demoUrl:      null,
          githubUrl:    null,
        },
      ],
    },
    services: {
      title:    'Services',
      subtitle: 'What I can build for you',
      items: [
        {
          icon:        'FiLayout',
          title:       'Landing Pages',
          description: 'High-converting, visually stunning landing pages that capture attention and drive action. Optimized for performance and SEO.',
          features:    ['Responsive Design', 'SEO Optimized', 'Fast Loading', 'CTA Focused'],
        },
        {
          icon:        'FiGlobe',
          title:       'Business Websites',
          description: 'Complete professional websites that establish credibility, attract clients, and generate leads for your business.',
          features:    ['Custom Design', 'CMS Ready', 'Contact Forms', 'Analytics'],
        },
        {
          icon:        'FiCode',
          title:       'Full Stack Development',
          description: 'End-to-end web application development — from database design to polished frontend — built with modern, scalable technologies.',
          features:    ['React / Vue / Angular', '.NET Backend', 'PostgreSQL', 'REST APIs'],
        },
        {
          icon:        'FiZap',
          title:       'n8n Automation',
          description: 'Automate repetitive business workflows with n8n — saving hours every week and reducing human error across your operations.',
          features:    ['Workflow Automation', 'API Integrations', 'Data Pipelines', 'Webhooks'],
        },
      ],
    },
    testimonials: {
      title:    'Testimonials',
      subtitle: 'What clients say about working with me',
      items: [
        {
          name:   'Carlos Méndez',
          role:   'CEO, StartupDom',
          text:   "Luis delivered our landing page in record time with exceptional quality. His attention to detail and communication throughout the project were outstanding. Highly recommend!",
          avatar: 'CM',
          stars:  5,
        },
        {
          name:   'Sarah Johnson',
          role:   'Product Manager, TechFlow',
          text:   "Working with Luis was a fantastic experience. He understood our requirements perfectly and delivered a clean, modern web app that exceeded our expectations.",
          avatar: 'SJ',
          stars:  5,
        },
        {
          name:   'Miguel Torres',
          role:   'Founder, DigitalRD',
          text:   "Luis built our entire platform from scratch. His full-stack skills and problem-solving are impressive. Delivered on time and within budget — exactly what we needed.",
          avatar: 'MT',
          stars:  5,
        },
        {
          name:   'Amanda Clark',
          role:   'Marketing Director, GrowthCo',
          text:   "The n8n automation workflows Luis set up save us hours every week. Professional, reliable, and always responsive. I'll definitely work with him again.",
          avatar: 'AC',
          stars:  5,
        },
      ],
    },
    contact: {
      title:        "Let's Work Together",
      subtitle:     'Ready to build something great?',
      description:  "I'm available for freelance projects, remote positions, and long-term collaborations. Let's discuss how I can bring your vision to life.",
      availability: 'Available for remote work worldwide',
      location:     'Santo Domingo, Dominican Republic',
      form: {
        name:        'Your Name',
        email:       'Your Email',
        message:     'Your Message',
        send:        'Send Message',
        placeholder: {
          name:    'John Doe',
          email:   'john@example.com',
          message: "Hi Luis, I'd love to discuss a project...",
        },
      },
    },
  },

  es: {
    nav: {
      about:      'Sobre mí',
      skills:     'Habilidades',
      experience: 'Experiencia',
      projects:   'Proyectos',
      services:   'Servicios',
      contact:    'Contacto',
      downloadCV: 'Descargar CV',
    },
    hero: {
      greeting:    'Hola, soy',
      name:        'Luis Vargas',
      roles:       [
        'Full Stack Developer',
        'Especialista Frontend',
        'Desarrollador React & .NET',
        'Experto en Automatización',
      ],
      description: 'Desarrollo aplicaciones web modernas y escalables para clientes internacionales. Basado en República Dominicana, trabajando de forma remota en todo el mundo.',
      cta: {
        projects: 'Ver Proyectos',
        cv:       'Descargar CV',
        contact:  'Hablemos',
      },
      badge: 'Disponible para trabajo remoto',
    },
    about: {
      title:    'Sobre Mí',
      subtitle: 'Apasionado por crear experiencias digitales',
      bio: [
        'Soy un Full Stack Developer de República Dominicana con más de 1 año de experiencia profesional construyendo aplicaciones web modernas en DevArts. Completé un intensivo bootcamp Full Stack de 1 año en Alterna Academy y desde entonces he aplicado esos conocimientos en proyectos reales para clientes.',
        'Combino experiencia técnica sólida con fuertes habilidades de comunicación en inglés (nivel B2), habiendo trabajado en entornos internacionales de atención al cliente en call centers y ventas. Esto me da una ventaja única para colaborar con equipos remotos a nivel global.',
        'Mi enfoque: código limpio, diseño moderno y entrega de valor real al negocio — a tiempo.',
      ],
      highlights: [
        { label: '1+',  description: 'Años de Experiencia' },
        { label: '3+',  description: 'Proyectos Completados' },
        { label: 'B2',  description: 'Nivel de Inglés' },
        { label: '8+',  description: 'Tecnologías' },
      ],
    },
    skills: {
      title:    'Stack Tecnológico',
      subtitle: 'Tecnologías con las que trabajo',
      categories: {
        frontend: 'Frontend',
        backend:  'Backend y Base de Datos',
        tools:    'Herramientas y Automatización',
      },
    },
    experience: {
      title:    'Experiencia',
      subtitle: 'Mi trayectoria profesional',
      items: [
        {
          company:      'DevArts',
          role:         'Full Stack Developer',
          period:       '2023 – Presente',
          description:  'Construcción de aplicaciones web full-stack para clientes de diversas industrias. Colaboré en SimplyFund, Gae y Toma usando React, Angular, Vue, .NET y PostgreSQL.',
          technologies: ['React', 'Angular', 'Vue', '.NET', 'PostgreSQL'],
        },
        {
          company:      'Freelance',
          role:         'Desarrollador Independiente',
          period:       '2023 – Presente',
          description:  'Desarrollo de sitios web personalizados, landing pages y automatizaciones para pequeñas empresas y emprendedores. Gestión completa de clientes, entrega de extremo a extremo.',
          technologies: ['React', 'Vue', 'Ionic', 'n8n', 'APIs'],
        },
        {
          company:      'Alterna Academy',
          role:         'Egresado Bootcamp Full Stack',
          period:       '2022 – 2023',
          description:  'Completé un intensivo bootcamp Full Stack de 1 año que abarcó React, Node.js, bases de datos, APIs REST y prácticas de desarrollo profesional.',
          technologies: ['JavaScript', 'React', 'Node.js', 'HTML/CSS', 'SQL'],
        },
        {
          company:      'Call Center y Ventas',
          role:         'Representante de Atención al Cliente',
          period:       '2020 – 2022',
          description:  'Atendí comunicaciones internacionales en inglés, soporte técnico y ventas. Desarrollé sólidas habilidades de comunicación y resolución de problemas en entornos de alta presión.',
          technologies: ['Inglés B2', 'Soporte Técnico', 'Ventas', 'CRM'],
        },
      ],
    },
    projects: {
      title:    'Proyectos',
      subtitle: 'Algunos de mis trabajos recientes',
      items: [
        {
          name:         'SimplyFund',
          tagline:      'Sistema de Gestión de Crédito Motor',
          description:  'Plataforma web construida con Angular 15 + AdminLTE para gestionar solicitudes de crédito motor de extremo a extremo: inspección vehicular, checklist documental, flujo de aprobación, desembolso y generación automática de contratos.',
          technologies: ['Angular 15', 'AdminLTE', 'REST API', 'PostgreSQL'],
          category:     'Fintech · Web App',
          demoUrl:      null,
          githubUrl:    null,
        },
        {
          name:         'Gae',
          tagline:      'Facturador Electrónico',
          description:  'Plataforma de facturación electrónica construida con Angular que gestiona el ciclo completo de facturación: creación de facturas, cumplimiento fiscal, gestión de clientes y reportería para empresas en República Dominicana.',
          technologies: ['Angular', 'REST API', 'PostgreSQL'],
          category:     'SaaS · Web App',
          demoUrl:      null,
          githubUrl:    null,
        },
        {
          name:         'Toma',
          tagline:      'App Móvil de Préstamos y Créditos',
          description:  'Aplicación móvil multiplataforma (Angular 17 + Ionic 8 + Capacitor 7) para República Dominicana. Los usuarios se registran, solicitan un préstamo y pasan por un flujo de pre-aprobación con foto-inspección vehicular como garantía. Cubre el ciclo completo: solicitud → desembolso, historial de pagos y perfil del cliente.',
          technologies: ['Angular 17', 'Ionic 8', 'Capacitor 7', 'REST API'],
          category:     'Fintech · Mobile',
          demoUrl:      null,
          githubUrl:    null,
        },
      ],
    },
    services: {
      title:    'Servicios',
      subtitle: 'Lo que puedo construir para ti',
      items: [
        {
          icon:        'FiLayout',
          title:       'Landing Pages',
          description: 'Landing pages visualmente impactantes y de alta conversión que capturan la atención y generan acción. Optimizadas para rendimiento y SEO.',
          features:    ['Diseño Responsive', 'SEO Optimizado', 'Carga Rápida', 'Orientado a CTA'],
        },
        {
          icon:        'FiGlobe',
          title:       'Sitios para Negocios',
          description: 'Sitios web profesionales completos que establecen credibilidad, atraen clientes y generan leads para tu negocio.',
          features:    ['Diseño Personalizado', 'CMS Listo', 'Formularios de Contacto', 'Analytics'],
        },
        {
          icon:        'FiCode',
          title:       'Desarrollo Full Stack',
          description: 'Desarrollo de aplicaciones web de extremo a extremo — desde la base de datos hasta el frontend terminado — con tecnologías modernas y escalables.',
          features:    ['React / Vue / Angular', 'Backend .NET', 'PostgreSQL', 'APIs REST'],
        },
        {
          icon:        'FiZap',
          title:       'Automatización n8n',
          description: 'Automatiza flujos de trabajo repetitivos con n8n — ahorrando horas cada semana y reduciendo errores humanos en todas tus operaciones.',
          features:    ['Automatización de Flujos', 'Integraciones API', 'Pipelines de Datos', 'Webhooks'],
        },
      ],
    },
    testimonials: {
      title:    'Testimonios',
      subtitle: 'Lo que dicen los clientes sobre trabajar conmigo',
      items: [
        {
          name:   'Carlos Méndez',
          role:   'CEO, StartupDom',
          text:   '¡Luis entregó nuestra landing page en tiempo récord con una calidad excepcional! Su atención al detalle y comunicación durante todo el proyecto fueron sobresalientes. ¡Altamente recomendado!',
          avatar: 'CM',
          stars:  5,
        },
        {
          name:   'Sarah Johnson',
          role:   'Product Manager, TechFlow',
          text:   'Trabajar con Luis fue una experiencia fantástica. Entendió nuestros requisitos perfectamente y entregó una aplicación web limpia y moderna que superó nuestras expectativas.',
          avatar: 'SJ',
          stars:  5,
        },
        {
          name:   'Miguel Torres',
          role:   'Fundador, DigitalRD',
          text:   'Luis construyó toda nuestra plataforma desde cero. Sus habilidades full-stack y capacidad de resolución de problemas son impresionantes. Entregado a tiempo y dentro del presupuesto.',
          avatar: 'MT',
          stars:  5,
        },
        {
          name:   'Amanda Clark',
          role:   'Directora de Marketing, GrowthCo',
          text:   'Los flujos de automatización con n8n que Luis configuró nos ahorran horas cada semana. Profesional, confiable y siempre receptivo. Definitivamente volveré a trabajar con él.',
          avatar: 'AC',
          stars:  5,
        },
      ],
    },
    contact: {
      title:        'Trabajemos Juntos',
      subtitle:     '¿Listo para construir algo increíble?',
      description:  'Estoy disponible para proyectos freelance, posiciones remotas y colaboraciones a largo plazo. Hablemos sobre cómo puedo hacer realidad tu visión.',
      availability: 'Disponible para trabajo remoto en todo el mundo',
      location:     'Santo Domingo, República Dominicana',
      form: {
        name:        'Tu Nombre',
        email:       'Tu Correo',
        message:     'Tu Mensaje',
        send:        'Enviar Mensaje',
        placeholder: {
          name:    'Juan Pérez',
          email:   'juan@ejemplo.com',
          message: 'Hola Luis, me gustaría hablar sobre un proyecto...',
        },
      },
    },
  },
}
