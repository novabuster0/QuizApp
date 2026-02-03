import Question from "../Components/Question";
import Btn from "../Components/Btn";
import { useState } from "react";
import QuestionData from "../Data/QuestionsData.json";

//
//
export default function QuizPage({ handleSubmit }) {
    //
    // importing Question Data
    //
    const [questions, setQuestions] = useState(QuestionData);
    const [currentQuestion, setCurrentQuestion] = useState(questions[0]);

    const questionslength = questions.length;

    //
    // handle Functions
    //
    const handleNextBtn = (QuestionIndex) => {
        //
        // updating the qeustions
        //
        if (QuestionIndex < questionslength - 1) {
            //
            const QuestionUserAnswer = document.querySelector(
                'input[name="' + currentQuestion["Question"] + '"]:checked',
            )?.value;

            const newQuestions = [...questions];
            newQuestions[QuestionIndex]["userAnswer"] = QuestionUserAnswer;
            setQuestions(newQuestions);
            setCurrentQuestion(questions[QuestionIndex + 1]);
        } else {
            handleSubmit(questions);
        }
    };
    //
    //

    //
    // returned page
    //
    return (
        <div className="h-screen w-screen flex flex-col items-center gap-10  dark:bg-[#2A1241]">
            <h1
                id="main-name"
                className="text-center text-5xl font-bold dark:text-white"
            >
                HTML QUIZ
            </h1>
            <Question
                num={currentQuestion["noQuestion"]}
                q={currentQuestion["Question"]}
                choices={[...currentQuestion["choices"]]}
                answer={currentQuestion["answer"]}
            />
            <div id="btns" className=" flex justify-around">
                {/* <Btn name={"prev"} /> */}
                <Btn
                    name={
                        currentQuestion["noQuestion"] < questionslength - 1
                            ? "next"
                            : "submit"
                    }
                    handleClick={() => {
                        handleNextBtn(currentQuestion["noQuestion"]);
                    }}
                />
            </div>
        </div>
    );
}
