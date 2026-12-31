import { mount } from 'svelte';
import '@fontsource/overused-grotesk/400.css';
import '@fontsource/overused-grotesk/500.css';
import '@fontsource/overused-grotesk/600.css';
import './app.css';
import App from './App.svelte';

document.documentElement.classList.remove('no-js');
document.documentElement.classList.add('js');

const app = mount(App, { target: document.getElementById('app') });

export default app;
