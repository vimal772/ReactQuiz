import quizLogo from "../assets/quiz-logo.png";

export default function Header() {
    return <header>
        <img src={quizLogo} alt="QUIZ LOGO"/>
        <h1>REACT QUIZ</h1>
    </header>
}