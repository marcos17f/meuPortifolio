"use client"

import { useEffect, useRef, useState } from "react"

const tools = [
  ["typescript", "TypeScript"],
  ["javascript", "JavaScript"],
  ["react", "React"],
  ["nextdotjs", "Next.js"],
  ["angular", "Angular"],
  ["spring", "Spring"],
  ["openjdk", "Java"],
  ["postgresql", "PostgreSQL"],
  ["supabase", "Supabase"],
  ["vercel", "Vercel"],
  ["git", "Git"],
  ["nodedotjs", "Node.js"],
]
const ITEM = 120 // largura de cada logo + espaço, em px
const SPEED = 38 // px por segundo

// A fileira de logos corre sozinha (como no vídeo); pausa, anterior e próximo mexem nela, e "Ver todas" abre a grade.
export default function Tools() {
  const track = useRef<HTMLUListElement>(null)
  const x = useRef(0)
  const extra = useRef(0)
  const running = useRef(true)
  const [playing, setPlaying] = useState(true)
  const [all, setAll] = useState(false)

  useEffect(() => {
    if (all) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      running.current = false
      setPlaying(false)
    }
    const set = ITEM * tools.length
    let last = performance.now()
    let id = requestAnimationFrame(function frame(now) {
      const dt = Math.min((now - last) / 1000, 0.1)
      last = now
      if (running.current) x.current += SPEED * dt
      if (extra.current) {
        const d = extra.current * 0.12
        x.current += d
        extra.current -= d
        if (Math.abs(extra.current) < 0.5) extra.current = 0
      }
      x.current = ((x.current % set) + set) % set
      if (track.current) track.current.style.transform = `translateX(${-x.current}px)`
      id = requestAnimationFrame(frame)
    })
    return () => cancelAnimationFrame(id)
  }, [all])

  const toggle = () => {
    running.current = !running.current
    setPlaying(running.current)
  }

  return (
    <div className="tools" data-b>
      <div className="tools-head">
        <div>
          <small>Feito com</small>
          <strong>As ferramentas de sempre.</strong>
        </div>
        <div className="tools-ctl">
          <button onClick={() => setAll(!all)} aria-expanded={all}>
            {all ? "Ver menos" : `Ver todas (${tools.length})`} <i>{all ? "−" : "+"}</i>
          </button>
          {!all && (
            <>
              <button onClick={toggle} aria-label={playing ? "Pausar" : "Continuar"}>{playing ? "‖" : "▶"}</button>
              <button onClick={() => (extra.current -= ITEM * 2)} aria-label="Anterior">‹</button>
              <button onClick={() => (extra.current += ITEM * 2)} aria-label="Próxima">›</button>
            </>
          )}
        </div>
      </div>

      {all ? (
        <ul className="tools-grid">
          {tools.map(([slug, name]) => (
            <li key={slug}><img src={`/tools/${slug}.svg`} alt="" width={30} height={30} /><span>{name}</span></li>
          ))}
        </ul>
      ) : (
        <div className="tools-run">
          <ul ref={track}>
            {[...tools, ...tools, ...tools].map(([slug, name], i) => (
              <li key={i} title={name}><img src={`/tools/${slug}.svg`} alt={i < tools.length ? name : ""} width={34} height={34} /></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
