export default function Question({
    num,
    q,
    choices,
    answer,
    handlechoiceChange,
}) {
    return (
        <div className="w-170 h-120 flex flex-col gap-3 p-5 rounded-2xl bg-[#D9D9D9] dark:bg-indigo-900">
            <p className="flex justify-center text-2xl font-semibold dark:text-gray-300">
                {"Question number " + num}
            </p>
            <p className="text-2xl font-medium pl-2 dark:text-gray-300">{q}</p>
            <div className="flex flex-col gap-5">
                {choices.map((choice) => {
                    return (
                        <Choice
                            text={choice}
                            q={q}
                            handlechoiceChange={handlechoiceChange}
                        />
                    );
                })}
            </div>
        </div>
    );
}
function Choice({ text, q, handlechoiceChange }) {
    return (
        <label
            className="hover:cursor-pointer bg-white p-5 rounded-2xl select-none transition-all  hover:bg-[#A68DD9] has-[input:checked]:bg-[#5A33A6] has-[input:checked]:border-4 has-[input:checked]:text-white border-white dark:bg-[#5A33A6] dark:text-white dark:has-[input:checked]:bg-gray-400 dark:has-[input:checked]:text-gray-900"
            htmlFor={text}
        >
            <div className="">
                <input
                    type="radio"
                    name={q}
                    id={text}
                    value={text}
                    className="appearance-none"
                />
                <span className="text-xl font-semibold tracking-wider pl-5">
                    {text}
                </span>
            </div>
        </label>
    );
}
