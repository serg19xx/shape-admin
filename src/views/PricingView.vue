<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

const { t } = useI18n()
const router = useRouter()

const handleSelectPlan = (plan: string) => {
  // TODO: Implement plan selection logic
  router.push('/register')
}
</script>

<template>
  <div class="min-h-screen bg-neutral-900 py-16 px-4">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-16">
        <h1 class="text-4xl font-bold text-white mb-4">
          {{ t('pricing.title', 'Choose your plan') }}
        </h1>
        <p class="text-xl text-gray-400">
          {{ t('pricing.subtitle', 'Select the perfect plan for your needs') }}
        </p>
      </div>

      <!-- Pricing Cards -->
      <div class="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        <!-- Basic Plan -->
        <div class="bg-neutral-800 rounded-lg p-8 border border-neutral-700">
          <h3 class="text-xl font-semibold text-white mb-4">{{ t('pricing.basic', 'Basic') }}</h3>
          <div class="text-3xl font-bold text-white mb-6">
            $9<span class="text-lg text-gray-400">/mo</span>
          </div>
          <ul class="space-y-4 mb-8">
            <li class="flex items-center text-gray-300">
              <svg
                class="w-5 h-5 text-green-500 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {{ t('pricing.feature1', 'Basic features') }}
            </li>
            <li class="flex items-center text-gray-300">
              <svg
                class="w-5 h-5 text-green-500 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {{ t('pricing.feature2', '5 projects') }}
            </li>
          </ul>
          <button
            @click="handleSelectPlan('basic')"
            class="w-full py-2 px-4 border border-transparent rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            {{ t('pricing.selectPlan', 'Select Plan') }}
          </button>
        </div>

        <!-- Pro Plan -->
        <div class="bg-neutral-800 rounded-lg p-8 border border-primary-500 transform scale-105">
          <div
            class="absolute top-0 right-0 bg-primary-500 text-white px-3 py-1 rounded-bl-lg rounded-tr-lg text-sm"
          >
            {{ t('pricing.popular', 'Popular') }}
          </div>
          <h3 class="text-xl font-semibold text-white mb-4">{{ t('pricing.pro', 'Pro') }}</h3>
          <div class="text-3xl font-bold text-white mb-6">
            $29<span class="text-lg text-gray-400">/mo</span>
          </div>
          <ul class="space-y-4 mb-8">
            <li class="flex items-center text-gray-300">
              <svg
                class="w-5 h-5 text-green-500 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {{ t('pricing.feature3', 'All Basic features') }}
            </li>
            <li class="flex items-center text-gray-300">
              <svg
                class="w-5 h-5 text-green-500 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {{ t('pricing.feature4', 'Unlimited projects') }}
            </li>
            <li class="flex items-center text-gray-300">
              <svg
                class="w-5 h-5 text-green-500 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {{ t('pricing.feature5', 'Priority support') }}
            </li>
          </ul>
          <button
            @click="handleSelectPlan('pro')"
            class="w-full py-2 px-4 border border-transparent rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            {{ t('pricing.selectPlan', 'Select Plan') }}
          </button>
        </div>

        <!-- Enterprise Plan -->
        <div class="bg-neutral-800 rounded-lg p-8 border border-neutral-700">
          <h3 class="text-xl font-semibold text-white mb-4">
            {{ t('pricing.enterprise', 'Enterprise') }}
          </h3>
          <div class="text-3xl font-bold text-white mb-6">
            $99<span class="text-lg text-gray-400">/mo</span>
          </div>
          <ul class="space-y-4 mb-8">
            <li class="flex items-center text-gray-300">
              <svg
                class="w-5 h-5 text-green-500 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {{ t('pricing.feature6', 'All Pro features') }}
            </li>
            <li class="flex items-center text-gray-300">
              <svg
                class="w-5 h-5 text-green-500 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {{ t('pricing.feature7', 'Custom solutions') }}
            </li>
            <li class="flex items-center text-gray-300">
              <svg
                class="w-5 h-5 text-green-500 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {{ t('pricing.feature8', 'Dedicated support') }}
            </li>
          </ul>
          <button
            @click="handleSelectPlan('enterprise')"
            class="w-full py-2 px-4 border border-transparent rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            {{ t('pricing.selectPlan', 'Select Plan') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
