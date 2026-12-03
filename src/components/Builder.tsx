"use client"

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"

// A página se monta sozinha: cada bloco marcado com data-b aparece como uma caixa azul com medidas, um cursor
// "constrói" a caixa e o conteúdo real entra no lugar dela. A barra de baixo controla tour, velocidade e replay.
const AGENTS = 28
const COLORS = ["#ffb020", "#ff3d1f", "#22c55e", "#3b82f6"]
const ARROW = '<svg width="18" height="18" viewBox="0 0 24 24"><path d="M3 2l7 19 3-8 8-3z" fill="currentColor" stroke="#000" stroke-width="1.2" stroke-linejoin="round"/></svg>'
const SPEEDS = [1, 2, 4]

export default function Builder() {
  const layer = useRef<HTMLDivElement>(null)
  const run = useRef(0)
  const timers = useRef<number[]>([])
  const speed = useRef(1)
  const tour = useRef(true)
  const [ui, setUi] = useState({ done: 0, total: 0, secs: 0, running: false, tour: true, speed: 1 })

  const clear = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  const start = useCallback(() => {
    const L = layer.current
    if (!L) return
    const id = ++run.current
    clear()
    L.innerHTML = ""
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-b]"))
    els.forEach((e) => e.classList.add("b-hide"))
    window.scrollTo({ top: 0, behavior: "instant" })
    L.style.height = document.documentElement.scrollHeight + "px"

    const cursors = Array.from({ length: AGENTS }, (_, i) => {
      const c = document.createElement("i")
      c.className = "cur"
      c.style.color = i % 7 === 0 ? COLORS[i % COLORS.length] : "#fff"
      c.innerHTML = ARROW
      c.style.transform = `translate(${Math.random() * innerWidth}px, ${Math.random() * innerHeight}px)`
      L.appendChild(c)
      return c
    })

    const t0 = performance.now()
    setUi((u) => ({ ...u, done: 0, total: els.length, running: true }))
    let i = 0

    const later = (fn: () => void, ms: number) => {
      timers.current.push(window.setTimeout(fn, ms / speed.current))
    }

    const next = () => {
      if (run.current !== id) return
      if (i >= els.length) {
        // no fim, os cursores voam em arco até o cartão "Montada ao vivo" e somem
        const card = document.querySelector<HTMLElement>(".replay")
        if (card) {
          const r = card.getBoundingClientRect()
          const ex = r.left + scrollX + r.width * 0.8
          const ey = r.top + scrollY + r.height * 0.6
          cursors.forEach((c, n) => {
            const u = n / (AGENTS - 1)
            c.style.transform = `translate(${ex - (1 - u) * 520}px, ${ey - Math.sin(u * Math.PI) * 120 - (1 - u) * 160}px)`
          })
        }
        later(() => cursors.forEach((c) => (c.style.opacity = "0")), 1800)
        setUi((u) => ({ ...u, done: els.length, running: false, secs: (performance.now() - t0) / 1000 }))
        return
      }
      const el = els[i]
      const k = i++
      const r = el.getBoundingClientRect()
      const top = r.top + scrollY
      const left = r.left + scrollX

      const box = document.createElement("div")
      box.className = "bbox"
      box.style.cssText = `left:${left}px;top:${top}px;width:${r.width}px;height:${r.height}px`
      box.innerHTML = `<span>${Math.round(r.width)} × ${Math.round(r.height)}</span>`
      L.appendChild(box)

      if (tour.current && (r.top < 60 || r.bottom > innerHeight - 60)) {
        window.scrollTo({ top: Math.max(0, top - innerHeight / 2 + Math.min(r.height, innerHeight) / 2), behavior: "smooth" })
      }
      cursors[k % AGENTS].style.transform = `translate(${left + r.width * 0.75}px, ${top + r.height * 0.6}px)`
      for (const [off, fx, fy] of [[7, 0.1, 0.2], [13, 0.4, 0.9], [19, 0.9, 0.1]] as const) {
        cursors[(k + off) % AGENTS].style.transform = `translate(${left + r.width * fx}px, ${top + r.height * fy}px)`
      }

      later(() => {
        el.classList.add("b-go")
        el.classList.remove("b-hide")
        const typed = el.matches("h1, h2, h3, p, .script, .eyebrow, small") ? el : el.querySelector<HTMLElement>("h1, h2, h3, .script")
        if (typed) {
          const n = Math.min(Math.max((typed.textContent ?? "").trim().length, 6), 40)
          typed.style.setProperty("--tn", String(n))
          typed.style.setProperty("--td", `${(n * 0.03) / speed.current}s`)
          typed.classList.add("b-type")
          later(() => typed.classList.remove("b-type"), n * 30 + 400)
        }
        box.classList.add("out")
        setUi((u) => ({ ...u, done: k + 1 }))
        later(() => {
          box.remove()
          el.classList.remove("b-go")
        }, 700)
      }, 380)
      later(next, 230)
    }
    next()
  }, [])

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    start()
    return () => {
      run.current++
      clear()
    }
  }, [start])

  useEffect(() => {
    window.addEventListener("replay-build", start)
    return () => window.removeEventListener("replay-build", start)
  }, [start])

  // se a pessoa rolar sozinha, o tour para de levar a tela
  useEffect(() => {
    const off = () => {
      tour.current = false
      setUi((u) => ({ ...u, tour: false }))
    }
    window.addEventListener("wheel", off, { passive: true })
    window.addEventListener("touchmove", off, { passive: true })
    return () => {
      window.removeEventListener("wheel", off)
      window.removeEventListener("touchmove", off)
    }
  }, [])

  const pct = ui.total ? (ui.done / ui.total) * 100 : 0

  return (
    <>
      <div ref={layer} className="blayer" aria-hidden="true" />
      <div className="bbar" role="status">
        <span className="dots" aria-hidden="true">
          {COLORS.map((c) => (
            <i key={c} style={{ background: c }} />
          ))}
        </span>
        <span className="txt">
          {ui.running
            ? `${AGENTS} agentes · ${ui.done} / ${ui.total} camadas`
            : ui.total
              ? `Montada por ${AGENTS} agentes em ${ui.secs.toFixed(1).replace(".", ",")} s`
              : "Montagem pausada"}
        </span>
        <span className="track" aria-hidden="true"><i style={{ width: `${pct}%` }} /></span>
        <button
          type="button"
          className={ui.tour ? "on" : ""}
          onClick={() => {
            tour.current = !tour.current
            setUi((u) => ({ ...u, tour: tour.current }))
          }}
        >
          {ui.tour ? "Em tour" : "Tour"}
        </button>
        <button
          type="button"
          aria-label="Velocidade"
          onClick={() => {
            const n = SPEEDS[(SPEEDS.indexOf(speed.current) + 1) % SPEEDS.length]
            speed.current = n
            setUi((u) => ({ ...u, speed: n }))
          }}
        >
          {ui.speed}×
        </button>
        <button type="button" aria-label="Montar de novo" onClick={start}>↻</button>
      </div>
    </>
  )
}
