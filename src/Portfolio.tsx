import { useRef, useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, Menu, Moon, Pause, Play, Sun, X } from 'lucide-react'
import { MotionConfig, motion, useScroll } from 'motion/react'
import { QualityLoop } from './components/QualityLoop'
import { ProjectCollection } from './components/Projects'
import { TerminalSimulation, Toolkit } from './components/Toolkit'
import { resetPointer, trackPointer, usePreferences } from './components/motion-preferences'
import { experience, profile } from './portfolio'

const nav = ['About', 'Projects', 'Experience', 'Skills', 'Credentials', 'Contact']

function Section({ id, label, title, summary, animated, children }: { id:string; label:string; title:string; summary?:string; animated:boolean; children:ReactNode }) {
  return <section id={id} className="editorial-section" aria-labelledby={id + '-title'}>
    <motion.div className="section-title" initial={false} whileInView={animated ? {y:[13,0]} : undefined} viewport={{once:true,amount:.25}} transition={{duration:.55,ease:'easeOut'}}>
      <div><p className="mono">{label}</p><h2 id={id + '-title'}>{title}</h2></div>
      {summary && <p className="section-summary">{summary}</p>}
    </motion.div>
    {children}
  </section>
}

function DownloadCV() {
  return <a className="button secondary" href={import.meta.env.BASE_URL + profile.cv} download="Youssef-Rabei-Resume.pdf">Download CV <ArrowDown size={15}/></a>
}

