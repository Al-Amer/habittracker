export const HabitListItem = ({ habit, increment, decrement })=> {
    const complete = habit.count >= habit.goal
    return (
        <div style={{display:'block', padding:'2px' , margin: '5px', border:'1px solid green' ,backgroundColor: complete? 'blue' : "#B9F8CF" }}>
            <span style={{padding:'12px' , margin: '15px'}}>
                 {habit.name} : 
            </span>
            <div style={{display:'inline', padding:'2px' , margin: '5px'}}>
                <button type="submit" style={{backgroundColor:'#8BE8AC', margin:"5px" , border: '2px #1B8841 solid',  alignItems:"center", borderRadius: '25%'}} onClick={() => decrement(habit.id)} >-</button>
                <span style={{padding:'7px' , margin: '7px'}}>{habit.count}</span>
                <button type="submit" style={{backgroundColor:'#8BE8AC', margin:"5px" , border: '2px #1B8841 solid',  alignItems:"center", borderRadius: '25%'}} onClick={() => increment(habit.id)}>+</button>
            </div>
            <span style={{padding:'12px' , margin: '15px'}}>
                 = 
            </span>
            <span>
                {habit.goal}
            </span>
        </div>
    );
}


    //   const increment = (id) => {
    //     setHabits(
    //     habits.map((h) =>
    //             h.id === id ? { ...h, count: h.count + 1 } : h
    //         )
    //         );
    //     };

    // const decrement = (id) => {
    //     setHabits(
    //     habits.map((h) =>
    //         h.id === id && h.count > 0 ? { ...h, count: h.count - 1 } : h
    //     )
    //     );
    // };



