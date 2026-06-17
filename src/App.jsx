import React from "react";
import "./App.css";

function App() {
  return (
    <div className="app-wrapper">
      <div className="container">
        {/* --- NAVBAR --- */}
        <nav className="navbar">
          <div className="logo">
            arthur<span>.dev</span>
          </div>
          <div className="nav-links">
            <a href="#about">Sobre</a>
            <a href="#projects">Projetos</a>
            <a href="#contact">Contato</a>
          </div>
        </nav>

        {/* --- HERO SECTION --- */}
        <main>
          <section className="hero">
            <div className="badge">🚀 Disponível para novas oportunidades</div>
            <h1>
              Construindo experiências <br />
              <span className="text-gradient">digitais incríveis.</span>
            </h1>
            <p>
              Sou um Desenvolvedor Front-end apaixonado por criar interfaces
              bonitas, acessíveis e de alta performance. Transformo ideias
              complexas em código elegante.
            </p>
            <a href="#projects" className="cta-button">
              Ver meus projetos
            </a>
          </section>

          {/* --- SOBRE MIM --- */}
          <section id="about">
            <h2 className="section-title">Sobre mim</h2>
            <div className="about-grid">
              <div className="about-text">
                <p>
                  Olá! Meu nome é Arthur Risso. Sou fascinado pela intersecção
                  entre design e engenharia. Meu objetivo é construir aplicações
                  que não apenas funcionem perfeitamente por baixo dos panos,
                  mas que também proporcionem uma experiência visual
                  inesquecível para o usuário.
                </p>
                <br />
                <p>
                  Quando não estou codando, você provavelmente me encontrará
                  explorando novas tecnologias ou aprimorando minhas habilidades
                  em UI/UX.
                </p>
              </div>
              <div className="skills-container">
                {/* Você pode adicionar ou remover tecnologias aqui */}
                <span className="skill-tag">React.js</span>
                <span className="skill-tag">JavaScript (ES6+)</span>
                <span className="skill-tag">TypeScript</span>
                <span className="skill-tag">HTML5 & CSS3</span>
                <span className="skill-tag">Tailwind CSS</span>
                <span className="skill-tag">Git & GitHub</span>
                <span className="skill-tag">Figma</span>
              </div>
            </div>
          </section>

          {/* --- PROJETOS --- */}
          <section id="projects">
            <h2 className="section-title">Projetos em destaque</h2>
            <div className="projects-grid">
              {/* Card Receitalhada */}
              <div className="project-card">
                <div className="project-icon">🍳</div>
                <h3>Receitalhada</h3>
                <p>
                  Uma rede social gastronômica focada no compartilhamento de
                  receitas culinárias. A plataforma permite que os usuários
                  publiquem, descubram e interajam com pratos criados pela
                  comunidade, promovendo uma experiência totalmente
                  colaborativa.
                </p>
                <div className="project-links">
                  <a
                    href="https://github.com/arthur-risso/receitalhada"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver repositório ↗
                  </a>
                </div>
              </div>

              {/* Card Maets */}
              <div className="project-card">
                <div className="project-icon">🎮</div>
                <h3>Maets</h3>
                <p>
                  Plataforma mobile de e-commerce voltada para o universo gamer.
                  O aplicativo funciona como uma loja digital interativa,
                  oferecendo um catálogo variado de jogos e uma jornada de
                  compra otimizada para dispositivos móveis.
                </p>
                <div className="project-links">
                  <a
                    href="https://github.com/arthur-risso/maets"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver repositório ↗
                  </a>
                </div>
              </div>

              {/* Card Stagers */}
              <div className="project-card">
                <div className="project-icon">💼</div>
                <h3>Stagers</h3>
                <p>
                  Aplicação web dedicada à conexão entre talentos em início de
                  carreira e o mercado de trabalho. O sistema facilita a busca e
                  a aplicação direta em vagas de estágio e oportunidades
                  disponibilizadas por empresas parceiras.
                </p>
                <div className="project-links">
                  <a
                    href="https://github.com/arthur-risso/stagers"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver repositório ↗
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* --- FOOTER / CONTATO --- */}
        <footer id="contact" className="footer">
          <h2 className="section-title" style={{ justifyContent: "center" }}>
            Vamos conversar?
          </h2>
          <p style={{ marginBottom: "20px" }}>
            Estou sempre aberto a discutir novos projetos, ideias criativas ou
            oportunidades de trabalho.
          </p>
          <a
            href="mailto:arthur.rprodovalho@gmail.com"
            className="cta-button"
            style={{ marginBottom: "40px" }}
          >
            Me mande um e-mail
          </a>
          <p>
            Projetado e desenvolvido por <strong>Arthur Risso</strong> &copy;{" "}
            {new Date().getFullYear()}
          </p>
          <p style={{ marginTop: "10px" }}>
            <a
              href="https://github.com/arthur-risso"
              target="_blank"
              rel="noreferrer"
              style={{
                color: "var(--text-muted)",
                textDecoration: "none",
                marginRight: "15px",
              }}
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/arthur-risso"
              target="_blank"
              rel="noreferrer"
              style={{ color: "var(--text-muted)", textDecoration: "none" }}
            >
              LinkedIn
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
