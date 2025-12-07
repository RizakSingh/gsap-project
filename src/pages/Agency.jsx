import React from 'react'

const Agency = () => {
  return (
    <div>
      {/* IMAGE BOX */}
      <div className='h-[20vw] w-[15vw] rounded-3xl absolute top-45 left-[30vw]'>
        <img 
          src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7" 
          alt="" 
          className="h-full w-full object-cover rounded-3xl"
        />
      </div>

      {/* TEXT SECTION */}
      <div className='relative font-[font2]'>
        <div className='mt-[55vh]'>
          <h1 className='text-[20vw] text-center uppercase leading-[17vw]'>
            SEVEN7Y <br /> TWO
          </h1>
        </div>

        <div className='pl-[40%] mt-20'>
          <p className='text-6xl'>
            We’re inquisitive and open-minded, and we make sure creativity crowds out ego from every corner.
            A brand is a living thing, with values, a personality and a story. If we ignore that, we can
            achieve short-term success, but not influence that goes the distance. We bring that perspective
            to every brand story we help tell.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Agency
