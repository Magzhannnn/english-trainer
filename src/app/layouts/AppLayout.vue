<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <h1>English Trainer</h1>
    <nav>
      <RouterLink :to="{ name: 'topics' }">Topics</RouterLink>
    </nav>
  </header>
  <main>
    <RouterView />
  </main>
</template>

<style></style>
