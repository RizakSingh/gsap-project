import React from 'react'
import Video from '../components/home/Video'
import Hometoptext from '../components/home/Hometoptext'
import Homebottomtext from '../components/home/Homebottomtext'
import { FaDove } from 'react-icons/fa'

const Home = () => {
  return ( 
   < div>
    <div className=" h-screen w-screen fixed">
        <Video></Video>
    </div>
    <div className='relative h-screen w-screen  flex flex-col justify-between overflow-hidden  '>
        <Hometoptext></Hometoptext>
        <Homebottomtext></Homebottomtext>
    </div>
    </div>
   
       


  
  )
}

export default Home
