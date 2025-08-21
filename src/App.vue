// Augment: This file is stable. Do not modify.
<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'

const { t, locale, availableLocales } = useI18n()
const route = useRoute()

const switchLanguage = (lang: string) => {
  locale.value = lang
}

const isEditor = computed(() => route.name === 'editor')
</script>

<template>
  <div class="min-h-screen bg-neutral-900 text-white">
    <!-- Header with language switcher -->
    <header v-if="!isEditor" class="bg-neutral-800 border-b border-neutral-700">
      <div class="container mx-auto px-4 py-4 flex justify-between items-center">
        <nav class="flex gap-4">
          <RouterLink to="/" class="hover:text-primary-400">{{ t('nav.home') }}</RouterLink>
          <RouterLink to="/pricing" class="hover:text-primary-400">{{
            t('nav.pricing')
          }}</RouterLink>
          <RouterLink to="/docs" class="hover:text-primary-400">{{ t('nav.docs') }}</RouterLink>
        </nav>

        <div class="flex items-center gap-4">
          <!-- Language Switcher -->
          <div class="flex gap-2">
            <button
              v-for="lang in availableLocales"
              :key="lang"
              @click="switchLanguage(lang)"
              class="px-2 py-1 rounded"
              :class="locale === lang ? 'bg-primary-600' : 'hover:bg-neutral-700'"
            >
              {{ lang.toUpperCase() }}
            </button>
          </div>

          <!-- Auth Links -->
          <RouterLink to="/login" class="hover:text-primary-400">{{ t('nav.login') }}</RouterLink>
          <RouterLink to="/register" class="bg-primary-600 px-4 py-2 rounded hover:bg-primary-700">
            {{ t('nav.register') }}
          </RouterLink>
        </div>
      </div>
    </header>

    <RouterView />
  </div>
</template>
