export const ReportUser =({message, habits })=>{
    console.log("Report");
    console.log(message);
    console.log(habits);
    return (
        <div style={{backgroundColor:'#B9F8CF' ,margin:"10px"}}>
            <p>User name : {message.userName} , age: {message.userAge} </p>
            <p>height : {message.userHeight} , Weight: {message.userWeight} </p>
            <p>and your Habit it is : </p>
                {habits.map((habit) => (
                    <div style={{backgroundColor:'#07491eff',margin:"5px"}}>
                        <p style={{color:"whitesmoke"}}>habit : {habit.name} , and Goal :{habit.goal} and Count :{habit.count} </p>
                        </div>
                ))}
        </div>

    )
}


//  <p>and your Habit it is : </p>
//                 {habits.map((habit) => (
//                     <div style={{backgroundColor:'#07491eff',margin:"5px"}}>
//                         <p style={{color:"whitesmoke"}}>habit : {habit.name} , and Goal :{habit.goal} and Count :{habit.count} </p>
//                         </div>
    //   {habits.map((habit) => (
    //     <HabitListItem
    //       key={habit.id}
    //       habit={habit}
    //       increment={increment}
    //       decrement={decrement}
//                 ))}