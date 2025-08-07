import React, { useEffect, useState } from 'react'

import Cards from './Cards'
import Shimmer from './Shimmer';
import { Link } from 'react-router-dom';
import useOnlinestatus from '../utils/useOnlinestatus';



export default function Body() {
  const [listofres, setlistofres] = useState([]);
  const [filteredres, setfilterdres] = useState([]);
  const [searchdata, setsearchdata] = useState("")
  
  const onlinestatus = useOnlinestatus();

  

  useEffect(() => {
    fetchdata();
  }, []);

  const fetchdata = async () => {
    const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=21.1702401&lng=72.83106070000001&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");

    const json = await data.json();


    setfilterdres(json.data.cards[4].card.card.gridElements.infoWithStyle.restaurants)
    setlistofres(json.data.cards[4].card.card.gridElements.infoWithStyle.restaurants)
  }

  let toprated = () => {
    const rated = listofres.filter(
      (d) => d.rating >= 4
    );

    setfilterdres(rated);
  }
  if (filteredres.length == 0) {
    return (<Shimmer />)
  }



  return (
    <div>
      <h1>{onlinestatus === false ? <h1>Please Check Your internet Connection 🛜⁉️</h1> :""}</h1>
      <div className="body">
        <div className="search flex p-3 m-3">

          <input type='text' className='border border-solid border-black' value={searchdata} onChange={(e) => {

            setsearchdata(e.target.value);

          }}></input>

          <button className='px-4 bg-red-300 mx-4 rounded-lg'onClick={() => {

            let search_data = listofres.filter((res) =>
              res.info.name.toLowerCase().includes(searchdata.toLowerCase())
            );

            setfilterdres(search_data); 

          }}>Search</button>

          <button className='btnrate px-4 bg-red-300 mx-4 rounded-lg    ' onClick={toprated}>High rated</button>
        </div>
        <div className='rescontainer flex flex-wrap justify-between '>

          {
            filteredres.map((restaurant) => (
              <Link to={"/resturant/" + restaurant.info.id} key={restaurant.info.id}> <Cards resdata={restaurant} /></Link>
            ))
          }
        </div>
      </div>

    </div>
  )
}
