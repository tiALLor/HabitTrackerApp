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
    <div class="centered">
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
h1 {
  font-size: x-large;
}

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
  flex-flow: column nowrap;
}

.container {
  display: inline-flex;
  flex-flow: row wrap-reverse;
}

.container-grid {
  display: grid;
  place-items: end center;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.centered {
  text-align: center;
}

@media (width >= 768px) {
  .container-main {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 30px;
    margin: 20px;
    flex-grow: 0;
  }
}
</style>
