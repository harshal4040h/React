import React from 'react'
import Catagoryitem from './Catagoryitem'
import { useDispatch, useSelector } from 'react-redux';
import { clearcart } from '../../utils/cartSlice';

export default function Cart() {
  const cartItem = useSelector((store)=>store.cart.item);
  const dispatch = useDispatch();
  const clearcarte = ()=>{
    dispatch(clearcart());
  }
  return (
    <div>
      <h1 className='text-center font-bold text-2xl'>Cart</h1>
      <Catagoryitem data={cartItem}/>
      <div className='flex justify-center '>
      <button className='bg-black text-white px-4 py-2 rounded mt-4 ' onClick={clearcarte}>Clearcart</button>
      </div>
    </div>
  )
}