export function Portfolio() {
  const prefs = usePreferences()
  const animated = prefs.motionEnabled
  const [menu, setMenu] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const {scrollYProgress} = useScroll()
  return <MotionConfig reducedMotion={animated ? 'never' : 'always'}>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="masthead" onKeyDown={event => { if (event.key === 'Escape' && menu) { setMenu(false); menuButton.current?.focus() } }}>
      <motion.div className="scroll-progress" style={{scaleX:scrollYProgress}} aria-hidden="true"/>
      <div className="wrap masthead-inner">
        <a className="brand" href="#home" aria-label="Youssef Rabei, home" onClick={() => setMenu(false)}>YR<span>Quality<br/>Engineering</span></a>
        <nav aria-label="Main navigation" id="main-nav" className={menu ? 'open' : ''}>{nav.map(item => <a key={item} href={'#' + item.toLowerCase()} onClick={() => setMenu(false)}>{item}</a>)}</nav>
        <div className="header-buttons">
          <button type="button" className="icon-button" aria-label={prefs.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} onClick={() => prefs.setTheme(prefs.theme === 'dark' ? 'light' : 'dark')}>{prefs.theme === 'dark' ? <Sun size={15}/> : <Moon size={15}/>}</button>
          <button type="button" className="icon-button" aria-label={prefs.systemReduced ? 'Animations off: system preference' : prefs.paused ? 'Resume animations' : 'Pause animations'} disabled={prefs.systemReduced} onClick={() => prefs.setPaused(!prefs.paused)}>{animated ? <Pause size={14}/> : <Play size={14}/>}</button>
          <button type="button" ref={menuButton} className="icon-button menu-toggle" aria-controls="main-nav" aria-expanded={menu} aria-label={menu ? 'Close navigation' : 'Open navigation'} onClick={() => setMenu(!menu)}>{menu ? <X size={17}/> : <Menu size={18}/>}</button>
        </div>
      </div>
    </header>
    <main className="wrap" id="main" tabIndex={-1}>
      <section className="hero" id="home" aria-labelledby="hero-name">
        <div className="hero-ledger mono"><span>Personal portfolio / 01</span><span>Cairo, Egypt · 2026</span></div>
        <div className="hero-composition">
          <div className="hero-copy">
            <a className="credential-link mono hero-enter" href="#credentials"><i/> ISTQB® CTFL certified</a>
            <svg className="name-filters" width="0" height="0" aria-hidden="true">
              <defs>
                <filter id="hero-name-outline" x="-10%" y="-20%" width="120%" height="140%">
                  <feMorphology in="SourceAlpha" operator="dilate" radius="1" result="outer"/>
                  <feMorphology in="SourceAlpha" operator="erode" radius="1" result="inner"/>
                  <feComposite in="outer" in2="inner" operator="out" result="edge"/>
                  <feFlood className="name-outline-color"/>
                  <feComposite in2="edge" operator="in"/>
                </filter>
              </defs>
            </svg>
            <h1 id="hero-name" className="name"><span className="hero-enter word-first">Youssef</span>{' '}<span className="hero-enter word-last">Rabei</span></h1>
            <p className="professional-title hero-enter">{profile.role}</p>
            <p className="hero-intro hero-enter">{profile.intro}</p>
            <div className="actions hero-enter">
              <a className="button primary magnetic" href="#projects" onPointerMove={event => trackPointer(event, animated)} onPointerLeave={resetPointer}>Explore my work <ArrowUpRight size={16}/></a>
              <DownloadCV/>
            </div>
          </div>
          <QualityLoop motionEnabled={animated}/>
        </div>
        <div className="hero-footer mono"><span>Manual testing / API / Automation</span><a href="#about">Scroll to explore <ArrowDown size={12}/></a></div>
        <div className="index-strip">
          <a href="#credentials"><strong>ISTQB</strong><span>Foundation Level / v4</span></a>
          <a href="#projects"><strong>05</strong><span>Selected testing projects</span></a>
          <a href="#experience"><strong>Fawry</strong><span>Business Ops &amp; UAT</span></a>
        </div>
      </section>

      <Section id="about" label="01 / Profile" title="A quality-first mindset" animated={animated}>
        <div className="about-content">
          <p>I’m Youssef, an ISTQB-certified tester working across manual testing, API validation and browser automation. I design test cases, investigate defects and verify fixes, from the first requirement through regression testing</p>
          <TerminalSimulation animated={animated}/>
        </div>
      </Section>

      <Section id="projects" label="02 / Selected work" title="Selected projects" summary="Explore the scope, tools and testing deliverables of my practical projects" animated={animated}>
        <ProjectCollection animated={animated}/>
      </Section>

      <Section id="experience" label="03 / Professional experience" title="Experience" animated={animated}>
        <ol className="timeline">{experience.map(entry => <motion.li key={entry.company} initial={false} whileInView={animated ? {x:[-9,0]} : undefined} viewport={{ once:true }} transition={{duration:.45}}>
          <p className="mono timeline-date">{entry.dates}</p><div><h3>{entry.title}</h3><p className="company">{entry.company}</p></div><ul>{entry.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
        </motion.li>)}</ol>
      </Section>

      <Section id="skills" label="04 / Technical toolkit" title="Technical expertise" summary="Testing tools and practices across the software development lifecycle" animated={animated}>
        <Toolkit animated={animated}/>
      </Section>

      <Section id="credentials" label="05 / Credentials" title="Credentials" animated={animated}>
        <div className="credentials-grid">
          <article><p className="mono">Certification / {profile.credential.date}</p><h3>{profile.credential.title}</h3><p>{profile.credential.detail}</p></article>
          <article><p className="mono">Education / {profile.education.dates}</p><h3>{profile.education.title}</h3><p>{profile.education.university}</p><p>{profile.education.detail}</p></article>
          <article><p className="mono">Languages</p><h3>Arabic &amp; English</h3>{profile.languages.map(language => <p key={language}>{language}</p>)}</article>
        </div>
      </Section>

      <Section id="contact" label="06 / Get in touch" title="Let’s build quality together" animated={animated}>
        <p className="contact-intro">For QA opportunities or collaboration, connect on LinkedIn or explore my public work on GitHub</p>
        <div className="actions">
          <a className="button primary magnetic" href={profile.github} target="_blank" rel="noopener noreferrer" onPointerMove={event => trackPointer(event, animated)} onPointerLeave={resetPointer}>GitHub profile <ArrowUpRight size={16}/></a>
          <a className="button secondary" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn profile <ArrowUpRight size={16}/></a>
          <DownloadCV/>
        </div>
      </Section>
    </main>
    <footer className="wrap footer mono"><span>© 2026 {profile.name} · {profile.role}</span><a href="#home">Back to top <ArrowUp size={13}/></a></footer>
  </MotionConfig>
}
