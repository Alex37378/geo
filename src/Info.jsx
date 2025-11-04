import Timer from "/src/Timer.jsx"

export default function Info (props) {

    return (

        /* info section */
        <div className="info">
            <div className="pinkName">Countries that you didn't get: {props.countryArr.join(", ")}</div>
            {props.correct ? !props.isLost && <h2 className="good">Correct!</h2> : 
                !props.isLost && <h2 className="bad">Incorrect :/</h2>
            }
            {props.isLost && <h2 className="terrible">Game over...</h2>}
            {!props.isLost && 
                <Timer 
                    isCor = {props.correct} 
                    isTrig = {props.trigTimer} 
                    setIsLost={props.setIsLost}
                />
            }
            {props.isLost && <button onClick={props.newGame}>New Game</button>}
            <h3>Countries correct: {props.countriesCor}</h3>
        </div>
    );
}