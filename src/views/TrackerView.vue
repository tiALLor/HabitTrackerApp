<script setup lang="ts">
import CalendarItem from '@/components/tracker/CalendarItem.vue';
import DayTracker from '@/components/tracker/TheDayTracker.vue';
import TrackedHistory from '@/components/tracker/TrackedHistory.vue';
</script>

<template>
  <main class="container-main">
    <div>
      <DayTracker />
    </div>
    <div class="container-local">
      <CalendarItem />
    </div>
  </main>
  <div>
    <TrackedHistory />
  </div>
</template>

<style scoped>
.container-local {
  display: inline-flex;
  place-items: center;
  flex-flow: column nowrap;
}
</style>
