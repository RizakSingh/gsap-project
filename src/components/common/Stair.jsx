import React from 'react'
import gsap from "gsap";
import { useGSAP } from '@gsap/react'
import{ useRef} from 'react'
const Stair = () => {
    const stairParentRef = useRef(null)
useGSAP(()=>{
  const tl = gsap.timeline()
  tl.to(stairParentRef.current,{
  display:'block'
})
tl.from('.stair',{
  height:0,

  stagger:{
    amount:-0.20
  }
})
tl.to('.stair',{
  y:'100%',

  stagger:{
    amount:-0.25
  }
})
tl.to(stairParentRef.current,{
  display:'none'
})
tl.to('.stair',{
  y:'0',


})
})
  return (
 <div ref={stairParentRef} className='h-screen w-full  fixed z-20 top-0'>
      <div className='h-screen w-full flex'>

        <div className='h-full stair w-1/9 bg-black'></div>
        <div className='h-full stair w-1/9 bg-black'></div>
        <div className='h-full stair w-1/9 bg-black'></div>
        <div className='h-full stair w-1/9 bg-black'></div>
        <div className='h-full stair w-1/9 bg-black'></div>
        <div className='h-full stair w-1/9 bg-black'></div>
        <div className='h-full stair w-1/9 bg-black'></div>
        <div className='h-full stair w-1/9 bg-black'></div>
        <div className='h-full stair w-1/9 bg-black'></div>
        </div>
        </div>
  )
}

export default Stair
