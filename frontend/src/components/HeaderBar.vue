<template>
<header>
  <img class="logo" src="/res/svg/logo.svg" alt="vueno" />
  <a href="#" @click="toggleTheme" :class="darkMode ? 'toggleTheme toggle on' : 'toggleTheme toggle'"><span class="fas fa-sun" /></a>
  <a href="#" @click="toggleTheme" :class="!darkMode ? 'toggleTheme toggle on' : 'toggleTheme toggle'"><span class="fas fa-moon" /></a>
  <button type="button" class="language-switch" :aria-label="t('Sprache wechseln')" @click="toggleLanguage">{{ language === 'de' ? 'EN' : 'DE' }}</button>
  <a v-if="gameLoadedWithPlayer && currentView !== 'switch-device'" :class="currentView !== 'chat' ? 'chatToggle toggle on' : 'chatToggle toggle'" href="#" @click="showChat()"><span class="fas fa-comment" /></a>
  <a v-if="gameLoadedWithPlayer" :class="currentView === 'chat' ? 'chatToggle toggle on' : 'chatToggle toggle'" href="#" @click="hideChat()"><span class="fas fa-arrow-left" /></a>
  <div id="newMessages" v-if="(currentView === 'running' || currentView === 'set_players') && readMessages < gameState.game.messages.length" />
</header>
</template>
<script lang="ts">
import type { PropType } from 'vue'
import type { LegacyApp } from './appContext'
import { appContextMixin } from './appContext'
import { setLocale } from '../i18n'
export default {
  name: 'HeaderBar',
  mixins: [appContextMixin],
  methods: {
    toggleLanguage() { setLocale(this.language === 'de' ? 'en' : 'de') },
  },
}
</script>
