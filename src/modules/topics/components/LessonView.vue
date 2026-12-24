<script setup lang="ts">
import type { Lesson } from '../types/lesson.types'

defineProps<{ lesson: Lesson }>()
</script>

<template>
  <section>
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
</template>

<style scoped></style>
