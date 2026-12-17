<script setup lang="ts">
import { getTopics } from '@/modules/topics'

const topics = getTopics()
</script>

<template>
  <h2>Topics</h2>
  <ul>
    <li v-for="topic in topics" :key="topic.slug">{{ topic.title }}</li>
  </ul>
</template>

<style scoped></style>
