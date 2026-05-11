import { useState, useCallback } from 'react'

import QUESTIONS from '../questions.js';
import Question from './Question.jsx';
import Summary from './Summary.jsx';

export default function quiz() {
    const [userAnswers, setUserAnswers] = useState([])
    const activeQuesIndex =
            userAnswers.length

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
            <Summary userAnswers={userAnswers} />
        )
    }

    return (
        <div id='quiz' >
            <Question
                key={activeQuesIndex}
                index={activeQuesIndex}
                onSelectAnswer={handleSelectAnswer}
                onSkipAnswer={handleSkipAnswer}
            />
        </div>
    )
}