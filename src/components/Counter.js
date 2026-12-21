import {React} from 'react';
import {useState} from 'react';


const Counter=()=>{
    const [count,setCount]=useState(0);
    const [hover,setHover]=useState(false);
    let className='counter';
    if (hover){
        className+='hover';
    }
    return(
        <div className={className} onPointerEnter = {()=>setHover(true)} onPointerLeave={()=>setHover(false)}>
            <h1>{count}</h1>
            <button onClick={()=>setCount(count+1)}>Add one</button>
        </div>
    )
}
export default Counter;