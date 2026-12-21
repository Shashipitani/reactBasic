
import React from "react";
import {useState,useEffect} from "react";
import RestaurantCard from "./RestaurantCard";
import RestuarantMenu from "./RestuarantMenu";
import Shimmer from '../components/ShimmerUI';







const Body = () =>{
    const [searchValue,setSearchValue] = useState('');
    const [listOfRestaurants,setListOfRestaurants]=useState([]);
    const [filteredRestaurants,setFilteredRestaurants] = useState([]);
    const fetchData = async ()=>{
    const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9351929&lng=77.62448069999999&page_type=DESKTOP_WEB_LISTING");
    const json = await data.json();
   
    console.log(json.data.cards[4].card.card.gridElements.infoWithStyle.restaurants);
    const restaurants =json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants;

    setListOfRestaurants([...restaurants]);
    setFilteredRestaurants([...restaurants]);
}
    useEffect(()=>{
       fetchData();
}
,[]);



if(listOfRestaurants.length===0){
    return <Shimmer />
}



    return(
        
        <div className="body">
            
        <div className="filter">
            <div className="search">
                <input className="search-box" type="search" placeholder="search for restaurants" value={searchValue} onChange={(e)=>{setSearchValue(e.target.value)}}/>
                <button className="search-btn" onClick={()=>{
                const filteredData= listOfRestaurants.filter((res)=>res?.info?.name.toLowerCase().includes(searchValue?.toLowerCase()));
                console.log(filteredData);
                setFilteredRestaurants(filteredData);

            }} >Search</button>
            </div>
            <button  onClick={()=>{
                const filteredList= listOfRestaurants.filter((restuarant)=>restuarant.info.avgRating>4.2);
                console.log(filteredList);
                setListOfRestaurants(filteredList);

            }} className="filter-btn">Top Rated Restaurants</button>
        </div>
        <div className="res-container">
            {filteredRestaurants?.map((restaurant,index) => {
        return (<RestaurantCard {...restaurant.info} key={restaurant?.info?.id || "restro"+{index}} />)}
      )}

        </div>
        </div>
    )
}

export default Body;
