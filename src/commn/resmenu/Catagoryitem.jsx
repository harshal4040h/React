import React from 'react'
import { useDispatch } from 'react-redux';
import { additem } from '../../utils/cartSlice';

export default function Catagoryitem({ data }) {

    const dispatch = useDispatch();
    const handleItem = (data) => {
        dispatch(additem(data));
    }
    return (
        <div>
            {
                data?.map((data) => (
                    <div key={data?.card?.info?.id} className='p-3 my-2 bg-white shadow-md rounded-lg flex justify-between'>
                        <div className='w-9/12'>
                            <div className='py-2 font-bold'>{data?.card?.info?.name}</div>
                            <div className='py-2 font-bold'>₹{data?.card?.info?.price / 100 || data?.card?.info?.defaultPrice / 100}</div>
                            <p className='font-normal'>{data?.card?.info?.description}</p>
                        </div>
                        <div className='w-3/12 flex justify-center items-center '> 
                            <img className='w-36 rounded-3xl' src={'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/' + data?.card?.info?.imageId}></img>
                            <button className='absolute p-2 px-7 bg-white font-bold rounded-2xl  shadow-black' onClick={()=>handleItem(data)}>ADD+</button>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}
