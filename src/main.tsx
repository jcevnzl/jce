import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, ChevronLeft, ChevronRight, Menu, X } from "lucide-react";
import "./styles.css";

const partners = [
  {
    name: "TP-Link",
    image: "/jce/images/tplink.png",
    note: "Conectividad para organizaciones",
  },
  {
    name: "Microsoft",
    image: "/jce/images/microsoft.png",
    note: "Productividad y software empresarial",
  },
  {
    name: "HP",
    image: "/jce/images/hp.png",
    note: "Tecnología para cada espacio de trabajo",
  },
  {
    name: "Cisco",
    image: "/jce/images/cisco.png",
    note: "Infraestructura y redes",
  },
];

function App() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const id = window.setInterval(
      () => setActive((i) => (i + 1) % partners.length),
      4200,
    );
    return () => window.clearInterval(id);
  }, []);
  const move = (delta: number) =>
    setActive((active + delta + partners.length) % partners.length);
  return (
    <>
      <header className="nav">
        <a className="brand" href="#inicio">
          <img src="/jce/images/logo.jpg" alt="JC Electrónicos" />
        </a>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "nav-links is-open" : "nav-links"}>
          <a href="#soluciones" onClick={() => setOpen(false)}>
            Soluciones
          </a>
          <a href="#servicios" onClick={() => setOpen(false)}>
            Servicios
          </a>
          <a href="#ingenieria" onClick={() => setOpen(false)}>
            Ingeniería
          </a>
          <a href="#nosotros" onClick={() => setOpen(false)}>
            Nosotros
          </a>
          <a
            className="nav-cta"
            href="#contacto"
            onClick={() => setOpen(false)}
          >
            Solicitar asesoría <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>
      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="kicker">
              Más de 40 años conectando negocios con tecnología
            </p>
            <h1>La tecnología debe trabajar para tu negocio.</h1>
            <p className="hero-text">
              Conectamos experiencia, tecnología e ingeniería para desarrollar
              soluciones que ayudan a las empresas a trabajar mejor.
            </p>
            <div className="actions">
              <a className="button primary" href="#soluciones">
                Explorar soluciones <ArrowUpRight size={18} />
              </a>
              <a className="text-link" href="#contacto">
                Hablar con un asesor <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <div className="hero-art" aria-label="Ecosistema tecnológico JCE">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="core">
              JCE<span>+</span>
            </div>
            <span className="node node-a">software</span>
            <span className="node node-b">soporte</span>
            <span className="node node-c">ingeniería</span>
          </div>
        </section>
      <section className="a2-section" id="servicios"><div className="a2-copy"><p className="kicker">Software empresarial</p><h2>Con a2 Softway, tu operación encuentra claridad.</h2><p>Hemos trabajado con a2 Softway para acompañar a pequeñas y medianas empresas en la comercialización, implementación, configuración, soporte y asesoría de sus sistemas.</p><a className="button dark" href="#contacto">Conocer a2 Softway <ArrowUpRight size={18} /></a></div><div className="a2-panel"><img src="/jce/images/a2.png" alt="a2 Softway" /><span>Implementación</span><span>Configuración</span><span>Soporte cercano</span></div></section>
        <section className="partners" aria-labelledby="partners-title">
          <div className="partner-intro">
            <p className="kicker">Una red que responde</p>
            <h2 id="partners-title">Aliados para avanzar con confianza.</h2>
            <p>
              Trabajamos con marcas reconocidas para acercar soluciones sólidas
              a cada negocio.
            </p>
            <div className="slider-controls">
              <button onClick={() => move(-1)} aria-label="Aliado anterior">
                <ChevronLeft />
              </button>
              <span>
                {String(active + 1).padStart(2, "0")} <i>/</i>{" "}
                {String(partners.length).padStart(2, "0")}
              </span>
              <button onClick={() => move(1)} aria-label="Siguiente aliado">
                <ChevronRight />
              </button>
            </div>
          </div>
          <div className="partner-stage">
            <div className="partner-card" key={partners[active].name}>
              <img src={partners[active].image} alt={partners[active].name} />
              <div>
                <strong>{partners[active].name}</strong>
                <p>{partners[active].note}</p>
              </div>
            </div>
            <div className="partner-dots">
              {partners.map((p, i) => (
                <button
                  key={p.name}
                  className={i === active ? "dot active" : "dot"}
                  onClick={() => setActive(i)}
                  aria-label={`Ver ${p.name}`}
                />
              ))}
            </div>
          </div>
        </section>
        <section className="solutions" id="soluciones">
          <div className="section-heading">
            <p className="kicker">Lo que hacemos</p>
            <h2>Tecnología para cada etapa de tu negocio.</h2>
          </div>
          <div className="solution-list">
            <article>
              <span>01</span>
              <div>
                <h3>Software empresarial</h3>
                <p>
                  Comercialización, implementación, configuración, soporte y
                  acompañamiento para sistemas que ordenan tu operación.
                </p>
              </div>
              <a href="#contacto" aria-label="Conocer software empresarial">
                <ArrowUpRight />
              </a>
            </article>
            <article>
              <span>02</span>
              <div>
                <h3>Servicios tecnológicos</h3>
                <p>
                  Soporte técnico, infraestructura, redes y asesoría para que tu
                  equipo pueda enfocarse en hacer crecer el negocio.
                </p>
              </div>
              <a href="#contacto" aria-label="Conocer servicios tecnológicos">
                <ArrowUpRight />
              </a>
            </article>
            <article>
              <span>03</span>
              <div>
                <h3>Desarrollo y automatización</h3>
                <p>
                  Soluciones digitales, integraciones y herramientas de gestión
                  pensadas alrededor de tus procesos reales.
                </p>
              </div>
              <a
                href="#contacto"
                aria-label="Conocer desarrollo y automatización"
              >
                <ArrowUpRight />
              </a>
            </article>
          </div>
        </section>
        <section className="feature" id="ingenieria">
          <div className="feature-copy">
            <p className="kicker">JC Advanced Engineering</p>
            <h2>La curiosidad también es parte de nuestra ingeniería.</h2>
            <p>
              Un espacio para investigar, experimentar y convertir ideas en
              tecnología aplicada. Electrónica, hardware, prototipado y
              automatización con una mirada práctica.
            </p>
            <a className="text-link" href="#contacto">
              Conversemos sobre tu proyecto <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="feature-mark">
            <span>JCE</span>
            <b>AE</b>
            <small>
              investigar
              <br />
              prototipar
              <br />
              resolver
            </small>
          </div>
        </section>
        <section className="contact" id="contacto">
          <div>
            <p className="kicker">Hablemos</p>
            <h2>Lo que necesita tu empresa empieza con una conversación.</h2>
          </div>
          <a
            className="button primary"
            href="mailto:contacto@jcelectronicos.com?subject=Solicitud%20de%20asesoría"
          >
            Solicitar asesoría <ArrowUpRight size={18} />
          </a>
        </section>
      </main>
      <footer id="nosotros">
        <div className="footer-brand">
          <img src="/jce/images/logo.jpg" alt="JC Electrónicos" />
          <p>
            Experiencia, tecnología e ingeniería para empresas que quieren
            avanzar.
          </p>
        </div>
        <div>
          <p className="footer-label">Explorar</p>
          <a href="#soluciones">Soluciones</a>
          <a href="#servicios">Servicios</a>
          <a href="#ingenieria">Ingeniería</a>
        </div>
        <div>
          <p className="footer-label">Contacto</p>
          <a href="#contacto">Solicitar asesoría</a>
          <p className="muted">Venezuela</p>
        </div>
        <small>
          © {new Date().getFullYear()} JC Electrónicos. Todos los derechos
          reservados.
        </small>
      </footer>
    </>
  );
}
export default function Root() {
  return (
    <StrictMode>
      <App />
    </StrictMode>
  );
}

createRoot(document.getElementById("root")!).render(<Root />);
