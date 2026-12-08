<template>
  <!-- legalHint -->
              <div id="legalHint" v-if="currentView === 'start'">
                  {{ t('Privates Projekt von Johanna Herrmann. Nicht mit dem Original UNO oder dessen Rechteinhaber Mattel verbunden.') }}
              </div>
</template>

<script lang="ts">
import type { PropType } from 'vue'
import type { LegacyApp } from './appContext'
import { appContextMixin } from './appContext'

export default {
  props: { app: { type: Object as PropType<LegacyApp>, required: true } },
  name: 'LegalHintView',
  mixins: [appContextMixin],
}
</script>
