<script setup lang="ts">
import { getTopicBySlug, getTopics, loadLesson, type Lesson } from '@/modules/topics'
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
      <section v-if="lesson">
        <p>{{ lesson.intro }}</p>

        <template v-if="lesson.timeExpressions.length > 0">
          <h3>Time expressions</h3>
          <ul>
            <li v-for="item in lesson.timeExpressions" :key="item">{{ item }}</li>
          </ul>
        </template>

        <template v-if="lesson.rules.length > 0">
          <h3>Rules</h3>
          <ul>
            <li v-for="rule in lesson.rules" :key="rule">{{ rule }}</li>
          </ul>
        </template>

        <section v-for="section in lesson.sections" :key="section.title">
          <h3>{{ section.title }}</h3>
          <ul>
            <li v-for="example in section.examples" :key="example.text">
              {{ example.kind }} → {{ example.text }}
            </li>
          </ul>
        </section>
      </section>

      <p v-else>Lesson coming soon</p>
    </template>
  </section>
  <section v-else>
    <p>Topic not found</p>
    <RouterLink :to="{ name: 'topics' }">Back to topics</RouterLink>
  </section>
</template>

<style scoped></style>
