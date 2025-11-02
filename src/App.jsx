import './App.css'
import Counter from './counter'
import Like from './likeButton'
import LottaryTick from './lottary'



function App() {
  

  return (
    <>
      
      <h1>states in JS</h1>
     <LottaryTick n={3} winningSum={15}/>
     
    </>
  )
}

export default App
