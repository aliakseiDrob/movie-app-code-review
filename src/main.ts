import './styles/style.css';

import App from './app/app';
import { PageWrapper } from './app/page';

const root = document.querySelector<HTMLDivElement>('#app')!;

const app = new App(PageWrapper(), root);

app.start();
