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
    <div>
      {{ errorCurrent?.message }}
    </div>
  </div>
</template>

<style scoped>
.error-toast {
  background-color: var(--color-background-gray);
  padding: 2rem;
  color: var(--color-text-red-1);
  font-size: 1rem;
  text-align: center;
  position: fixed;
  z-index: 999;
  top: 40%;
  left: 50%;
  width: 80%;
  border-radius: 16px;
  margin-left: -150px;
  border: 3px solid var(--color-border-violet-1);
}

button {
  background-color: rgb(105 166 126);
  border: 3px solid var(--color-border-violet-1);
  border-radius: 16px;
  cursor: pointer;
  border-style: solid;
  padding: 13px;
}
</style>
