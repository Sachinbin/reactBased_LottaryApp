import { useState } from "react"
import { genRandomNum, sum } from "./helper"
import "./lottary.css"

import Ticket from "./Ticket"


export default function LottaryTick({n,winningSum}){
    const [ticket ,setTicket]=useState(genRandomNum(n))
    const isWinLottery = sum(ticket)===winningSum;

    const buyTicket = () =>{
        setTicket(genRandomNum(3))
    }

    return(
        <div>
            <h1>Lottery Game</h1>
            <Ticket ticket={ticket}/>
            <div>
                <button onClick={buyTicket}>buy ticket</button>
                <p>{isWinLottery && "congaratulaions, you won"}</p>
            </div>
        </div>
    )
}