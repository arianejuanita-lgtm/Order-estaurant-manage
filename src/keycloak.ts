import Keycloak from 'keycloak-js'
import type { InjectionKey } from 'vue'

const keycloak = new Keycloak({
  url: import.meta.env.VITE_KEYCLOAK_URL,
  realm: import.meta.env.VITE_KEYCLOAK_REALM,
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID
})

export const keycloakKey: InjectionKey<Keycloak> = Symbol('keycloak')

export default keycloak