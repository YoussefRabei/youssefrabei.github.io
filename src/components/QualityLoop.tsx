import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useMedia } from './motion-preferences'

const Studio = lazy(() => import('./Studio'))

class WebGLBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return {failed: true} }
  render() { return this.state.failed ? null : this.props.children }
}

export function QualityLoop({ motionEnabled }: { motionEnabled: boolean }) {
  const capableLayout = useMedia('(min-width: 920px) and (pointer: fine)')
  const frame = useRef<HTMLElement>(null)
  const scroll = useRef(0)
  const [inView, setInView] = useState(true)
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const loss = useCallback(() => setFailed(true), [])

  useEffect(() => {
    if (!motionEnabled || !capableLayout || loaded || failed) return
    function checkWebGL() {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false })
      if (gl) {
        gl.getExtension('WEBGL_lose_context')?.loseContext()
        setLoaded(true)
      } else {
        setFailed(true)
      }
    }
    const timer = window.setTimeout(checkWebGL, 1750)
    return () => window.clearTimeout(timer)
  }, [capableLayout, failed, loaded, motionEnabled])

  useEffect(() => {
    const node = frame.current
    if (!node) return
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    observer.observe(node)
    const update = () => { scroll.current = Math.min(window.scrollY / 750, 1) }
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
    }
  }, [])

  return <figure className="quality-frame" ref={frame}>
    <div className="quality-grid" aria-hidden="true"/>
    <div className="quality-orbits" aria-hidden="true"><i/><i/></div>
    <div className="quality-shadow" aria-hidden="true"/>
    <img className="quality-still" src={import.meta.env.BASE_URL + 'quality-loop.webp'} alt="" fetchPriority="high" width="560" height="449"/>
    {capableLayout && loaded && !failed && <WebGLBoundary><Suspense fallback={null}>
      <div className="quality-webgl" aria-hidden="true"><Studio active={inView} animation={motionEnabled} scroll={scroll} onLoss={loss}/></div>
    </Suspense></WebGLBoundary>}
    <span className="figure-index mono">Fig. 01 / Quality loop</span>
    <span className="figure-star mono" aria-hidden="true">✦</span>
    <span className="figure-tag validate mono" aria-hidden="true">01 / Validate</span>
    <span className="figure-tag iterate mono" aria-hidden="true">02 / Iterate</span>
    <figcaption>
      <em>Continuous quality.</em>
      <span className="mono">{capableLayout && loaded && !failed && motionEnabled ? <>Interactive 3D<br/>Move to explore</> : <>Quality loop<br/>Metal study</>}</span>
    </figcaption>
  </figure>
}
