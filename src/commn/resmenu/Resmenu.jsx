import React, { useEffect, useState } from 'react'

import { useParams } from 'react-router-dom';
import useResmenu from './useResmenu';
import Rescatagory from './Rescatagory';

export default function Resmenu() {

  const { resId } = useParams()
  const resmenuinfo = useResmenu(resId);
  const [showindex, setshowindex] = useState(0);

  const catagory = resmenuinfo?.cards[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter((c) => c.card?.card?.["@type"] ==
    "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory");
  console.log(catagory);
  return (
    <div>
      <div className='resmenu text-center'>
        <h1 className='font-bold text-2xl'>{resmenuinfo?.cards[2]?.card?.card?.info?.name}</h1>
        <h2 className='text-xl'>{resmenuinfo?.cards[2]?.card?.card?.info?.cuisines}</h2>


      </div>
      <div className='resmenucontainer'>
        {
          catagory?.map((c, index) => <Rescatagory key={c?.card?.card?.title} data={c?.card?.card} showcatagory={index == showindex ? true : false} setshowindex={()=> setshowindex(index)}/>)
        }
      </div>
    </div>
  )

}