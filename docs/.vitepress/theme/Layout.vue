<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import MissingPage from './components/MissingPage.vue'
</script>

<template>
  <DefaultTheme.Layout>
    <template #not-found><MissingPage /></template>
  </DefaultTheme.Layout>
</template>
