import './style.css' 
import React, { useState } from "react";
export const Header = ({onSubmitData}) =>{
     const [inputUserName, setInputUserName] = useState("");
     const [inputUserAge, setInputUserAge] = useState("");
     const [inputUserWeight, setInputUserWeight] = useState("");
     const [inputUserHeight, setInputUserHeight] = useState("");
    const handleSubmit = (e) => {
    e.preventDefault(); // stop page refresh
    onSubmitData([inputUserName,inputUserAge,inputUserHeight,inputUserWeight]); // send value to parent
    setInputUserAge("");
    setInputUserName("");
    setInputUserHeight("");
    setInputUserWeight(""); // clear input
  };
    return (
       <div style={{display:'block', padding:'2px' , margin: '5px'}}>
            <nav style={{display:'inline', padding:'5px' }}>
                <a href="" style={{padding:"7px" }}>Home</a>
                <a href="" style={{padding:"7px"}}>Calaend</a>
                <a href="" style={{padding:"7px"}}>About us</a>
                <a href="" style={{padding:"7px"}}>Contac us</a>
            </nav>
            <h1 style={{color:'#FB64B6', margin:'10px', padding:'10px'}}>Habit Tracker</h1>
            <div>
                <form style={{border:'1px solid green', backgroundColor:"#B9F8CF", padding:"20px", margin: "auto"}} onSubmit={handleSubmit}>
                    <div style={{display:"table"}}>
                    <div style={{display:'inline-grid', padding:"2px"}}>
                        <label>    User Name  :   </label>
                        <input type="text" placeholder="Enter your name Please" name="username" value={inputUserName} onChange={(e) => setInputUserName(e.target.value)} />
                        <label>User weight:</label>
                        <input type="text" placeholder='Enter your Weight please' name="userWeight" value ={inputUserWeight} onChange={(e) => setInputUserWeight(e.target.value)}/>
                    </div>
                    <div style={{display:'inline-grid', padding:"2px"}}>
                        <label> User age :</label>
                        <input type="text" placeholder='Enter your Age please' name="userAge" value ={inputUserAge} onChange={(e) => setInputUserAge(e.target.value)}/>
                        <label>User height:</label>
                        <input type="text" placeholder='Enter your height please' name="userheight" value={inputUserHeight} onChange={(e) => setInputUserHeight(e.target.value)}/>                   
                    </div>
                    <div style={{display: "flex", justifyContent: "center",  alignItems: "center"}}>
                        <button type="submit" style={{backgroundColor:'#8BE8AC', margin:"5px" , border: '2px #1B8841 solid',  alignItems:"center", borderRadius: '25%'}} onClick={()=>{
                            console.log(inputUserName,inputUserAge,inputUserHeight,inputUserWeight);
                        }} >Add</button>
                    </div>
                    </div>
                </form>
            </div>
       </div>
    )
}