'use client';

import Link from "next/link";
import Image from 'next/image';
import Button from '@/app/components/ButtonOne';
import github from '@/public/github_icon.svg';
import logout from '@/public/signout_icon.svg';
import '@/app/components/NavBar.css';

export default function NavAuth ({session} : {session : any}){

    let user = null

    if(session) {
        user = session?.user;
    }

    return (
        <div className='flex items-center
            max-sm:gap-2 sm:gap-2 lg:gap-4'>
            {
                session && session.user ?
                    <>
                        <Link href={'/posts/create'}>
                            <p className='create-post-btn hover:underline'>
                                Create
                            </p>
                        </Link>
                        <Button
                            icon={logout}
                            text={'Logout'}
                            action={false}
                            />

                        <Link href={`/user/${session?.user?.id}`}>
                            <Image
                                src={user !== null ? user.image : null}
                                alt={'User image'}
                                width={1000}
                                height={1000}
                                className={'user-img'}
                                priority={true}
                            />
                        </Link>
                    </>
                    :
                    <>
                        <span
                            className='navbar-text underline'
                        >
                            <span className={'text-pink-700'}>Let's </span> Sign In !
                        </span>
                        <Button
                            icon={github}
                            text={'Sign In'}
                            action={true}
                            />
                    </>
            }
        </div>
    )
}