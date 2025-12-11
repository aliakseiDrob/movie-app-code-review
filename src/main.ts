import './styles/style.css';

import App from './app/app';
import PageWrapperComponent from './app/page';

const root = document.querySelector<HTMLDivElement>('#app')!;

const app = new App(new PageWrapperComponent(), root);

app.start();
