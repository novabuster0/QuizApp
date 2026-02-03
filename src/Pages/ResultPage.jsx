import Btn from "../Components/Btn";

export default function ResultPage({ degree, fullMark, handleRestart }) {
    // if the full marks are lower than the current degree throw error
    if (degree > fullMark) {
        return (
            <div className="bg-[#E51717]  p-10 rounded-2xl text-center align-top">
                {
                    "error parsing degree OR fullMark Please enter a degree lower than or equal the full Mark"
                }
            </div>
        );
    }

    const bgColor = degree >= fullMark / 2 ? "#17E517" : "#E51717";
    // page
    return (
        <div className="w-screen h-screen gap-15 flex flex-col justify-start items-center pt-10">
            {/* main header */}
            <h1 className="text-center font-bold text-4xl ">Quiz Result</h1>
            {/* degree Board */}
            <div
                style={{ backgroundColor: bgColor }}
                className="w-100 h-100 flex flex-col justify-center items-center gap-15 rounded-3xl"
            >
                <p id="degree" className=" text-7xl font-bold text-white">
                    {degree + "/" + fullMark}
                </p>
                <p id="status" className="text-7xl text-white font-bold">
                    {degree < fullMark / 2 ? "Failed" : "Succeed"}
                </p>
            </div>
            {/* restart Btn */}
            <Btn name={"RestartQuiz"} handleClick={handleRestart} />
        </div>
    );
}
