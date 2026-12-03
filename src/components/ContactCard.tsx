"use client"

import { useState } from "react"

// O cartão "Montada ao vivo" refaz a montagem da página (o Builder escuta esse evento).
export function ReplayCard() {
  return (
    <button
      type="button"
      className="replay"
      data-b
      onClick={() => {
        window.scrollTo({ top: 0, behavior: "smooth" })
        window.setTimeout(() => window.dispatchEvent(new Event("replay-build")), 500)
      }}
    >
      <small>Marcos Dev <i>Replay</i></small>
      <strong>Montada<br /><span className="dot">ao vivo.</span></strong>
      <span className="play" aria-hidden="true">▶</span>
      <em>Esta página · montada por agentes</em>
    </button>
  )
}

export function Ask() {
  const [open, setOpen] = useState(false)
  return (
    <div className="ask" data-b>
      <button onClick={() => setOpen(!open)} aria-expanded={open}>
        Me conta do seu projeto <i>{open ? "−" : "+"}</i>
      </button>
      {open && (
        <p>
          Escreva uma linha sobre o que você precisa:{" "}
          <a href="https://wa.me/5561999075453?text=Ol%C3%A1,%20Marcos!%20Quero%20um%20projeto." target="_blank" rel="noopener noreferrer">WhatsApp</a> ou <a href="mailto:okissidamaph3@gmail.com?subject=Quero%20um%20projeto">e-mail</a>. Respondo em até um dia útil.
        </p>
      )}
    </div>
  )
}
