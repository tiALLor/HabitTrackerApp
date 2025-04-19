<script setup lang="ts">
import { ref, watch } from 'vue';
import { errorCurrent } from '../stores/errors';

const isDisplayed = ref(false);

watch(errorCurrent, () => {
  isDisplayed.value = true;
});
</script>

<template>
  <div v-if="isDisplayed" class="error-toast">
    <button type="button" @click="isDisplayed = false">✖️</button>
    {{ errorCurrent?.message }}
  </div>
</template>

<style scoped>
.error-toast {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  background-color: rgb(141 136 145);
  padding: 1rem;
  color: rgb(62 49 107);
  font-size: 1rem;
  text-align: center;
}

button {
  background-color: rgb(105 166 126);
  border: 2px solid rgb(62 49 107);
  border-radius: 4px;
}
</style>
