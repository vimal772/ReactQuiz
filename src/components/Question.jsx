import { useState } from "react";

import QuizTimer from './QuizTimer.jsx';
import Answers from './Answers.jsx';

import QUESTIONS from '../questions.js';

export default function Question({ 
    index, 
    onSelectAnswer, 
    onSkipAnswer 
}) {

    const [ answers, setAnswers ] = useState({
        selectedAnswer: null,
        isCorrect: null
    })

    let timer = 10000
    if (answers.selectedAnswer) {
        timer = 1000
    }
    if(answers.isCorrect !== null ) {
        timer = 2000
    }

    function handleSelect(answer) {
        setAnswers({
            selectedAnswer: answer,
            isCorrect: null
        })

        setTimeout(() => {
            setAnswers({
                selectedAnswer: answer,
                isCorrect: QUESTIONS[index].answers[0] === answer ? true : false
            })

            setTimeout(() => {
                onSelectAnswer(answer)
            }, 2000);
        }, 1000);
    }

    let answerState = ''
    if(answers.selectedAnswer && answers.isCorrect !== null) {
        answerState = answers.isCorrect ? 'correct' : 'wrong'
    } else if(answers.selectedAnswer) {
        answerState = 'answered'
    }

    return <div id='question'>
        <QuizTimer
            key={timer}
            timeout={timer}
            onTimeOut={ answers.selectedAnswer === '' ? onSkipAnswer : null }
            mode={answerState}
        />
        <h2>
            {QUESTIONS[index].text}
        </h2>
        <Answers
            answers={QUESTIONS[index].answers}
            selectedAnswer={answers.selectedAnswer}
            answerState={answerState}
            onSelect={handleSelect}
        />
    </div>
}