import { HabitListItem } from "./HabitListItem"

export const HabitList =({ habits, increment, decrement })=>{
    return (
    <div>
      {habits.map((habit) => (
        <HabitListItem
          key={habit.id}
          habit={habit}
          increment={increment}
          decrement={decrement}
        />
      ))}
    </div>
  );
}


//  <p>and your Habit it is : </p>
//                 {habits.map((habit) => (
//                     <div style={{backgroundColor:'#07491eff',margin:"5px"}}>
//                         <p style={{color:"whitesmoke"}}>habit : {habit.name} , and Goal :{habit.goal} and Count :{habit.count} </p>
//                         </div>
//                 ))}

