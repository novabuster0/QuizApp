import Question from "./Components/Question";
import Btn from "./Components/Btn";
import ResultPage from "./Pages/ResultPage";
import QuizPage from "./Pages/QuizPage";

import { useEffect, useState } from "react";
function App() {
    const [isFinished, setIsFinished] = useState(false);
    const [finalDegree, setFinalDegree] = useState(0);
    const [fullMark, setFullMark] = useState(0);
    //
    // hanlde functions
    //
    const handleSubmit = (questions) => {
        let score = 0;
        questions.forEach((question) => {
            score += question["answer"] === question["userAnswer"];
        });
        setFinalDegree(score);
        setFullMark(questions.length);
        setIsFinished(true);
        // saving data in the localStorage (finaldegree ,fullmark,isfinished)
        localStorage.setItem("finalDegree", score);
        localStorage.setItem("fullMark", questions.length);
        localStorage.setItem("isFinished", true);
    };
    //
    const handleRestart = () => {
        setIsFinished(false);
        setFinalDegree(0);
        setFullMark(0);
        localStorage.setItem("finalDegree", 0);
        localStorage.setItem("fullMark", 0);
        localStorage.setItem("isFinished", false);
        window.location.reload();
    };
    //
    //loading the saved data in localstorage (finaldegree ,fullmark,isfinished)
    //
    useEffect(() => {
        setFinalDegree(JSON.parse(localStorage.getItem("finalDegree")) || 0);
        setFullMark(JSON.parse(localStorage.getItem("fullMark")) || 0);
        setIsFinished(JSON.parse(localStorage.getItem("isFinished")) || false);
    }, []);

    //
    //  main website page
    //
    return (
        <div>
            {isFinished ? (
                <ResultPage
                    degree={finalDegree}
                    fullMark={fullMark}
                    handleRestart={handleRestart}
                />
            ) : (
                <QuizPage handleSubmit={handleSubmit} />
            )}
            {/*  */}
        </div>
    );
}
export default App;
