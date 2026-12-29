// import { createApp } from 'vue'
// import App from './App.vue'
// import { router } from './router/routes'
// import './assets/main.css'
// import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
// import { createPinia } from 'pinia'
// import keycloak, { keycloakKey } from './keycloak'

// keycloak
//   .init({ onLoad: 'login-required', pkceMethod: 'S256', checkLoginIframe: false })
//   .then((authenticated: boolean) => {
//     if (!authenticated) {
//       keycloak.login()
//       return
//     }

//     const app = createApp(App)
//     const pinia = createPinia()
//     pinia.use(piniaPluginPersistedstate)

//     app.use(pinia)
//     app.use(router)
//     app.provide(keycloakKey, keycloak)
//     app.mount('#app')

    
//     window.setInterval(() => {
//       keycloak.updateToken(60).catch(() => keycloak.login())
//     }, 30000)
//   })
//   .catch((e: unknown) => {
//     console.error('Erreur Keycloak', e)
//     document.body.innerHTML =
//       '<div style="padding:24px;font-family:sans-serif">Erreur d\'initialisation Keycloak. Vérifiez la console (F12) et Web origins.</div>'
//   })


  import { createApp } from 'vue'
import App from './App.vue';
import { router } from './router/routes.ts'
import './assets/main.css';
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
import { createPinia } from 'pinia';

const app=createApp(App);
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate);
app.use(pinia);
app.use(router);


app.mount('#app');