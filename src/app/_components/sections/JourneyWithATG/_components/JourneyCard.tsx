import Typography from '@/components/Typography/Typography';
import React from 'react'
interface JourneyCardType {
  id: number;
  heading: string;
  description: string;
}
interface PropType{
    card:JourneyCardType;
}
const JourneyCard = ({card}:PropType) => {
  return (
    <div className='bg-[#fff]/50 py-8 px-8 rounded-xl flex w-[80%] lg:min-w-[451px] lg:max-w-[451px]
    lg:min-h-[181px]
     flex-col items-start justify-center gap-8
     
     text-left min-h-[200px]'>
     <Typography as='h5' variant='subheading' className='font-helvetica font-medium text-left'>
        {card.heading}
        </Typography> 
        <p className='font-helvetica font-normal text-[#3D4C5E] text-left text-[16px] lg:text-[20px]'>
        {card.description}
        </p> 
    </div>
  )
}

export default JourneyCard
