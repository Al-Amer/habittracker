import React, { useState } from 'react';
import { HabitForm } from './HabitForm';
import { HabitList } from './HabitList';
import { Header } from './Header';
// import { HabitListItem } from './HabitListItem';
import { ReportUser } from './ReportUser';

export const ProgressActions = () =>{
      const [message, setMessage] = useState("");
      const [habits, setHabits] = useState([]);
    
      const handleDataFromHeader = (dateFromHeader)=>{
        setMessage(dateFromHeader);
        // console.log(dateFromHeader);
      };
      
      const addHabit = (name, goal) => {
        setHabits([
          ...habits,
          { id: Date.now(), name, goal, count: 0 }
        ]);
      };
      const increment = (id) => {
        setHabits(
        habits.map((h) =>
                h.id === id ? { ...h, count: h.count + 1 } : h
            )
            );
        };

    const decrement = (id) => {
        setHabits(
        habits.map((h) =>
            h.id === id && h.count > 0 ? { ...h, count: h.count - 1 } : h
        )
        );
    };

    
      return (
        <>
        <Header onSubmitData={handleDataFromHeader}></Header>
        <HabitForm addHabit={addHabit} />
        <HabitList
        habits={habits}
        increment={increment}
        decrement={decrement}
        />
        <ReportUser message={message} habits={habits}/>
        <button  style={{backgroundColor:'#8BE8AC', margin:"5px" , border: '2px #1B8841 solid',  alignItems:"center", borderRadius: '25%'}} onClick={()=>{
          console.log(habits);
          console.log(habits.length);
          window.alert(`name: ${message.userName} , Age: ${message.userAge}, `)
          
        }}>Report</button>
        </>
      )

    
}

// toDo 
// story the data in localstronge 
// befor line 13 we can story the data in localstronge