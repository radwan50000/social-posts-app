import React from 'react';

const BlackHeaderBar = ({text}: {text: any}) => {


    return (
        <div className='mx-auto text-center bg-black font-bold text-white leading-[120%] work-sans
            w-fit max-w-11/12 mx-20 uppercase
            max-sm:py-4 sm:py-4 max-sm:px-2 sm:px-2
            lg:p-8
            max-sm:text-2xl sm:text-2xl md:text-4xl lg:text-7xl
        '>
            {text}
        </div>
    )
}

export default BlackHeaderBar;