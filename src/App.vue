<script setup lang="ts">
import Header from './presentation/views/component/Header.vue';
import { RouterView } from 'vue-router'
import { inject } from 'vue'
import { keycloakKey } from './keycloak'

const keycloak = inject(keycloakKey)!
const nom: string =
  keycloak.tokenParsed?.name ?? keycloak.tokenParsed?.preferred_username ?? 'utilisateur'

const sortir = () => keycloak.logout({ redirectUri: window.location.origin })
</script>

<template>
  <Header class="fixed top-0 left-0 right-0 w-full h-10" />
  <header>
    <span>Bonjour {{ nom }}</span>
    <button @click="sortir">Se déconnecter</button>
  </header>
  
  <RouterView/>
</template>

