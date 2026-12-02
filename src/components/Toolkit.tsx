import { useRef, useState } from 'react'
import { ArrowUpRight, ScanLine } from 'lucide-react'
import { AnimatePresence, motion, useInView } from 'motion/react'
import { skills } from '../portfolio'
import { resetPointer, trackPointer } from './motion-preferences'

export function Toolkit({ animated }: { animated: boolean }) {
  const [selected, setSelected] = useState(0)
  return <div className="toolkit">
    <div className="tool-list" role="group" aria-label="Skill category">{skills.map((skill, index) =>
      <button type="button" key={skill.title} aria-pressed={selected === index} onClick={() => setSelected(index)}><span className="mono">{String(index + 1).padStart(2, '0')}</span>{skill.title}<ArrowUpRight size={16}/></button>
    )}</div>
    <div className="tool-stage" onPointerMove={event => trackPointer(event, animated)} onPointerLeave={resetPointer}>
      <div className="tool-object" aria-hidden="true"><i/><i/><i/><ScanLine size={54} strokeWidth={1}/></div>
      <div className="tool-copy" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}><motion.div key={selected} initial={animated ? {opacity:.5,y:6} : false} animate={{opacity:1,y:0}} exit={animated ? {opacity:0} : undefined} transition={{duration:animated ? .16 : 0}}>
          <h3>{skills[selected].title}</h3>
          <ul className="tag-list">{skills[selected].tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
        </motion.div></AnimatePresence>
      </div>
    </div>
  </div>
}

export function TerminalSimulation({ animated }: { animated: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const seen = useInView(ref, { once: true, amount: .25 })
  return <figure ref={ref} className={animated && seen ? 'terminal terminal-running' : 'terminal'}>
    <figcaption><span className="mono">Playwright terminal</span><span className="mono terminal-label">Simulation</span></figcaption>
    <div className="terminal-body">
      <p><span>›</span> npx playwright test</p>
      <p><span>✓</span> authentication accepts valid credentials</p>
      <p><span>✓</span> required fields show validation messages</p>
    </div>
  </figure>
}
