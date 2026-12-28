<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <h2>Page not found</h2>
  <RouterLink :to="{ name: 'topics' }">Go to topics</RouterLink>
</template>
