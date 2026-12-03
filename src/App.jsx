import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Navber from './components/Navber';
import Home from './components/Home';
import Paste from './components/Paste';
import ViewPaste from './components/ViewPaste';
import { useState } from 'react';

const router=createBrowserRouter( 
  [
    {
      path:"/",
      element:
      <div>
        <Navber/>
        <Home />
      </div>
    },
     {
      path:"/pastes",
      element:
      <div>
        <Navber/>
        <Paste/>
      </div>
    },
     {
      path:"/pastes/:id",
      element:
      <div>
        <Navber/>
        <ViewPaste/>
      </div>
    },
  ]
);

function App(){
   const[count,setCount]=useState(0) 

   return (
        <div>
          
           <RouterProvider router={router}/> 
         </div>
   )
}

export default App
