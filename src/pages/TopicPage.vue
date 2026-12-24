<script setup lang="ts">
import { getTopicBySlug, getTopics, LessonView, loadLesson, type Lesson } from '@/modules/topics'
import { computed, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps<{ slug: string }>()

const topics = getTopics()
const topic = computed(() => getTopicBySlug(props.slug, topics))

const isLoading = ref(false)
const lesson = ref<Lesson>()

watch(
  () => props.slug,
  async (slug) => {
    try {
      isLoading.value = true

      lesson.value = await loadLesson(slug)
    } finally {
      isLoading.value = false
    }
  },
  { immediate: true },
)
</script>

<template>
  <section v-if="topic">
    <p v-if="isLoading">Loading...</p>
    <template v-else>
      <h2>
        {{ topic.title }}
      </h2>

      <LessonView v-if="lesson" :lesson="lesson" />

      <p v-else>Lesson coming soon</p>
    </template>
  </section>
  <section v-else>
    <p>Topic not found</p>
    <RouterLink :to="{ name: 'topics' }">Back to topics</RouterLink>
  </section>
</template>

<style scoped></style>
