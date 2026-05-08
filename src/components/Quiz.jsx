import { useState } from 'react'

import QUESTIONS from '../questions.js';

export default function quiz() {

    const [userAnswers, setUserAnswers] = useState([])
    const activeQuesIndex = userAnswers.length

    const shuffledArray = QUESTIONS[activeQuesIndex].answers.sort(() => Math.random() - 0.5)
    function handleSelectAnswer(answer) {
        setUserAnswers(prevAnswers => {
            return [...prevAnswers, answer]
        })
    }

    return (
        <div id='quiz' >
            <div id='question'>
                <h2>
                    {QUESTIONS[activeQuesIndex].text}
                </h2>
                <ul id="answers">
                    {shuffledArray.map((option) => {
                        return (<li key={option} className='answer'>
                            <button onClick={() => handleSelectAnswer(option)}>
                                {option}
                            </button>
                        </li>)
                    })}
                </ul>
            </div>
        </div>
    )
}