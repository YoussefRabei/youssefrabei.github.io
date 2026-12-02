import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource/instrument-serif/latin-400-italic.css'
import './styles.css'
import { Portfolio } from './Portfolio'

createRoot(document.getElementById('root')!).render(<Portfolio />)
