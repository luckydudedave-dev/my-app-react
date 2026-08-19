import React from 'react'
import Image from 'next/image'
import Link from  'next/link'


 const nabar = () => {
  return (
    <div className='flex justify-between items-center p-10 '>
        <Image src={"/image/A.webp"} alt=''  width={20} height={20} />

        <nav className='gap-20 justify-between flex'>
               <Link href={"/"}>Home</Link>
               <Link href={"/about"}>about</Link>
               <Link href={"/contact"}>contact</Link>
               <Link href={"/blog"}>blog</Link>
        </nav>

        <div className='flex gap-4'>
            <button className='bg-yellow-300 w-20 h-7 rounded-sm'>signup</button>
            <button className='bg-red-300 w-20 h-7'>login</button>
        </div>
    </div>
    
  )
}

export default nabar
