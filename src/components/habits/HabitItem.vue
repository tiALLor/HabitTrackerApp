<script setup lang="ts">
import { ref, computed } from 'vue';
import { onClickOutside } from '@vueuse/core';
import useHabitsStore from '@/stores/habits';

const habitsStore = useHabitsStore();

const props = defineProps({
  habit: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(['update_isActive', 'update_name']);

const isEdit = ref(false);

const isDelete = ref(false);

const isActive = computed({
  get: () => props.habit.isActive,
  set: newValue => emit('update_isActive', newValue),
});

const inputRef = ref(null);

// Detect click outside the input field
onClickOutside(inputRef, () => {
  isEdit.value = false;
});
</script>

<template>
  <td v-if="!isEdit" :class="{ disabled: !props.habit.isActive }" class="habit">
    {{ habit.name.toUpperCase() }}
  </td>
  <td v-if="!isEdit">
    <button type="button" name="edit" @click="isEdit = !isEdit">
      <span>&#9998;</span>
    </button>
  </td>
  <td v-else-if="isEdit" colspan="2">
    <label for="habit_name" />
    <input
      type="text"
      id="edit_habit_name"
      name="edit_habit_name"
      ref="inputRef"
      :value="props.habit.name"
      @keyup.enter="
        ($emit('update_name', $event.target.value), (isEdit = !isEdit))
      "
    />
  </td>
  <td>
    <label class="switch">
      <input type="checkbox" name="active" v-model="isActive" />
      <span class="slider round" />
    </label>
  </td>
  <td v-if="!isDelete" class="cell">
    <button type="button" name="delete" @click="isDelete = !isDelete">
      Delete
    </button>
  </td>
  <td v-if="isDelete" class="cell">
    <button type="button" @click="isDelete = !isDelete">❌</button>
    <button type="button" @click="habitsStore.removeHabit(habit.id)">✔️</button>
  </td>
</template>

<style scoped>
.disabled {
  color: rgb(69 68 68);
}

button {
  background-color: rgb(105 166 126);
  border: none;
  border-radius: 1rem;
  padding: 0.3rem;
  min-width: 5rem;
  height: 1.8rem;
  font-weight: bold;
}

input {
  height: 1.8rem;
  font-size: 1rem;
  border-radius: 1rem;
  padding: 0.3rem;
  border: none;
  min-width: 170px;
  max-width: 180px;
}

.switch {
  position: relative;
  display: inline-block;
  width: 5rem;
  height: 1.8rem;
}

.switch input {
  /* opacity: 0;
  width: 0;
  height: 0; */
  display: none;
}

.slider {
  position: absolute;

  /* cursor: pointer; */
  inset: 0;
  background-color: rgb(69 68 68);
  transition: 0.4s;
}

.slider::before {
  position: absolute;
  content: '';
  height: 1.3rem;
  width: 1.3rem;
  left: 0.4rem;
  bottom: 0.3rem;
  background-color: white;
  transition: 0.4s;
}

input:checked + .slider {
  background-color: rgb(105 166 126);
}

input:focus + .slider {
  box-shadow: 0 0 1px rgb(105 166 126) 196F3;
}

input:checked + .slider::before {
  transform: translateX(3rem);
}

/* Rounded sliders */
.slider.round {
  border-radius: 34px;
}

.slider.round::before {
  border-radius: 50%;
}

.cell {
  min-width: 162px;
  vertical-align: top;
}

td {
  vertical-align: top;
}

.habit {
  vertical-align: middle;
}

@media (width <= 600px) {
  button {
    padding: 0;
    min-width: 3rem;
    height: 1.8rem;
  }

  .switch {
    width: 4rem;
    height: 1.8rem;
  }

  .slider::before {
    height: 1.3rem;
    width: 1.3rem;
    left: 0.35rem;
    bottom: 0.25rem;
  }

  input:checked + .slider::before {
    transform: translateX(2rem);
  }

  .cell {
    min-width: 98px;
  }

  input {
    min-width: 100px;
    max-width: 120px;
  }
}
</style>
