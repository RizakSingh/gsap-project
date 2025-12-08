import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import gsap from "gsap";

const Agency = () => {
  gsap.registerPlugin(ScrollTrigger)

  const imgDivRef = useRef(null);
  const imgRef = useRef(null);
const imageArray=[
  'https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7',
'https://k72.ca/images/teamMembers/Olivier_480x640.jpg?w=480&h=640&fit=crop&s=c13569c0753117d04f1a93cf7b446d64',
'https://k72.ca/images/teamMembers/Lawrence_480x640.jpg?w=480&h=640&fit=crop&s=0a878205586092164001a9afe0ef4007',
'https://k72.ca/images/teamMembers/HugoJoseph_480x640.jpg?w=480&h=640&fit=crop&s=f152025b8a59b062d1e7978b5d6544c3',
'https://k72.ca/images/teamMembers/ChantalG_480x640.jpg?w=480&h=640&fit=crop&s=13093769c4a19cecd291ddcccd898991',
'https://k72.ca/images/teamMembers/SophieA_480x640.jpg?w=480&h=640&fit=crop&s=fcb556060c29623e706dfbc4eeca87ac',
'https://k72.ca/images/teamMembers/Michele_480X640.jpg?w=480&h=640&fit=crop&s=ce85dc6d140947736baa739d0e59dab2',
'https://k72.ca/images/teamMembers/MEL_480X640.jpg?w=480&h=640&fit=crop&s=07c9bfee89816720b873e6748a276af6',
'https://k72.ca/images/teamMembers/CAMILLE_480X640_2.jpg?w=480&h=640&fit=crop&s=74317575b2d72fd11c5296615c383e4a',
'https://k72.ca/images/teamMembers/MEGGIE_480X640_2.jpg?w=480&h=640&fit=crop&s=3604b19f8fc7b40f517954147698d847',
'https://k72.ca/images/teamMembers/joel_480X640_3.jpg?w=480&h=640&fit=crop&s=1cadbf143b3aa916b1b414464acbb4d6',
]
 useGSAP(() => {
  ScrollTrigger.create({
    trigger: imgDivRef.current,
  
    start: "top 20%%",
    end: "top -70%",
    pin:true ,
    Scrub:true,
    onUpdate:(elem)=>{let imageIndex;
      if(elem.progress<1){    imageIndex =  Math.floor(elem.progress*imageArray.length)}
   else{
    imageIndex=imageArray.length-1
   }
      imgRef.current.src = imageArray[imageIndex]
    }
  });
}, []);

  return (
    <div classname='w-full' >

      {/* ---------------- SECTION 1 ---------------- */}
    <div className="section1 relative min-h-screen w-full overflow-hidden">


        <div
          ref={imgDivRef}
          className="h-[20vw] w-[15vw] rounded-3xl absolute top-[20vh] left-[30vw] overflow-hidden"
        >
          <img ref={imgRef}
            src="https://k72.ca/images/teamMembers/Carl_480x640.jpg?w=480&h=640&fit=crop&s=f0a84706bc91a6f505e8ad35f520f0b7"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="relative z-10 font-[font2]">
          <h1 className="text-[20vw] leading-[17vw] text-center uppercase mt-[55vh]">
            SEVEN7Y <br /> TWO
          </h1>

          <p className="pl-[40%] mt-10 text-4xl leading-tight w-[90vw]">
We’re inquisitive and open-minded, and we make sure creativity crowds out ego from every corner. A brand is a living thing, with values, a personality and a story. If we ignore that, we can achieve short-term success, but not influence that goes the distance. We bring that perspective to every brand story we help tell.
          </p>
        </div>
      </div>


      {/* ---------------- SECTION 2 ---------------- */}
     <div className="section2 relative min-h-screen w-full overflow-hidden">


        
      </div>

    </div>
  );
};

export default Agency;
