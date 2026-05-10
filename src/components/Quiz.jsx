import { useState, useCallback } from 'react'

import QUESTIONS from '../questions.js';
import QuizTimer from './QuizTimer.jsx';
import QuizCompletdPng from '../assets/quiz-complete.png'

export default function quiz() {

    const [userAnswers, setUserAnswers] = useState([])
    const activeQuesIndex = userAnswers.length

    const isQuizOver = activeQuesIndex === QUESTIONS.length

    const handleSelectAnswer = useCallback(function handleSelectAnswer(answer) {
        setUserAnswers(prevAnswers => {
            return [...prevAnswers, answer]
        })
    }, [])

    const handleSkipAnswer = useCallback(() => {
        handleSelectAnswer(null)
    }, [handleSelectAnswer])

    if (isQuizOver) {
        return (
            <div id="summary">
                <img src={QuizCompletdPng} alt="Quiz Completed" />
                <h2>Quiz Completed!</h2>
            </div>
        )
    }

    const shuffledArray = [...QUESTIONS[activeQuesIndex].answers]
    shuffledArray.sort(() => Math.random() - 0.5)

    return (
        <div id='quiz' >
            <div id='question'>
                <QuizTimer
                    key={activeQuesIndex}
                    timeout={10000}
                    onTimeOut={handleSkipAnswer}
                />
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