import { useState } from "react";

export const HabitForm = ({addHabit}) =>{

    const [name, setName] = useState("");
    const [goal, setGoal] = useState("");
    const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !goal) return;
    addHabit(name, parseInt(goal));
    setName("");
    setGoal("");
    // console.log(`name :${name} , goal: ${goal}`);
  };
    return (
        <div style={{  margin:"10px"}} onSubmit={handleSubmit}>
            <form action="" style={{backgroundColor:'#B9F8CF' ,margin:"10px"}}>
                <div style={{display:"table"}}>
                <div style={{display:'inline-grid'}}>
                    <label style={{border:'10pxl', margin:"5px"}}> Habit Name : </label>
                    <br />
                    <label style={{border:'pxl', margin:"5px"}}>Goal :</label>
                </div>
                <div style={{display:'inline-grid'}}>
                    <input type="text" placeholder="Enter Habit Name heir Please"  style={{margin:"5px" }} value={name}
        onChange={(e) => setName(e.target.value)}/>
                    <br />
                    <input type="number" placeholder="Enter the Goal heir please" style={{margin:"5px"}} value={goal}
        min="1"
        onChange={(e) => setGoal(e.target.value)}/>
                </div>
                <br />
                <div style={{display: "flex", justifyContent: "center",  alignItems: "center"}}>
                     <button type="submit" style={{backgroundColor:'#8BE8AC', margin:"5px" , border: '2px #1B8841 solid',  alignItems:"center", borderRadius: '25%' }} onClick={handleSubmit} >Add</button>
                </div>
               </div>
            </form>
        </div>
    )
}

// display:'block',