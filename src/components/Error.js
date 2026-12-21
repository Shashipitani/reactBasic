import React from 'react';
import { useRouteError } from 'react-router';


const Error=()=>{
    const err=useRouteError();
    
    return(
        <div>
            <h1>Opps !!!</h1>
            <h2>Something is wrong with router please fix it</h2>
            <div>
                {err.status} : {err.statusText}
            </div>
        </div>
    )
};

export default Error;