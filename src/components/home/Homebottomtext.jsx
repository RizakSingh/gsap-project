import React from 'react'
import { CiGlobe } from "react-icons/ci";
import { Link } from 'react-router';
const Homebottomtext = () => {
  return (
<div className='flex justify-between g-0 items-center m-2 font-[font1]  '>  
<div className='time flex gap-2 mt-30 justify-center items-end'>
<div className='icon text-4xl'><CiGlobe /></div>
<div className='timetext text-2xl'>Monteral </div>
</div>

<div className='mid flex gap-2 ml-20 mt-10 font-[font1]'>
<Link className='text-[5vw] border-5 border-white rounded-full px-8 uppercase hover:border-green-400 hover:text-green-400'to='/projects'>PROJECTS</Link>
<Link className='text-[5vw] border-5 border-white rounded-full px-8 uppercase hover:border-green-400 hover:text-green-400'to='/agency'>AGENCY</Link>
</div>
<div className='upertext text-sm relative bottom-40  '>
                K72 is an agency that builds brands <br /> from every angle. Today, tomorrow and years <br /> from now. We think the best sparks fly when <br /> comfort zones get left behind and friction <br /> infuses our strategies, brands and <br /> communications with real feeling. We’re <br /> transparent, honest and say what we mean, <br /> and when we believe in something, we’re all <br /> in.

 </div>
    </div>
  )
}

export default Homebottomtext
