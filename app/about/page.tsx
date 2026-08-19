import React from 'react'
import Image from 'next/image'


export default function AboutPage() {
  return (

    <>
    <div className='flex item-center text-center justify-center bg-red-900'>
      <div className='p-20 items-center justify-center bg-black-300'>
        <h1 className='text-red text-[60px]'>About Us </h1>
        <p>Welcome to our about page!</p>
      </div>
    </div>
    
    <section className='w-full relative h-[500px]'>
        <Image src={"/image/system 1.jpg"} alt=''
          fill
          priority
          className='object-cover' />

        <div className='relative z-10 flex justify-center items-center flex-col pt-40 gap-3 text-center'>
          <h1 className='text-[60px] text-white relative z-10 '>welcome to the book store</h1>
          <button className='bg-amber-300 w-46 h-10'>Get a Book</button>
        </div>

      </section>
      </>
  )
}