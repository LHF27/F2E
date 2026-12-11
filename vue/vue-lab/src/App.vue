<script setup>
import { ref } from 'vue'
import SeparationOfConcerns from './modules/001-separation-of-concerns/SeparationOfConcerns.vue'

const demos = {
  '01-separation-of-concerns': SeparationOfConcerns,
}

const currentKey = ref('01-separation-of-concerns')
</script>

<template>
  <header style="padding: 12px; border-bottom: 1px solid #ccc; margin-bottom: 16px;">
    <label for="demo-select">切換練習案例：</label>
    <select id="demo-select" v-model="currentKey">
      <option v-for="(_, key) in demos" :key="key" :value="key">
        {{ key }}
      </option>
    </select>
  </header>

  <main>
    <component :is="demos[currentKey]" />
  </main>
</template>