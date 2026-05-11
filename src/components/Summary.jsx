import QuizCompletdPng from '../assets/quiz-complete.png'

import QUESTIONS from "../questions.js";

export default function Summary({ userAnswers }) {
    const skippedArr = userAnswers.filter((answer) => answer === null)
    const correctArr = userAnswers.filter((answer, index) => answer === QUESTIONS[index].answers[0])

    const skippedPercentage = Math.round(skippedArr.length / userAnswers.length) * 100
    const correctPercentage = Math.round(correctArr.length / userAnswers.length) * 100
    const wrongPercentage = 100 - skippedPercentage - correctPercentage

    return (
        <div id="summary">
            <img src={QuizCompletdPng} alt="Quiz Completed" />
            <h2>Quiz Completed!</h2>
            <div id="summary-stats">
                <p>
                    <span className='number'>{skippedPercentage}%</span>
                    <span className='text'>Not Answered</span>
                </p>
                <p>
                    <span className='number'>{correctPercentage}%</span>
                    <span className='text'>Answered Correctly</span>
                </p>
                <p>
                    <span className='number'>{wrongPercentage}%</span>
                    <span className='text'>Answered Incorrectly</span>
                </p>
            </div>
            <ol>
                {userAnswers.map((answer, index) => {
                        let cssClass = 'user-answer'

                    if(answer === null ) {
                        cssClass += ' skipped'
                    } else if(answer === QUESTIONS[index].answers[0]) {
                        cssClass += ' correct'
                    } else {
                        cssClass += ' wrong'
                    }

                    return <li key={index}>
                        <h3>{index+1}</h3>
                        <p className="question">{QUESTIONS[index].text}</p>
                        <p className="user-answer">{answer ?? 'Skipped'}</p>
                    </li>
                })
                }
            </ol>
        </div>
    )
}