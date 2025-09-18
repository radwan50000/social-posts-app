import bgImg from '@/public/bg.png';
import YellowHeaderBar from "@/app/components/YellowHeaderBar";
import BlackHeaderBar from "@/app/components/BlackHeaderBar";

const HomeHeader = () => {
    console.log(bgImg.src);
    return (
        <header
            className='w-full h-fit py-16
            flex items-center justify-center flex-col bg-pink-600
            max-sm:gap-4 sm:gap-4 md:gap-4 lg:gap-8
            '
            style={{backgroundImage: `url("${bgImg.src}")`}}
        >
            <YellowHeaderBar text={'Pitch, Vote, and Grow'} />
            <BlackHeaderBar text={<p>Pitch Your Startup,<br/>Connect with Entrepreneurs</p>} />
            <p className='text-white font-medium text-center
                max-w-10/12
                max-sm:text-sm sm:text-sm lg:text-2xl
            '>
                Submit Ideas, Vote on Pitches, and Get Noticed in Virtual Competitions
            </p>
        </header>
    )
}

export default HomeHeader;