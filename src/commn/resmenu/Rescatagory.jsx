import React, { use } from 'react'
import Catagoryitem from './Catagoryitem'
import { useState } from 'react'
export default function Rescatagory({ data, showcatagory, setshowindex }) {
   

    return (
        <div>
            <div className=' bg-gray-100 p-2 my-2 w-6/12 mx-auto' onClick={()=>setshowindex() }>
                <div className='flex justify-between'>
                    <div className='font-bold text-xl'>{data?.title}</div>
                    <div>{showcatagory?"⬆️":"⬇️"}</div>
                </div>
                {   showcatagory &&
                    <Catagoryitem data={data?.itemCards} />
                }
            </div>

        </div>
    )
}
