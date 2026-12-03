"use client"

import { useState } from "react"
import { categories, projects, type Category } from "@/data/projects"

const blurb: Record<Category, string> = {
  Saúde: "Consultórios e clínicas com site claro, agendamento pelo WhatsApp e foco em passar confiança.",
  Beleza: "Estúdios com portfólio visual forte e contato direto com quem quer agendar.",
  Joias: "Vitrine de joias e semijoias com fotos grandes e pedido simples.",
  Advocacia: "Escritório com visual sóbrio, áreas de atuação claras e contato direto.",
  Arquitetura: "Escritórios e projetistas com portfólio de ambientes e render como protagonista.",
  Imóveis: "Imobiliária de alto padrão com vitrine de imóveis e atendimento rápido.",
  Agro: "Loja e catálogo para o campo: drones, irrigação e insumos.",
  Moda: "Lojas de roupas e calçados com vitrine por categoria e compra pelo WhatsApp.",
  Tecnologia: "Lojas de celulares e informática, com catálogo e entrega.",
  Motos: "Concessionária de motos elétricas com modelos, parcelamento e contato.",
  Gastronomia: "Cardápios e páginas de pedido para pizzaria, cafeteria e marcas de bebida.",
  "RH e Empregos": "Agências e consultorias com vagas, cadastro de currículos e captação de empresas.",
  Cursos: "Páginas de venda e inscrição para cursos, imersões e eventos.",
  Sistemas: "Painéis, cadastros e sistemas que tiram trabalho repetido do dia a dia.",
  Estudos: "Desafios, clones e templates para treinar front-end e interface.",
}
const cats = categories.filter((c) => projects.some((p) => p.category === c))

export default function Timeline() {
  const [open, setOpen] = useState<Category>("Saúde")
  const top = projects.slice(0, 3)

  return (
    <section id="trajetoria" className="section">
      <div className="head" data-b>
        <div>
          <small className="eyebrow">03 / Trajetória</small>
          <h2 className="h-md">Sempre construindo. Sempre no ar<span className="dot">.</span></h2>
        </div>
        <small>Experiência &amp; marcos</small>
      </div>

      <div className="tl">
        <ul className="acc">
          {cats.map((c) => {
            const n = projects.filter((p) => p.category === c)
            const on = open === c
            return (
              <li key={c} data-b className={on ? "on" : ""}>
                <button onClick={() => setOpen(on ? ("" as Category) : c)} aria-expanded={on}>
                  <small>{n.length} projetos</small>
                  <strong>{c}</strong>
                  <i>{on ? "−" : "+"}</i>
                </button>
                {on && (
                  <div className="body">
                    <p>{blurb[c]}</p>
                    <div className="chips">
                      {n.map((p) => (
                        <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer">{p.title}</a>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            )
          })}
        </ul>

        <div className="marks" data-b>
          <small>Alguns marcos</small>
          <h3>No ar.<br /><span className="dot">Em uso.</span></h3>
          <ol>
            {top.map((p, i) => (
              <li key={p.url}>
                <a href={p.url} target="_blank" rel="noopener noreferrer">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <div><strong>{p.title}</strong><small>{p.category}</small></div>
                  <i>↗</i>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
