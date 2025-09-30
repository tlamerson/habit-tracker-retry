import { useState } from 'react'
import './App.css'
import AddHabit from './components/add-habit';

function App() {
  const [habits, setHabits] = useState([]);

  const addHabitToList = (newHabit) => {
    setHabits(prev => [... prev, newHabit]);
  }

  return (
    <>
    <h1>Habit Tracker</h1>
    <AddHabit onAdd={addHabitToList} />
    <ul>
      {habits.map((habit, index) =>(
        <li key={index}>
          <strong>{habit.named}</strong> : {habit.desc}
        </li>
      ))}
    </ul>
    </>
  )
}

export default App
