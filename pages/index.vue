<script setup lang="ts">
import { eventBasic, eventLocation } from '~/config/seo.config'

useSchemaOrg([eventLocation, eventBasic])

useSeoMeta({
  title: 'v-conf Taiwan 2026｜Vue.js',
  titleTemplate: '%s',
  description:
    'v-conf Taiwan 2026 已於 2026 年 10 月 17 日在台北政大公企中心舉辦，由 Vue.js Taiwan 主辦。六場議程涵蓋 Vue、Vite 與現代前端工具鏈，議程簡報、共筆與活動花絮皆已上線。',
})
</script>

<template>
  <main>
    <HomeHero />
    <LazyHomeCountdown hydrate-on-visible />
    <HomeSpeakers />
    <LazyHomeSponsorSection hydrate-on-visible />
  </main>
</template>
