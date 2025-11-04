import React from "react"
import data from "/src/data.js"
import Info from "/src/Info.jsx"
import Form from "/src/Form.jsx"
import Map from "/src/Map.jsx"

function App() {

  const [correct, setCorrect] = React.useState(false)
  const [currentCountry, setCurrentCountry] = React.useState(randomCountry())
  const [input, setInput] = React.useState("")
  const [trigTimer, setTrigTimer] = React.useState(0)
  const [isLost, setIsLost] = React.useState(false)
  const [countriesCor, setCountriesCor] = React.useState(0)
  const [countryArr, setCountryArr] = React.useState([])

  function randomCountry () {
    let randIndex = Math.floor(Math.random() * data.length)
    return data[randIndex]
  }

  function checkInput() {
    let compare1 = input.toLowerCase().replace(/\s+/g, "");
    let compare2 = currentCountry.toLowerCase().replace(/\s+/g, "");

    if (compare2 === "unitedstatesofamerica") {
      if (compare1 === "usa")
        return true
    }
    else if (compare2 === "unitedkingdom") {
      if (compare1 === "uk")
        return true
    }
    else if (compare2 === "unitedarabemirates") {
      if (compare1 === "uae")
        return true
    }
    else if (compare2 === "w.sahara") {
      if (compare1 === "westernsahara")
        return true
    }
    else if (compare2 === "dem.rep.congo") {
      if (compare1 === "democraticrepublicofthecongo" || compare1 === "drc")
        return true
    }
    else if (compare2 === "dominicanrep.") {
      if (compare1 === "dominicanrepublic")
        return true
    }
    else if (compare2 === "centralafricanrep.") {
      if (compare1 === "centralafricanrepublic")
        return true
    }

    return compare1 === compare2
  }

  function handleSubmit (event){
    event.preventDefault()
    setTrigTimer(prev => prev + 1)

    if (checkInput()) {
      setCorrect(true)
      setCountriesCor(prev => prev + 1)
    }
    else {
      setCorrect(false)
      setCountryArr(prev => [...prev, currentCountry])
    }

    setCurrentCountry(randomCountry())

    setInput('')
  }

  function newGame () {
    setIsLost(false)
    setCorrect(false)
    setCurrentCountry(randomCountry())
    setInput("")
    setCountriesCor(0)
    setCountryArr([])
  }
  
  return (
    <>
      <div className="top-section">
        <Map 
          isLost={isLost} 
          currentCountry={currentCountry} 
          countryArr={countryArr}
        />
        <Info
          countryArr={countryArr}
          isLost={isLost} 
          correct={correct}
          trigTimer = {trigTimer}
          setIsLost = {setIsLost}
          newGame = {newGame}
          countriesCor = {countriesCor}
        />
      </div>
      <Form
        handleSubmit = {handleSubmit}
        input = {input}
        setInput = {setInput}
        isLost={isLost} 
      />
    </>
  );
}

export default App;