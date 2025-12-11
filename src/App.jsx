import Die from "./Die";
import { useState, useRef, useEffect } from 'react'
import { nanoid } from "nanoid";
import Header from "./Header";
import Confetti from 'react-confetti'

export default function App(){

  const [dice, setDice] = useState(() => generateAllNewDice())

  const containerRef = useRef(null)

  const buttonRef = useRef(null)

  const gameWon = dice.every(die => die.isHeld) &&
      dice.every(die => die.value === dice[0].value)

  useEffect(() => {
        if(gameWon && buttonRef.current !== null){
          buttonRef.current.focus()
        }
    }, [gameWon])

  function generateAllNewDice(){
    let newDice = []
    for(let i=0; i<10; i++){
      let val = Math.floor(Math.random() * 6) + 1
      newDice.push({
        value: val,
        isHeld: false,
        id: nanoid()
      })
    }
    return newDice
  }

  function rollNewDice(){
    setDice(oldDice => oldDice.map(die => {
      if(die.isHeld){
        return die
      }
      const newVal = Math.floor(Math.random() * 6) + 1
      return {...die, value: newVal}
    }))
  }

  function hold(id){
    console.log(`Clicked ${id}`)
    setDice(oldDice => oldDice.map(die => die.id === id ? {...die, isHeld: !die.isHeld} : die))
  }

  return(
    
    <main>  
      <div className="whitebg" ref={containerRef}>
        {gameWon && containerRef.current && (
          <Confetti
            width={containerRef.current.offsetWidth}
            height={containerRef.current.offsetHeight}
            recycle={true}  // Stop after one burst
            numberOfPieces={200}
          />
        )}
        <Header />
        <section className="dice-container">
          {dice.map(die => {
            return <Die key={die.id} value={die.value} isHeld={die.isHeld} hold={hold} id={die.id}/>
          })}
        </section>
        <button 
          className="roll-button"
          onClick={gameWon ? () => setDice(generateAllNewDice()) : rollNewDice}
          ref={buttonRef}>
          {gameWon ? 'New Game' : 'Roll'}
        </button>
      </div>
    </main>

  )
}