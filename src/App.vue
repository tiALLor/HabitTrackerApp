<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router';
import useHabitsStore from './stores/habits';
import useHabitRecordsStore from './stores/habitRecords';
import ErrorToast from './components/ErrorToast.vue';

const habitsStore = useHabitsStore();
habitsStore.getHabitsFromLS();

const habitRecordsStore = useHabitRecordsStore();
habitRecordsStore.getHabitRecordsFromLS();
</script>

<template>
  <header>
    <div>
      <h1>Habit Tracker App</h1>
    </div>

    <div class="wrapper">
      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/habits">Habits</RouterLink>
      </nav>
    </div>
  </header>

  <RouterView />
  <ErrorToast />
</template>

<style>
header {
  display: flex;
  place-items: center;
  flex-direction: column;
}

nav {
  width: 100%;
  font-size: 18px;
  text-align: center;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

.container-main {
  display: inline-flex;
  place-items: center;

  /* flex-direction: column;
  flex-wrap: nowrap; */
}

.container {
  display: inline-flex;

  /* flex-direction: row;
  flex-wrap: nowrap; */
  flex-flow: row wrap-reverse;
}

.container-grid {
  display: grid;
  place-items: center;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

@media (width >= 768px) {
  .container-main {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    margin: 2rem;
  }
}
</style>
