import React, { useState } from 'react'
import { useSelector } from 'react-redux'

import { Link } from 'react-router-dom'

export default function Header() {
    const [btnname,setbtnname]=useState("Login")

    const cartItem = useSelector((store)=>store.cart.item);

    return (
        <div className='flex m-4 p-4 justify-between bg-gray-300 items-center '>
           
            <img className="w-36"src="https://i.pinimg.com/originals/59/5f/a5/595fa5ffb3d67f62ceabaa0d9a40d1e2.png"></img>
                <div className='flex'>
                <ul className='flex font-bold'>
                    <li className='px-2'><Link to={"/"}>Home</Link></li>
                    <li className='px-2'><Link to={"/contact"}>Contact-us</Link></li>
                    <li className='px-2'><Link to={"/about"}>About-us</Link></li>
                    <li className='px-2'><Link to={"/Grocery"}>Grocery</Link></li>
                    <li className='px-2'><Link to={"/cart"}>Cart-({cartItem?.length}items)</Link></li>
                    <button className='bg-red-300 px-4 h-7 rounded-lg 'onClick={()=>{
                        btnname ==="Login"?
                        setbtnname("Logout"):
                        setbtnname("Login")
                    }}>{btnname}</button>
                </ul>
            </div>
        </div>
    )
}
