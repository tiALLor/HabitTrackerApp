<script setup lang="ts">
defineProps<{
  msg?: string;
}>();
</script>

<template>
  <div>
    <h1>404 - Page Not Found</h1>
    <div v-if="msg">
      {{ msg }}
    </div>
    <br />
    <RouterLink to="/">Go back to default</RouterLink>
  </div>
</template>
