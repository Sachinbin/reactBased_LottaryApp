import { useState } from "react";

export default function Like(){
    let [isLike,setIslike]=useState(false)
    const incCount =()=>{
       setIslike(!isLike)
    }

    return(
        <div>
            <p onClick={incCount}>
                {isLike ? <i className="fa-regular fa-heart"></i>:<i className="fa-solid fa-heart"></i>}
            </p>
           
        </div>
    )

}
