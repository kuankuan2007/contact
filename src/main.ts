import '@/styles/main.scss';
import '@/scripts/theme.ts';
import '@kuankuan/assist-2026/init';

import i18nInstance from './i18n';

import { createApp } from 'vue';
import App from './App.vue';
import { emitEvent } from './scripts/event';

window.addEventListener('error', (e) => {
  emitEvent(e.toString(), 'warn');
});

(() => {
  try {
    const path = window.location.pathname;
    if (path !== '/') {
      const hash = path.replace(/^\//, '#');
      const search = window.location.search;
      const newUrl = `/${search}${hash}`;
      history.replaceState(null, '', newUrl);
    }
  } catch {}
})();

const app = createApp(App);
app.use(i18nInstance.i18n);

app.mount('#app');
