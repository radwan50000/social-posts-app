import Image from 'next/image';
import Link from 'next/link';
import {auth} from '@/app/auth';
import '@/app/components/NavBar.css'
import logo from '@/public/logo.svg';
import NavAuth from "@/app/components/NavAuth";

export default async function NavBar() {
    const session = await auth();

    return (
        <nav
            className='w-full h-fit bg-white flex items-center justify-center
                max-sm:py-3 sm:py-3 md:py-4 lg:py-8
            '
        >
            <div
                className='w-11/12 h-fit flex flex-row justify-between items-center'
            >
                <Link
                    href='/'
                    className='w-fit'
                >
                    <Image
                        src={logo.src}
                        alt='Logo Image'
                        className='navbar-logo'
                        width={144}
                        height={80}
                        priority
                    />
                </Link>
                <NavAuth session={session} />
            </div>
        </nav>
    )
}