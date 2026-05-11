import { useState, useEffect } from "react";

export default function QuizTimer({ timeout, onTimeOut, mode }) {
    const [remainingTime, setRemainingTime] = useState(timeout)
    useEffect(() => {
        const timeoutId = setTimeout(onTimeOut, timeout);
        return () => {
            clearTimeout(timeoutId)
        }
    }, [timeout, onTimeOut])

    useEffect(
        () => {
            const intervalId = setInterval(() => {
                setRemainingTime(prevTime => prevTime - 100)
            }, 100);

            return () => { clearInterval(intervalId) }
        }, []
    )

    return <progress 
                id='question-time' 
                max={timeout} 
                value={remainingTime} 
                className={mode} 
            />
}