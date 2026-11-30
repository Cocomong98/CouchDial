import { createRoot } from 'react-dom/client';
import { App } from './App';
import './style.css';
import './demos.css';

const root = document.getElementById('root');
if (!root) throw new Error('Landing page root is missing');
createRoot(root).render(<App />);
