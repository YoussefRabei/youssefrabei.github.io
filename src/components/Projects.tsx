import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, AppWindow, Server, Landmark, ShoppingCart, HeartPulse, X } from 'lucide-react'
import { motion } from 'motion/react'
import { categories, projects, type Category, type Project } from '../portfolio'
import { resetPointer, trackPointer } from './motion-preferences'

const icons = { orange: AppWindow, trello: Server, bank: Landmark, commerce: ShoppingCart, health: HeartPulse }

export function ProjectCollection({ animated }: { animated: boolean }) {
  const [filter, setFilter] = useState<Category | 'All'>('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const visible = filter === 'All' ? projects : projects.filter(project => project.category === filter)

  useEffect(() => {
    if (!selected || !dialog.current) return
    dialog.current.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = overflow }
  }, [selected])

  return <>
    <div className="project-filters" role="group" aria-label="Filter projects">
      {(['All', ...categories] as const).map(item => <button type="button" key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item === 'All' ? 'All projects' : item}</button>)}
    </div>
    <p className="sr-only" role="status">{visible.length} projects shown</p>
    <motion.div className="project-grid" key={filter} initial={animated ? {opacity:.72, y: 6} : false} animate={{opacity:1,y:0}} transition={{ duration:.25 }}>
      {visible.map(project => {
        const Icon = icons[project.id]
        return <article key={project.id} className={project.id === 'orange' ? 'project-card project-feature' : 'project-card'} onPointerMove={event => trackPointer(event, animated)} onPointerLeave={resetPointer}>
          <div className={'project-art art-' + project.id} aria-hidden="true">
            <i/><Icon size={94} strokeWidth={.82}/><span className="mono">Project / {String(projects.indexOf(project) + 1).padStart(2, '0')}</span>
          </div>
          <div className="project-text">
            <p className="mono">{project.category} testing</p>
            <h3>{project.title}</h3>
            <p className="project-description">{project.overview}</p>
            <ul className="tag-list">{project.tools.slice(0, 3).map(tool => <li key={tool}>{tool}</li>)}</ul>
            <div className="project-actions">
              <button type="button" aria-label={`View case study: ${project.title}`} onClick={event => { opener.current = event.currentTarget; setSelected(project) }}>View case study <ArrowUpRight size={14}/></button>
              {project.repository && <a href={project.repository} target="_blank" rel="noopener noreferrer">Source code <ArrowUpRight size={14}/></a>}
            </div>
          </div>
        </article>
      })}
    </motion.div>
    <dialog ref={dialog} className="case-dialog" aria-labelledby="case-title" onClose={() => { setSelected(null); opener.current?.focus() }}>
      {selected && <>
        <div className="case-header"><p className="mono">{selected.category} testing</p><button type="button" className="icon-button" aria-label="Close case study" autoFocus onClick={() => dialog.current?.close()}><X size={19}/></button></div>
        <h2 id="case-title">{selected.title}</h2>
        <p>{selected.overview}</p>
        {selected.source && <p className="case-source">{selected.source}</p>}
        <h3>Testing scope</h3>
        <ul>{selected.scope.map(item => <li key={item}>{item}</li>)}</ul>
        <h3>Methodology</h3><p>{selected.methodology}</p>
        <h3>Tools</h3><ul className="tag-list">{selected.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
        <h3>Deliverables</h3><p>{selected.deliverables}</p>
        {selected.repository && <a className="button primary" href={selected.repository} target="_blank" rel="noopener noreferrer">Open repository <ArrowUpRight size={16}/></a>}
      </>}
    </dialog>
  </>
}
