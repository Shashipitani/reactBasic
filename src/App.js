import React from 'react';
import ReactDOM from 'react-dom/client';
import Userclass from './components/Userclass';
import Userfunc from './components/Userfunc';
// import Header from './components/Header';
// import Body from './components/Body';
// import {createBrowserRouter,RouterProvider,Outlet} from "react-router";
// import Error from './components/Error';
// import About from './components/About';
// import Contact from './components/Contact';
// import RestuarantMenu from './components/RestuarantMenu';






const AppLayout = ()=>{
  
    return(
        <div className="app">
            <Userclass name="John" />
            <Userclass name="pinky" />
            <Userfunc name="Jane" />
             {/* <Header />
             <Outlet/> */}
        </div>
        
        
    )
};


// const appRouter = createBrowserRouter([
//     {
//         path:'/',
//         element:<AppLayout/>,
//         children:[
//             {
//                 path:"/",
//                 element:<Body/>

//             },
//             {
//                 path:'/about',
//                 element:<About />,
//             },
//             {
//                 path:'contact',
//                 element:<Contact/>,
//             },
//             {
//                 path:'restuarant/:resId',
//                 element:<RestuarantMenu />,
//             }

//         ],
//         errorElement:<Error/>

        
//     },
    
// ]);



const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(<RouterProvider router={appRouter} />);
root.render(<AppLayout />);
