
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Download,
  Code2,
  Cloud,
  BrainCircuit,
  Server,
  Menu,
  X,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { useState, useEffect } from "react";

const skillSwapScreenshots = [
  { src: "/screenshots/01-inicio.png", title: "Página de inicio" },
  { src: "/screenshots/02-registro.png", title: "Registro de usuarios" },
  { src: "/screenshots/03-login.png", title: "Inicio de sesión" },
  { src: "/screenshots/04-matches.png", title: "Sistema de matches" },
  { src: "/screenshots/05-match-mutuo.png", title: "Match mutuo" },
  { src: "/screenshots/06-mi-perfil.png", title: "Mi perfil" },
  { src: "/screenshots/07-comunidad.png", title: "Comunidad" },
  { src: "/screenshots/08-perfil-usuario.png", title: "Perfil de usuario" },
  { src: "/screenshots/09-mensajes.png", title: "Mensajes" },
  { src: "/screenshots/10-chat-general.png", title: "Chat general" }
];

const projects = [
  {
    number: "01",
    name: "SkillSwap",
    type: "Full-stack application",
    description:
      "Plataforma full stack para conectar personas e intercambiar habilidades, con comunicación en tiempo real y autenticación.",
    stack: [
      "Java 21",
      "Spring Boot",
      "React",
      "Flutter",
      "PostgreSQL",
      "WebSockets",
      "JWT"
    ],
    focus: "Desarrollo de producto",
    url: "https://github.com/rafamorenoo/tfg"
  },
  {
    number: "02",
    name: "LinkTrack",
    type: "Cloud & DevOps",
    description:
      "Acortador de URLs con infraestructura para AWS definida con Terraform y flujo de despliegue en GitHub Actions.",
    stack: [
      "AWS ECS Fargate",
      "RDS",
      "Redis",
      "SQS",
      "Terraform",
      "GitHub Actions"
    ],
    focus: "Infraestructura cloud",
    url: "https://github.com/rafamorenoo/linktrack"
  },
  {
    number: "03",
    name: "Agente conversacional de IA",
    type: "AI engineering",
    description:
      "Agente conversacional desarrollado desde cero hasta producción, con captura de clientes potenciales y monitorización.",
    stack: [
      "Python",
      "FastAPI",
      "Groq / LLaMA",
      "Render",
      "Resend",
      "UptimeRobot"
    ],
    focus: "IA aplicada"
  },
  {
    number: "04",
    name: "Plugin WordPress con IA",
    type: "Plugin & integrations",
    description:
      "Plugin de WordPress con chatbot multiproveedor y lectura de documentos PDF, sin depender de un servidor externo.",
    stack: [
      "WordPress",
      "PHP",
      "Claude",
      "OpenAI",
      "Groq",
      "Ollama"
    ],
    focus: "Integración de IA"
  }
];

const experience = [
  {
    role: "Prácticas de Desarrollo de Aplicaciones Multiplataforma",
    company: "CleverByte",
    date: "Mar — May 2026",
    place: "Córdoba",
    details: [
      "Desarrollo de un agente conversacional de IA desde cero hasta producción.",
      "Creación de un plugin WordPress con chatbot multiproveedor y lectura de PDF.",
      "Páginas para varias empresas y cambios en unas 10 webs de clientes.",
      "Configuración de CORS, dominios, seguridad y migraciones de WordPress.",
      "Automatización de instalaciones empresariales con PowerShell.",
      "Personalización de tiendas PrestaShop y resolución de incidencias en Plesk."
    ]
  },
  {
    role: "Prácticas de Desarrollo de Aplicaciones Multiplataforma",
    company: "Evernes",
    date: "Feb — Mar 2025",
    place: "Córdoba",
    details: [
      "Creación de una tienda online con WordPress, Divi y WooCommerce."
    ]
  },
  {
    role: "Prácticas de Sistemas Microinformáticos y Redes",
    company: "Diputación de Córdoba",
    date: "Mar — Jun 2024",
    place: "Córdoba",
    details: [
      "Administración de WordPress, Meta Business Suite y Microsoft Office."
    ]
  }
];

