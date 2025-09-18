
const YellowHeaderBar = ({text}: {text: string}) => {
    return (
        <div className='relative w-fit h-fit'>
            <p className='text-black  font-medium work-sans
                bg-yellow-300 px-10 py-4 rounded-md uppercase
                max-sm:text-lg sm:text-lg md:text-2xl lg:text-4xl
                '>
                {text}
            </p>
            <span className='absolute border-[15px] border-b-transparent border-l-transparent border-r-transparent rotate-134 top-0 left-0'></span>
            <span className='absolute border-[15px] border-b-transparent border-l-transparent border-r-transparent rotate-314 bottom-[-6%] right-[-1%]'></span>
        </div>
    )
}

export default YellowHeaderBar;