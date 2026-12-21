import React from 'react';
import {useState} from 'react';

function Userfunc(props){
    const [count,setCount] = useState(0);
    return(
        <div className="user">
            Hello {props.name} from functional component
            <button onClick={()=>setCount((prev)=>prev+1)}>Count {count}</button>
        </div>
    )
}
export default Userfunc;