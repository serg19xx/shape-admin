<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const sections = [
  {
    title: t('docs.gettingStarted.title', 'Getting Started'),
    items: [
      {
        title: t('docs.gettingStarted.quickStart', 'Quick Start Guide'),
        content: t(
          'docs.gettingStarted.quickStartContent',
          'Learn how to get started with our platform in minutes.'
        ),
      },
      {
        title: t('docs.gettingStarted.installation', 'Installation'),
        content: t(
          'docs.gettingStarted.installationContent',
          'Step-by-step installation instructions for different environments.'
        ),
      },
    ],
  },
  {
    title: t('docs.features.title', 'Features'),
    items: [
      {
        title: t('docs.features.core', 'Core Features'),
        content: t(
          'docs.features.coreContent',
          'Explore the main features and capabilities of our platform.'
        ),
      },
      {
        title: t('docs.features.advanced', 'Advanced Usage'),
        content: t(
          'docs.features.advancedContent',
          'Deep dive into advanced features and customization options.'
        ),
      },
    ],
  },
  {
    title: t('docs.api.title', 'API Reference'),
    items: [
      {
        title: t('docs.api.overview', 'API Overview'),
        content: t(
          'docs.api.overviewContent',
          'General information about our API structure and usage.'
        ),
      },
      {
        title: t('docs.api.endpoints', 'Endpoints'),
        content: t(
          'docs.api.endpointsContent',
          'Detailed documentation of all available API endpoints.'
        ),
      },
    ],
  },
]
</script>

<template>
  <div class="min-h-screen bg-neutral-900 py-16 px-4">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-16">
        <h1 class="text-4xl font-bold text-white mb-4">
          {{ t('docs.title', 'Documentation') }}
        </h1>
        <p class="text-xl text-gray-400">
          {{ t('docs.subtitle', 'Everything you need to know about our platform') }}
        </p>
      </div>

      <!-- Documentation Content -->
      <div class="grid md:grid-cols-3 gap-8">
        <div v-for="(section, index) in sections" :key="index" class="space-y-6">
          <h2 class="text-2xl font-semibold text-white mb-6">{{ section.title }}</h2>
          <div
            v-for="(item, itemIndex) in section.items"
            :key="itemIndex"
            class="bg-neutral-800 rounded-lg p-6 border border-neutral-700"
          >
            <h3 class="text-xl font-medium text-white mb-3">{{ item.title }}</h3>
            <p class="text-gray-400">{{ item.content }}</p>
            <a href="#" class="inline-block mt-4 text-primary-500 hover:text-primary-400">
              {{ t('docs.readMore', 'Read more') }} →
            </a>
          </div>
        </div>
      </div>

      <!-- Search and Support Section -->
      <div class="mt-16 text-center">
        <div class="bg-neutral-800 rounded-lg p-8 border border-neutral-700 max-w-2xl mx-auto">
          <h3 class="text-xl font-semibold text-white mb-4">
            {{ t('docs.needHelp', 'Need help?') }}
          </h3>
          <p class="text-gray-400 mb-6">
            {{
              t(
                'docs.supportMessage',
                'Cannot find what you are looking for? Contact our support team.'
              )
            }}
          </p>
          <button
            class="bg-primary-600 text-white px-6 py-2 rounded-md hover:bg-primary-700 transition-colors"
          >
            {{ t('docs.contactSupport', 'Contact Support') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
