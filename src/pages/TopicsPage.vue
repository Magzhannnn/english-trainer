<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { getTopicGroups, getTopics } from '@/modules/topics'

const topics = getTopics()
const groups = getTopicGroups(topics)
</script>

<template>
  <h2>Topics</h2>
  <section v-for="group in groups" :key="group.level">
    <h3>{{ group.level }}</h3>
    <ul>
      <li v-for="topic in group.topics" :key="topic.slug">
        <RouterLink :to="{ name: 'topic', params: { slug: topic.slug } }">{{
          topic.title
        }}</RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped></style>
