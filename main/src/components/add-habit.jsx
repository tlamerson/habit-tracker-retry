import React from "react";
import { useState } from 'react';

function AddHabit({ onAdd }) {
    const [habit, setHabit] = useState({
        named: '',
        desc: '',
        status: false,
    })

    const handleChange = (e) => {
    const { name, value } = e.target;
    setHabit(prev => ({ ...prev, [name]: value }));
    };



    const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(habit);
    setHabit({
        named: '',
        desc: '',
        status: false,
    });
};

return (
    <form onSubmit={handleSubmit}>
        <input name="named" value={habit.named} onChange={handleChange} placeholder="Habit name" />

        <input name="desc" value={habit.desc} onChange={handleChange} placeholder="Description" />

        <button type="submit">Submit</button>
    </form>
)

};


export default AddHabit