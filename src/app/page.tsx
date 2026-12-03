import Nav from "@/components/Nav"
import HeroPhoto from "@/components/HeroPhoto"
import Projects from "@/components/Projects"
import Process from "@/components/Process"
import Timeline from "@/components/Timeline"
import { ReplayCard, Ask } from "@/components/ContactCard"
import ToTop from "@/components/ToTop"
import Builder from "@/components/Builder"
import WhatsAppChat from "@/components/WhatsAppChat"
import { projects } from "@/data/projects"

const steps = [
  ["Diagnóstico", "Entendo o negócio, o público e o que o site precisa fazer por você."],
  ["Desenho", "Estrutura, textos e identidade visual antes de qualquer código."],
  ["Protótipo", "Uma primeira versão navegável para você aprovar."],
  ["Construção", "Código limpo, rápido e pensado para o celular."],
  ["No ar", "Publico, acompanho e ajusto depois da entrega."],
]
const specs = [
  ["Sites e landing pages", "Next.js · TypeScript"],
  ["Lojas virtuais", "Catálogo · WhatsApp"],
  ["Sistemas e painéis", "Java · Spring · Angular"],
]
const services = ["Sites", "Lojas virtuais", "Landing pages", "Sistemas", "Painéis", "Integrações"]
const contacts = [
  ["E-mail", "okissidamaph3@gmail.com", "mailto:okissidamaph3@gmail.com"],
  ["WhatsApp", "(61) 99907-5453", "https://wa.me/5561999075453?text=Olá,%20Marcos!%20Vi%20seu%20portfólio%20e%20quero%20conversar%20sobre%20um%20projeto."],
  ["Agenda", "30 min de diagnóstico", "https://wa.me/5561999075453?text=Olá,%20Marcos!%20Quero%20agendar%20um%20diagnóstico%20de%2030%20min."],
  ["GitHub", "marcos17f", "https://github.com/marcos17f"],
  ["LinkedIn", "in/marcos17f", "https://www.linkedin.com/in/marcos17f/"],
  ["Instagram", "@dev.mfmarcos", "https://www.instagram.com/dev.mfmarcos/"],
  ["Onde", "Bom Jesus - PI, atendendo o Brasil inteiro", ""],
]

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)

