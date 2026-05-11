import { useRef } from "react";

export default function answers({ answers, selectedAnswer, answerState, onSelect }) {

    const shuffledArray = useRef()

        if(!shuffledArray.current) {
        shuffledArray.current = [...answers]
        shuffledArray.current.sort(() => Math.random() - 0.5)
    }

    return <ul id="answers">
        {shuffledArray.current.map((option) => {
            const isSelected = option === selectedAnswer
            let cssClass = ''

            if (isSelected && answerState === 'answered') {
                cssClass = 'selected'
            }

            if (isSelected && (answerState === 'correct' || answerState === 'wrong')) {
                cssClass = answerState;
            }

            return (<li key={option} className='answer'>
                <button onClick={() => onSelect(option)} className={cssClass} disabled={answerState !== ''}>
                    {option}
                </button>
            </li>)
        })}
    </ul>
}