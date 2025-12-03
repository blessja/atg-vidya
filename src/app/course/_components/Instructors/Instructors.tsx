'use client'
import React from 'react'
import { instructorsData } from './data'
import { Instructor as InstructorType } from '@/types/courseDetail.types'
import Instructor from './Instructor'

export default function Instructors() {
   
   return (
     <div className='mb-12'>
      {
         instructorsData.map((instructor: InstructorType) => {
            return (
               <Instructor key={instructor.id} {...instructor} />
            )
         })
      }
     </div>
   )
}
