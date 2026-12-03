"use client"

import { useRef, useState } from "react"

// Uma tela, duas versões: o rascunho em caixas cinza (esquerda) e o site no ar (direita). O divisor se arrasta.
function Mock() {
  return (
    <div className="mock">
      <aside className="m-side">
        {["Início", "Serviços", "Projetos", "Contato"].map((t) => <span key={t}>{t}</span>)}
      </aside>
      <div className="m-main">
        <div className="m-top"><b>Studio Aurora</b><span className="m-pill">Agendar</span></div>
        <div className="m-hero">
          <div>
            <h4>Seu negócio no ar, vendendo todo dia.</h4>
            <p>Site rápido, bonito e pensado para o celular.</p>
            <span className="m-btn">Pedir orçamento</span>
          </div>
          <div className="m-img" />
        </div>
        <div className="m-cards">
          {["Serviços", "Produtos", "Contato"].map((t) => (
            <div key={t} className="m-card"><div className="m-img" /><strong>{t}</strong><small>Tudo em um só lugar</small></div>
          ))}
        </div>
      </div>
      <aside className="m-panel">
        <small>Visitas hoje</small>
        <b>4.780</b>
        <svg viewBox="0 0 120 40" preserveAspectRatio="none"><polyline points="0,34 20,28 40,30 60,18 80,22 100,8 120,4" fill="none" stroke="#ff3d1f" strokeWidth="2" /></svg>
        <ul>
          {[["Pedido #421", "Pago"], ["Pedido #420", "Enviado"], ["Pedido #419", "Pago"]].map(([a, b]) => (
            <li key={a}>{a}<span>{b}</span></li>
          ))}
        </ul>
        <div className="m-toggle"><i /></div>
      </aside>
    </div>
  )
}

export default function Process() {
  const [pos, setPos] = useState(50)
  const box = useRef<HTMLDivElement>(null)

  const move = (x: number) => {
    const r = box.current!.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)))
  }

  return (
    <section id="rascunho" className="section process">
      <div className="p-text" data-b>
        <small className="eyebrow">Por baixo do capô</small>
        <h2 className="h-md">Do rascunho<span className="dot">.</span><br />Ao ar<span className="dot">.</span></h2>
        <p>Uma tela, todas as decisões. Arraste para ver o rascunho em caixas cinza virar o site que está no ar hoje.</p>
        <small className="cap">Estúdio Aurora · site de exemplo<br />Layout · Código · Publicação</small>
      </div>

      <div
        ref={box}
        className="stage"
        data-b
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          move(e.clientX)
        }}
        onPointerMove={(e) => e.buttons && move(e.clientX)}
      >
        <div className="layer live"><Mock /></div>
        <div className="layer sketch" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}><Mock /></div>
        <span className="lbl l">Rascunho</span>
        <span className="lbl r">No ar</span>
        <button
          type="button"
          role="slider"
          aria-label="Arraste para ver o processo"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          className="handle"
          style={{ left: `${pos}%` }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5))
            if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5))
          }}
        >
          ‹ ›
        </button>
      </div>
      <small className="hint"><span>Arraste para ver o processo</span><span>Arraste / setas</span></small>
    </section>
  )
}
