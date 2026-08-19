import React from 'react'
import Image from 'next/image'

 const herosection = () => {
  return (
    <section className='w-full relative h-[500px]'>
        <Image src={"/image/food.jpg"} alt=''
        fill
        priority
        className='object-cover' />  
        
        <div className='relative z-10 flex justify-center items-center flex-col pt-40 gap-3 text-center'>
            <h1 className='text-[60px] text-white relative z-10 '>welcome to the book store</h1>
            <button className='bg-amber-300 w-46 h-10'>Get a Book</button>   
        </div>

    </section>
    
  )
}

export default herosection
