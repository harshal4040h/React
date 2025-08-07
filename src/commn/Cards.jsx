import React from 'react'


export default function Cards({resdata}) {


    return (
    <div>
      <div className='resitme m-5 w-60 border border-gray-400 p-2 '>
      
        <img className="i1 rounded-xl"src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/"+resdata.info.cloudinaryImageId}></img>
        <h2 className='font-bold py-2'>{resdata.info.name}</h2>
        <h3 className='py-1'>⭐{resdata.info.avgRating}</h3>
        <h3>{resdata.info.costForTwo}</h3>
        <h4>{resdata.info.cuisines.join(",")}</h4>
        <button className=' bg-red-300 p-2 rounded-lg my-2 '>ADD</button>
    
      
      </div>
    </div>
  )
}
