<script setup lang="ts">
import { getTopicBySlug, getTopics } from '@/modules/topics'
import { computed } from 'vue'

const props = defineProps<{ slug: string }>()

const topics = getTopics()
const topic = computed(() => getTopicBySlug(props.slug, topics))
</script>

<template>
  <h2 v-if="topic">{{ topic.title }}</h2>
  <div v-else>
    <p>Topic not found</p>
  </div>
</template>

<style scoped></style>
