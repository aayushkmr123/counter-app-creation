import React from 'react'
import {useState} from 'react';

const Component1 = () => {
    
    const [data,setdata]=useState(0);

    const handlechange1=()=>{
         setdata(data+1);
    }
     const handlechange2=()=>{
         setdata(data-1);
    }
     const handlechange3=()=>{
         setdata(0);
    }

  return (
    <div>
        <div><h2>Component1</h2></div>
        <div><h1>Data={data}</h1></div>
        <button onClick={handlechange1}>Increment</button>
        <button onClick={handlechange2}>Decrement</button>
        <button onClick={handlechange3}>reset</button>
    
    </div>
  )
}

export default Component1