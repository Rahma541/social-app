import { Spinner } from '@heroui/react'
import React from 'react'

export default function Loader() {
  return (
    <>
        <section className='p-20  '>
    <div className="flex justify-center items-center w-full max-w-100 md:max-w-1/2 mx-auto space-y-4">
     <Spinner color="secondary" />
    </div>



</section>
</>
  )
}
  