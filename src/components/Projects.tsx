"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Tools from "./Tools"
import { categories, projects, type Category, type Project } from "@/data/projects"

const FEATURED = 3
const count = (c: Category) => projects.filter((p) => p.category === c).length
// só mostra nichos que têm projeto
const tabs: ("Todos" | Category)[] = ["Todos", ...categories.filter((c) => count(c) > 0)]

// Cartão do projeto: ao passar o mouse (ou focar), toca um vídeo curto rolando o site.
function Card({ p, i }: { p: Project; i: number }) {
  const video = useRef<HTMLVideoElement>(null)
  const [on, setOn] = useState(false)
  const [broken, setBroken] = useState(false)

  const play = () => {
    const v = video.current
    if (!v || broken) return
    if (!v.getAttribute("src")) v.src = p.preview // só baixa o vídeo na primeira vez
    v.play().then(() => setOn(true)).catch(() => {})
  }
  const stop = () => {
    const v = video.current
    setOn(false)
    if (v) { v.pause(); v.currentTime = 0 }
  }

  return (
    <a className="card" data-b href={p.url} target="_blank" rel="noopener noreferrer" onMouseEnter={play} onMouseLeave={stop} onFocus={play} onBlur={stop}>
      <div className={`shot${on ? " playing" : ""}`}>
        <Image src={p.cover} alt={`Print do site ${p.title}`} fill sizes="(max-width: 800px) 100vw, 33vw" />
        <video ref={video} muted loop playsInline preload="none" aria-hidden="true" onError={() => setBroken(true)} />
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
  )
}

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
              <sup>{t === "Todos" ? projects.length : count(t)}</sup>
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
          <Card key={p.url} p={p} i={i} />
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
