import React from 'react';
import {useEffect} from 'react';


const RestuarantMenu =()=>{

    
    
const fetchMenu = async () => {
  const url = "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9409198&lng=80.1878779&restaurantId=10177&catalog_qa=undefined&submitAction=ENTER";

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const json = await response.json();

    console.log(json);
  } catch (error) {
    console.error("Error fetching menu:", error);
  }
};



       
    

    useEffect(()=>{
        fetchMenu();

    },[]);
    return(
        <div className="menu">
            <h1>Name of the Restuarant</h1>
            <h2>Menu</h2>
            <ul>
                <li>Biryani</li>
                <li>Cheese Cake</li>
                <li>Biscoff Cake</li>
                <li>Chocolate Cake</li>
            </ul>

        </div>
    )
}

export default RestuarantMenu;