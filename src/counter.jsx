import { useState } from "react";

export default function Counter(){
   let [count , setCount]=useState(0)
   console.log("component is rerender")
    
    function incrCount(){
        // count+=1;
        // setCount(count+1);
        // setCount(count+1);
        // console.log(count)
        // setCount((currCount)=>{
        //     return currCount+1;
        // })
        //  setCount((currCount)=>{
        //     return currCount+1;
        // })
        setCount(25)
    }

    return(
        <div>
            <h1>count = {count}</h1>
            <button onClick={incrCount}>increase count</button>
        </div>
    )
}








