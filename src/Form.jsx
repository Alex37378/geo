export default function Form (props) {
    return (
        /*form*/
        <form className="form" onSubmit={props.handleSubmit}>
            <input 
                placeholder="e.g. Canada"
                value={props.input}
                onChange={(e) => props.setInput(e.target.value)}
                className="type"
            />
            <button className="sub" disabled={props.isLost}>Submit</button>
        </form>
    );
}

