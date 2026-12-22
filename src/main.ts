import { createApp } from 'vue'
import App from './App.vue';
import { router } from './router/routes.ts'
import './assets/main.css';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { createPinia } from 'pinia';
import keycloak, { keycloakKey } from './keycloak'

keycloak
  .init({ onLoad: 'login-required', pkceMethod: 'S256', checkLoginIframe: false })
  .then((authenticated: boolean) => {
    if (!authenticated) {
      window.location.reload()
      return
    }

    createApp(App).provide(keycloakKey, keycloak).mount('#app')

    // renouvelle le token avant son expiration (il dure 5 minutes)
    setInterval(() => {
      keycloak.updateToken(60).catch(() => keycloak.login())
    }, 30000)
  })
  .catch((e: unknown) => console.error('Erreur Keycloak', e))

const app=createApp(App);
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate);
app.use(pinia);
app.use(router);


app.mount('#app');
