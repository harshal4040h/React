import React, { useEffect, useState } from 'react'

export default function useResmenu(resId) {
    const [resmenuinfo, setresmenuinfo] = useState(null)

    useEffect(() => {
        fetchdata();
    }, []);

    const fetchdata = async () => {
        const data = await fetch("https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=21.1702401&lng=72.83106070000001&restaurantId=" + resId)

        const json = await data.json();

        setresmenuinfo(json?.data)
       
    }
    return resmenuinfo;
 


}
