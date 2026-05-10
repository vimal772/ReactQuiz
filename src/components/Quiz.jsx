import { useState, useCallback } from 'react'

import QUESTIONS from '../questions.js';
import Question from './Question.jsx';
import QuizCompletdPng from '../assets/quiz-complete.png'

export default function quiz() {
    const [answerState, setAnswerState] = useState('')
    const [userAnswers, setUserAnswers] = useState([])
    const activeQuesIndex =
        answerState === '' ?
            userAnswers.length :
            userAnswers.length - 1

    const isQuizOver = activeQuesIndex === QUESTIONS.length

    const handleSelectAnswer = useCallback(function handleSelectAnswer(answer) {
        setAnswerState('answered')
        setUserAnswers(prevAnswers => {
            return [...prevAnswers, answer]
        })
        setTimeout(() => {
            if (answer === QUESTIONS[activeQuesIndex].answers[0]) {
                setAnswerState('correct')
            } else {
                setAnswerState('wrong')
            }

            setTimeout(() => {
                setAnswerState('')
            }, 2000);
        }, 1000);

    }, [activeQuesIndex])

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

    return (
        <div id='quiz' >
            <Question
                key={activeQuesIndex}
                questionText={QUESTIONS[activeQuesIndex].text}
                answers={QUESTIONS[activeQuesIndex].answers}
                selectedAnswer={userAnswers[userAnswers.length - 1]}
                answerState={answerState}
                onSelectAnswer={handleSelectAnswer}
                onSkipAnswer={handleSkipAnswer}
            />
        </div>
    )
}