import Image from 'next/image';
import {signIn , signOut} from 'next-auth/react';

const ButtonOne = ({icon , text , action} : {icon: string , text: string , action: boolean }) => {
    return (
        action ?
        <div
            className='w-fit h-fit
                flex flex-row items-center justify-center
                border-t-2 border-l-2 border-r-4 border-b-4
                border-black rounded-md  cursor-pointer
                transition duration-350 ease-in-out
                bg-white hover:bg-gray-100 text-black
                lg:px-4 lg:py-2
                max-sm:px-2 sm:px-2 max-sm:py-2 sm:py-2
                max-sm:gap-1 sm:gap-1 lg:gap-2;

            '
            onClick = {() => signIn('github')}
        >
            <Image
                src={icon}
                alt={`${text} image`}
                width={30}
                height={30}
                className={'btn-icon'}
                priority
                />
            <p className='btn-text'>
                {text}
            </p>
        </div>
        :
        <div
            className='btn-text text-pink-700 cursor-pointer work-sans hover:underline
                max-sm:text-[1rem] sm:text-[1rem] lg:text-[1.5rem]'
            onClick={() => signOut()}
        >
            <p className={'inline'}>{text}</p>
        </div>
    )
}


export default ButtonOne;