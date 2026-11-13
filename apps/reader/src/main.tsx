import '@fontsource/lexend/latin-400.css';
import '@fontsource/lexend/latin-500.css';
import '@fontsource/lexend/latin-ext-400.css';
import '@fontsource/lexend/latin-ext-500.css';
import './styles.css';
import { render } from 'preact';
import { App } from './app.js';

// Długie przytrzymanie na Androidzie otwiera menu kontekstowe – w aplikacji dla dziecka nigdy (PRD §4).
document.addEventListener('contextmenu', (e) => e.preventDefault());

const korzen = document.getElementById('app');
if (korzen) render(<App />, korzen);
