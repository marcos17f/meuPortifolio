"use client"

import { useState } from "react"
import Image from "next/image"
import Tools from "./Tools"
import { projects, type Category } from "@/data/projects"

const tabs: ("Todos" | Category)[] = ["Todos", "Saúde", "Beleza", "Lojas", "Serviços", "Sistemas"]
const FEATURED = 3

export default function Projects() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Todos")
  const [all, setAll] = useState(false)
  const [q, setQ] = useState("")

  const term = q.trim().toLowerCase()
  const list = projects.filter(
    (p) => (tab === "Todos" || p.category === tab) && (!term || (p.title + " " + p.category).toLowerCase().includes(term)),
  )
  const shown = all || tab !== "Todos" || term ? list : list.slice(0, FEATURED)

  return (
    <section id="projetos" className="section">
      <div className="head" data-b>
        <div>
          <small className="eyebrow">01 / Projetos selecionados</small>
          <h2 className="h-md">Trabalho que está no ar<span className="dot">.</span></h2>
        </div>
        <button className="all" onClick={() => setAll(true)}>Todos os projetos →</button>
      </div>

      <div className="toolbar" data-b>
        <div className="tabs" role="tablist">
          {tabs.map((t) => (
            <button key={t} role="tab" aria-selected={t === tab} className={t === tab ? "on" : ""} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </div>
        <label className="search">
          <span aria-hidden="true">⌕</span> Buscar
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nome ou categoria" />
        </label>
      </div>

      <div className="grid">
        {shown.map((p, i) => (
          <a key={p.url} className="card" data-b href={p.url} target="_blank" rel="noopener noreferrer">
            <div className="shot">
              <Image src={p.cover} alt={`Print do site ${p.title}`} fill sizes="(max-width: 800px) 100vw, 33vw" />
            </div>
            <div className="meta">
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <strong>{p.title}</strong>
                <small>{p.category}</small>
              </div>
              <span className="arrow">↗</span>
            </div>
          </a>
        ))}
        {!shown.length && <p className="empty">Nenhum projeto encontrado.</p>}
      </div>

      {tab === "Todos" && !all && !term && list.length > FEATURED && (
        <button className="more" data-b onClick={() => setAll(true)}>
          Ver todos ({list.length}) +
        </button>
      )}

      <Tools />
    </section>
  )
}
