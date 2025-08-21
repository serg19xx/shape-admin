// Augment Instruction: // Make changes only within this file. // Do not read or modify any other
files.
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const router = useRouter()

const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)

const handleRegister = async () => {
  try {
    loading.value = true
    // TODO: Add registration logic here
    await router.push('/editor')
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-neutral-900 px-4">
    <div class="w-full max-w-md">
      <h2 class="text-3xl font-bold text-center text-white mb-8">{{ t('auth.register') }}</h2>

      <form @submit.prevent="handleRegister" class="space-y-6">
        <div>
          <label class="block text-sm font-medium text-gray-200">Email</label>
          <input
            type="email"
            v-model="email"
            required
            class="mt-1 block w-full rounded border-gray-600 bg-neutral-800 text-white shadow-sm focus:border-primary-500 focus:ring-primary-500"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-200">{{ t('auth.password') }}</label>
          <input
            type="password"
            v-model="password"
            required
            class="mt-1 block w-full rounded border-gray-600 bg-neutral-800 text-white shadow-sm focus:border-primary-500 focus:ring-primary-500"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-200">{{ t('auth.password') }}</label>
          <input
            type="password"
            v-model="confirmPassword"
            required
            class="mt-1 block w-full rounded border-gray-600 bg-neutral-800 text-white shadow-sm focus:border-primary-500 focus:ring-primary-500"
          />
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
        >
          {{ loading ? 'Loading...' : t('nav.register') }}
        </button>

        <div class="text-center">
          <router-link to="/login" class="text-sm text-primary-400 hover:text-primary-300">
            {{ t('nav.login') }}
          </router-link>
        </div>
      </form>
    </div>
  </div>
</template>
