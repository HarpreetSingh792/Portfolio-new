import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Scene from './Scene'
import { me, scenes } from './data'
import { scroll } from './store'

gsap.registerPlugin(ScrollTrigger)
const last = scenes.length - 1

function Links() {
  return Object.entries(me.links).map(([label, url]) => <a key={label} href={url}>{label}</a>)
}

export default function App() {
  const reduced = useReducedMotion()
  return reduced ? <TextVersion /> : <Experience />
}

function useReducedMotion() {
  const query = '(prefers-reduced-motion: reduce)'
  const [value, set] = useState(() => matchMedia(query).matches)
  useEffect(() => {
    const m = matchMedia(query)
    const on = () => set(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return value
}

function TextVersion() {
  return (
    <main className="plain">
      {scenes.map((s) => <section key={s.id}><h2>{s.title}</h2><p>{s.text}</p></section>)}
      <nav><Links /></nav>
    </main>
  )
}

function Experience() {
  const [active, setActive] = useState(0)
  const [value, setValue] = useState(0)
  const lenis = useRef(null)
  const track = useRef(null)
  const mobile = window.innerWidth < 700

  useEffect(() => {
    const l = new Lenis()
    lenis.current = l
    l.on('scroll', ScrollTrigger.update)
    const raf = (time) => l.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    const trigger = ScrollTrigger.create({
      trigger: track.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: ({ progress }) => {
        scroll.progress = progress
        setValue(Math.round(progress * 1000))
        setActive(Math.round(progress * last))
      },
    })
    return () => { trigger.kill(); gsap.ticker.remove(raf); l.destroy() }
  }, [])

  const max = () => document.documentElement.scrollHeight - window.innerHeight
  const goTo = (p, immediate = false) => lenis.current.scrollTo(p * max(), { duration: 2, immediate })
  const s = scenes[active]

  return (
    <>
      <div className="stage">
        <Canvas dpr={[1, mobile ? 1.5 : 2]} camera={{ fov: mobile ? 70 : 55, position: scenes[0].cam }}>
          <Scene mobile={mobile} />
        </Canvas>
      </div>
      <div className={s.day > 0.6 ? 'ui day' : 'ui'}>
        <strong className="logo">{me.name}</strong>
        <nav className="menu">
          {scenes.map((x, i) => (
            <button key={x.id} aria-current={i === active} onClick={() => goTo(i / last)}>{x.menu}</button>
          ))}
        </nav>
        <label className="slider">
          ☾
          <input type="range" min="0" max="1000" value={value} aria-label="Night to day"
            onChange={(e) => goTo(e.target.value / 1000, true)} />
          ☀
        </label>
        <div className="caption" key={s.id}>
          <h1>{s.title}</h1>
          <p>{s.text}</p>
          {s.id === 'contact' && <p className="links"><Links /></p>}
        </div>
      </div>
      <div ref={track} style={{ height: `${scenes.length * 120}vh` }} />
    </>
  )
}
