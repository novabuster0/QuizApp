export default function Btn({ name, handleClick }) {
    return (
        <div
            onClick={handleClick}
            className="bg-[#4174D9] w-max  h-15 p-5 flex justify-center items-center rounded-xl font-semibold text-white  text-3xl transition-all duration-200 hover:bg-[#0A4BCC]  border-[#4174D9] active:bg-[#00329E] active:border-4 active:text-[27px]"
        >
            <p className="flex justify-center items-center"> {name}</p>
        </div>
    );
}