export default function Home() {
  return (
    <main id="top">
      <Nav />

      <section className="hero">
        <div className="glow" />
        <span className="tag" data-b><i /> Disponível para novos projetos</span>
        <div className="role" data-b><span>Desenvolvedor Full Stack</span><span>Sites · Lojas · Sistemas</span></div>
        <div className="giant" data-b aria-hidden="true">PORTFÓLIO</div>
        <HeroPhoto />
        <div className="intro">
          <span className="script" data-b>Olá, eu sou</span>
          <h1 data-b>MARCOS<span className="dot">.</span></h1>
          <small className="eyebrow red" data-b>Desenvolvedor Full Stack<br />&amp; Sites no ar</small>
          <p data-b>
            Construo sites, lojas e sistemas que colocam o seu negócio no ar: do desenho à publicação, com Next.js,
            TypeScript e também Java, Spring e Angular.
          </p>
          <a className="btn" data-b href="#projetos">Ver projetos <span>↓</span></a>
          <small className="where" data-b>● Bom Jesus - PI · atendendo o Brasil inteiro</small>
        </div>
        <aside className="stats">
          <p data-b><span className="ring" /> Cada projeto no ar.<br />Um negócio atendido.</p>
          <div data-b><b>{projects.length}<i>.</i></b><span>projetos<br />no ar</span></div>
          <div data-b><b>5<i>.</i></b><span>segmentos<br />atendidos</span></div>
          <div data-b><b>4<i>.</i></b><span>stacks no<br />dia a dia</span></div>
        </aside>
        <div className="strip">
          <a href="#rascunho" data-b><span className="play">▶</span> Ver um caso por dentro</a>
          <span data-b>Next.js · TypeScript · Java</span>
          <span data-b>Projetos selecionados / 2026</span>
        </div>
      </section>

      <Projects />
      <Process />

      <section id="sobre" className="section">
        <div className="head about-head" data-b>
          <div>
            <small className="eyebrow">02 / Por trás do código</small>
            <h2 className="h-md">Mais que código<span className="dot">.</span><br />Sites que <em>trabalham</em><span className="dot">.</span></h2>
          </div>
          <p>
            Sou o Marcos, desenvolvedor Full Stack de Bom Jesus - PI. Faço sites, lojas virtuais e sistemas para
            clínicas, estúdios, comércio e serviços. Entrego rápido, bonito e funcionando no celular, e acompanho o
            projeto depois que ele vai ao ar.
          </p>
        </div>
        <div className="cols3">
          <div data-b>
            <h4>Especialidade</h4>
            <ul className="specs">
              {specs.map(([a, b]) => (
                <li key={a}><small className="red2">{b}</small><strong>{a}</strong></li>
              ))}
            </ul>
            <h4>Serviços &amp; ferramentas</h4>
            <div className="chips">{services.map((s) => <span key={s}>{s}</span>)}</div>
          </div>
          <div data-b>
            <h4>Do diagnóstico ao ar</h4>
            <ol className="flow">
              {steps.map(([t, d], i) => (
                <li key={t}><span>{String(i + 1).padStart(2, "0")}</span><div><strong>{t}</strong><p>{d}</p></div></li>
              ))}
            </ol>
          </div>
          <blockquote className="quote" data-b>
            <span className="qm">“</span>
            <p>Site bom é o que está no ar, vendendo, e que você não precisa lembrar de arrumar.</p>
            <cite>Marcos</cite>
            <small>Vamos automatizar<br />o seu próximo site.</small>
          </blockquote>
        </div>
      </section>

      <Timeline />

      <section id="contato" className="section contact">
        <div className="glow c" />
        <div className="c-left" data-b>
          <small className="eyebrow">04 / Seu próximo projeto</small>
          <h2>Me conta o que você precisa<span className="dot">.</span></h2>
          <p>Respondo em até um dia útil com um diagnóstico: o que dá para fazer, em quanto tempo e quanto custa.</p>
          <a className="go" href="https://wa.me/5561999075453?text=Olá,%20Marcos!%20Vi%20seu%20portfólio%20e%20quero%20conversar%20sobre%20um%20projeto." target="_blank" rel="noopener noreferrer"><i>↗</i> Começar uma conversa</a>
        </div>
        <ul className="c-list">
          {contacts.map(([k, v, href], i) => (
            <li key={k} data-b>
              <span className="ic">{icon(["M4 6h16v12H4zM4 7l8 6 8-6", "M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z", "M7 3v4M17 3v4M4 9h16M5 5h14v15H5z", "M9 19c-4 1-4-2-6-2M15 22v-3.5a3 3 0 0 0-1-2.5c3 0 6-1.5 6-5.5a4.5 4.5 0 0 0-1-3 4 4 0 0 0 0-3s-1 0-3 1.500a10 10 0 0 0-5 0C8 4 7 4 7 4a4 4 0 0 0 0 3 4.500 4.500 0 0 0-1 3c0 4 3 5.500 6 5.500a3 3 0 0 0-1 2.500V22", "M4 4h16v16H4zM8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7", "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5v.01", "M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"][i])}</span>
              <div><small>{k}</small>{href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{v}</a> : <span>{v}</span>}</div>
              {href && <i>↗</i>}
            </li>
          ))}
        </ul>
        <ReplayCard />
        <Ask />
      </section>

      <footer>
        <a className="logo" href="#top" data-b><span className="red">▾</span> MARCOS<span className="dot">.</span></a>
        <span data-b>© 2026 Marcos · Site bom é o que está no ar</span>
        <span className="soc" data-b>
          <a href="https://wa.me/5561999075453" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">{icon("M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.6A8.4 8.4 0 1 1 21 11.5z")}</a>
          <a href="https://github.com/marcos17f" aria-label="GitHub">{icon("M9 19c-4 1-4-2-6-2M15 22v-3.5a3 3 0 0 0-1-2.5c3 0 6-1.5 6-5.5a4.500 4.500 0 0 0-1-3 4 4 0 0 0 0-3s-1 0-3 1.500a10 10 0 0 0-5 0C8 4 7 4 7 4a4 4 0 0 0 0 3 4.500 4.500 0 0 0-1 3c0 4 3 5.500 6 5.500a3 3 0 0 0-1 2.500V22")}</a>
          <a href="https://www.linkedin.com/in/marcos17f/" aria-label="LinkedIn">{icon("M4 4h16v16H4zM8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7")}</a>
          <a href="https://www.instagram.com/dev.mfmarcos/" aria-label="Instagram" target="_blank" rel="noopener noreferrer">{icon("M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5v.01")}</a>
          <a href="mailto:okissidamaph3@gmail.com" aria-label="E-mail">{icon("M4 6h16v12H4zM4 7l8 6 8-6")}</a>
          <a href="#top" aria-label="Voltar ao início">{icon("M12 19V5M5 12l7-7 7 7")}</a>
        </span>
      </footer>
      <ToTop />
      <WhatsAppChat />
      <Builder />
    </main>
  )
}
