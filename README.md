# Habit Tracker App

A **Habit Tracker App** built with Vue 3, TypeScript, Pinia, and Chart.js. This app helps users track their habits, visualize progress, and manage their goals effectively.

---

## Features

- **Habit Management**: Add, edit, activate/deactivate, and delete habits.
- **Progress Visualization**: View habit history using a bubble chart powered by Chart.js.
- **Local Storage Integration**: Automatically saves and loads habits and records from the browser's local storage.
- **Responsive Design**: Optimized for both desktop and mobile devices.
- **Error Handling**: Displays error messages for invalid operations.

---

## Technologies Used

- **Vue 3**: Frontend framework for building the user interface.
- **TypeScript**: Strongly typed JavaScript for better code quality.
- **Pinia**: State management for managing habits and records.
- **Chart.js**: For rendering interactive bubble charts.
- **date-fns**: For date formatting and manipulation.
- **uuid**: For generating unique IDs for habits.

---

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/habit-tracker-app.git
   cd habit-tracker-app

   ```

2. Install dependencies:
   npm install

3. Run the development server:
   npm run serve

4. Open the app in your browser:
   http://localhost:8080

## Project Structure

src/
├── components/
│ ├── tracker/
│ │ ├── TrackedHistory.vue # Bubble chart for habit history
│ │ ├── DatePicker.vue # Date picker for selecting date ranges
│ ├── ErrorToast.vue # Error notification component
├── stores/
│ ├── habits.ts # Pinia store for managing habits
│ ├── habitRecords.ts # Pinia store for managing habit records
│ ├── errors.ts # Error handling store
├── App.vue # Main app component
├── main.ts # App entry point
├── router.ts # Vue Router configuration

## Key Files

**src/stores/habits.ts**

Manages the list of habits and their states. Key functions include:

- getHabitsFromLS(): Loads habits from local storage.
- saveHabitsToLS(): Saves habits to local storage.
- addHabit(): Adds a new habit.
- removeHabit(): Removes a habit.
- setActiveHabit(): Activates or deactivates a habit.

**src/components/tracker/TrackedHistory.vue**
Displays a bubble chart of habit history using Chart.js. Key features:

- Dynamically adjusts bubble size based on screen width.
- Uses computed properties to generate chart data and options.

## Usage

1. Add a Habit:

- Navigate to the "Habits" page.
- Enter a habit name and optional target per week.
- Click "Add Habit".

2. Track Progress:

- View the "History" page to see a bubble chart of your habits.

3. Edit or Remove Habits:

- Use the habit list to edit names, activate/deactivate, or delete habits.

## License

This project is licensed under the MIT License. See the LICENSE file for details.
