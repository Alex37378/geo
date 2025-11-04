import React from "react"

export default function Timer ({isCor, isTrig, setIsLost}) {

    const [time, setTime] = React.useState(30)
    const [running, setRunning] = React.useState(true)

    React.useEffect(() => {
        if (!running) return;
        const interval = setInterval(() => {
            setTime(prev => prev - 1);
        }, 1000)
        
        return () => clearInterval(interval);
     });

    React.useEffect(() => {
        if (time <= 0) {
            setIsLost(true)
        }
     }, [time]);

     React.useEffect(() => {
        if (isCor)
            setTime(prev => prev + 3)
        else
            setTime(prev => prev - 3)
     }, [isTrig]);

    return (
        <h1>{time}s</h1>
    )
}