const skillGroups = [
  {
    icon: Code2,
    title: "Desarrollo",
    items:
      "Java 21, Spring Boot, Hibernate, JUnit, Python, FastAPI, REST API, React, Flutter, JavaFX, HTML, CSS"
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    items:
      "AWS (ECS Fargate, RDS, SQS), Docker, Docker Compose, Terraform, GitHub Actions, Git"
  },
  {
    icon: BrainCircuit,
    title: "IA & CMS",
    items:
      "Claude, OpenAI, Groq, Ollama, WordPress, WooCommerce, PrestaShop"
  },
  {
    icon: Server,
    title: "Sistemas & redes",
    items:
      "Windows Server, Active Directory, Linux, VMware, VirtualBox, Bash, PowerShell, TCP/IP, DNS, VLAN, VPN"
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedScreenshot, setSelectedScreenshot] = useState<number | null>(null);

  const closeMenu = () => setMenuOpen(false);

  const closeLightbox = () => setSelectedScreenshot(null);

  const showPrevious = () => {
    setSelectedScreenshot((current) =>
      current === null
        ? null
        : (current - 1 + skillSwapScreenshots.length) %
          skillSwapScreenshots.length
    );
  };

  const showNext = () => {
    setSelectedScreenshot((current) =>
      current === null
        ? null
        : (current + 1) % skillSwapScreenshots.length
    );
  };

  useEffect(() => {
    if (selectedScreenshot === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedScreenshot]);

  return (
    <main>
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#inicio" onClick={closeMenu}>
            RM<span>.</span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menú"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {[
              ["Sobre mí", "#sobre-mi"],
              ["Proyectos", "#proyectos"],
              ["Experiencia", "#experiencia"],
              ["Contacto", "#contacto"]
            ].map(([label, href]) => (
              <a key={href} href={href} onClick={closeMenu}>
                {label}
              </a>
            ))}

            <a
              className="nav-cta"
              href="mailto:rafamorenoo2004@gmail.com"
            >
              Hablemos <ArrowUpRight size={15} />
            </a>
          </div>
        </nav>
      </header>

      <section className="hero container" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" />
            PROGRAMADOR JUNIOR · DISPONIBILIDAD INMEDIATA
          </div>

          <h1>
            Construyo soluciones.
            <br />
            <span>Aprendo rápido.</span>
          </h1>

          <p className="hero-lead">
            Soy Rafa Moreno, estudiante de Ingeniería Informática y
            desarrollador con interés en software, cloud, DevOps,
            inteligencia artificial y sistemas.
          </p>

          <div className="hero-actions">
            <a className="button button-dark" href="#proyectos">
              Ver proyectos <ArrowUpRight size={17} />
            </a>

            <a
              className="button button-light"
              href="/CV_Rafa_Moreno_Web.pdf"
              download
            >
              Descargar CV <Download size={17} />
            </a>

            <a
              className="button button-light"
              href="mailto:rafamorenoo2004@gmail.com"
            >
              Contactar <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="hero-meta">
            <span>
              <MapPin size={15} /> Córdoba, España
            </span>
            <span>Java · Python · Desarrollo web</span>
          </div>
        </div>

        <div className="hero-card">
          <div className="card-top">
            <span>PERFIL PROFESIONAL</span>
            <span>01 / 04</span>
          </div>

          <img
            src="/rafa.jpg"
            alt="Rafa Moreno"
            style={{
              width: "220px",
              height: "260px",
              objectFit: "cover",
              objectPosition: "center",
              borderRadius: "14px"
            }}
          />

          <div className="card-bottom">
            <strong>Software · Cloud · IT</strong>
            <span>Curiosidad técnica, mentalidad práctica.</span>
          </div>

          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
        </div>
      </section>

      <section className="ticker">
        <div className="ticker-inner">
          SOFTWARE DEVELOPMENT <i>✳</i> CLOUD & DEVOPS <i>✳</i>{" "}
          ARTIFICIAL INTELLIGENCE <i>✳</i> SYSTEMS & NETWORKS <i>✳</i>
        </div>
      </section>

      <section className="section container about" id="sobre-mi">
        <div className="section-kicker">01 — SOBRE MÍ</div>

        <div className="about-content">
          <h2>
            Un perfil técnico <span>versátil</span>, con ganas de aportar
            desde el primer día.
          </h2>

          <div className="about-text">
            <p>
              Estoy formándome en Ingeniería Informática y cuento con el
              título de Técnico Superior en Desarrollo de Aplicaciones
              Multiplataforma. He trabajado en proyectos de desarrollo,
              inteligencia artificial, WordPress, e-commerce y
              automatización.
            </p>

            <p>
              Me interesa incorporarme a un equipo donde pueda aprender,
              asumir responsabilidades y contribuir en proyectos reales,
              ya sea en desarrollo, cloud, DevOps, IA o sistemas.
            </p>

            <div className="facts">
              <div>
                <strong>8,38</strong>
                <span>Nota media DAM</span>
              </div>
              <div>
                <strong>8,7</strong>
                <span>SMR · Premio al mejor expediente</span>
              </div>
              <div>
                <strong>B2 / C1</strong>
                <span>Inglés · Cambridge / Aptis</span>
              </div>
              <div>
                <strong>AWS</strong>
                <span>Formación SAA-C03</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section projects-section" id="proyectos">
        <div className="container">
          <div className="section-kicker">
            02 — PROYECTOS SELECCIONADOS
          </div>

          <div className="section-heading">
            <h2>
              Trabajo práctico.
              <br />
              <span>Tecnología real.</span>
            </h2>
            <p>
              Una selección de proyectos y desarrollos en los que he
              aplicado distintas tecnologías.
            </p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project" key={project.number}>
                <div className="project-number">{project.number}</div>

                <div className="project-main">
                  <div className="project-type">{project.type}</div>

                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                  {project.name === "SkillSwap" && (
                    <div className="skillswap-gallery">
                      <div className="skillswap-gallery-heading">
                        <span>EXPLORA EL PROYECTO</span>
                        <span>10 CAPTURAS</span>
                      </div>

                      <button
                        className="skillswap-featured"
                        onClick={() => setSelectedScreenshot(0)}
                        aria-label="Ampliar página de inicio de SkillSwap"
                      >
                        <img
                          src={skillSwapScreenshots[0].src}
                          alt="Página de inicio de SkillSwap"
                        />
                        <span className="skillswap-image-overlay">
                          Ver aplicación <ArrowUpRight size={18} />
                        </span>
                      </button>

                      <div className="skillswap-thumbnails">
                        {skillSwapScreenshots.slice(1).map((shot, index) => (
                          <button
                            key={shot.src}
                            className="skillswap-thumbnail"
                            onClick={() => setSelectedScreenshot(index + 1)}
                            aria-label={`Ampliar ${shot.title}`}
                          >
                            <img src={shot.src} alt={shot.title} loading="lazy" />
                            <span>{shot.title}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="tags">
                    {project.stack.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="project-focus">
                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {project.focus} <ArrowUpRight size={17} />
                    </a>
                  ) : (
                    project.focus
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section container experience" id="experiencia">
        <div className="section-kicker">03 — EXPERIENCIA</div>

        <div className="section-heading">
          <h2>
            Experiencia y
            <br />
            <span>formación práctica.</span>
          </h2>
          <p>
            Aprendizaje aplicado en entornos profesionales y proyectos
            técnicos.
          </p>
        </div>

        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={item.company}>
              <div className="timeline-date">
                {item.date}
                <span>{item.place}</span>
              </div>

              <div className="timeline-body">
                <h3>{item.role}</h3>
                <div className="company">{item.company}</div>
                <ul>
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section skills-section">
        <div className="container">
          <div className="section-kicker">04 — TECNOLOGÍAS</div>

          <div className="section-heading">
            <h2>
              Herramientas que
              <br />
              <span>utilizo y conozco.</span>
            </h2>
            <p>
              Conocimientos desarrollados durante mi formación, prácticas
              y proyectos.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map(({ icon: Icon, title, items }) => (
              <article className="skill-card" key={title}>
                <Icon size={22} />
                <h3>{title}</h3>
                <p>{items}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section container education">
        <div className="section-kicker">05 — FORMACIÓN</div>

        <div className="education-grid">
          <div>
            <h2>
              Formación
              <br />
              <span>académica.</span>
            </h2>
            <p>Una base técnica que sigo ampliando.</p>
          </div>

          <div className="education-list">
            <div>
              <span>2026 — ACTUALIDAD</span>
              <strong>Grado en Ingeniería Informática</strong>
              <small>UNED</small>
            </div>

            <div>
              <span>2024 — 2026</span>
              <strong>
                Grado Superior en Desarrollo de Aplicaciones
                Multiplataforma
              </strong>
              <small>CES Lope de Vega · Nota media 8,38</small>
            </div>

            <div>
              <span>2022 — 2024</span>
              <strong>
                Grado Medio en Sistemas Microinformáticos y Redes
              </strong>
              <small>
                CES Lope de Vega · Nota 8,7 · Premio al mejor expediente
              </small>
            </div>

            <div>
              <span>FORMACIÓN</span>
              <strong>AWS Solutions Architect Associate SAA-C03</strong>
              <small>Curso de preparación · Udemy</small>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer" id="contacto">
        <div className="container">
          <div className="section-kicker">06 — CONTACTO</div>

          <h2>
            ¿Hablamos de
            <br />
            <span>la próxima oportunidad?</span>
          </h2>

          <p>
            Estoy abierto a oportunidades junior y a seguir creciendo
            en el sector tecnológico.
          </p>

          <a
            className="button button-white"
            href="mailto:rafamorenoo2004@gmail.com"
          >
            Escríbeme <ArrowUpRight size={17} />
          </a>

          <div className="footer-bottom">
            <strong>
              Rafa Moreno<span>.</span>
            </strong>

            <div className="socials">
              <a
                href="mailto:rafamorenoo2004@gmail.com"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
              <a
                href="https://linkedin.com/in/rafa-moreno-5b44b4307"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://github.com/rafamorenoo"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
            </div>

            <span>
              © {new Date().getFullYear()} Rafa Moreno · Córdoba, España
            </span>
          </div>
        </div>
      </footer>

      {selectedScreenshot !== null && (
        <div
          className="skillswap-lightbox"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Galería de capturas de SkillSwap"
        >
          <button
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Cerrar galería"
          >
            <X size={26} />
          </button>

          <button
            className="lightbox-arrow lightbox-prev"
            onClick={(event) => {
              event.stopPropagation();
              showPrevious();
            }}
            aria-label="Imagen anterior"
          >
            <ChevronLeft size={30} />
          </button>

          <div
            className="lightbox-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={skillSwapScreenshots[selectedScreenshot].src}
              alt={skillSwapScreenshots[selectedScreenshot].title}
            />

            <div className="lightbox-caption">
              <span>
                {skillSwapScreenshots[selectedScreenshot].title}
              </span>
              <span>
                {selectedScreenshot + 1} / {skillSwapScreenshots.length}
              </span>
            </div>
          </div>

          <button
            className="lightbox-arrow lightbox-next"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Imagen siguiente"
          >
            <ChevronRight size={30} />
          </button>
        </div>
      )}
    </main>
  );
}

export default App;
