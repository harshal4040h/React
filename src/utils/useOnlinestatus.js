import React, { useEffect, useState } from 'react'

export default function useOnlinestatus() {
    const [onlinestatus,setonlinestatus]=useState(true);

    useEffect(() =>{

        window.addEventListener('offline',() =>{
            setonlinestatus(false);
        })

        window.addEventListener('online',()=>{
            setonlinestatus(true);
        })
    },[])

  return onlinestatus;
}
